// Local checks only. Never print matching values or send code to a scanning service.
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const checks = [
  ["Sanity token", /(?<![A-Za-z0-9+/])sk[A-Za-z0-9]{60,}(?![A-Za-z0-9+/])/],
  [
    "provider credential",
    /\b(?:gh[pousr]_[a-zA-Z0-9]{32,}|github_pat_[A-Za-z0-9_]{50,}|nfp_[\w-]{28,}|npm_[A-Za-z0-9]{32,}|(?:AKIA|ASIA)[A-Z0-9]{16}|AIza[\w-]{35}|sk-(?:proj-)?[\w-]{24,}|sk_live_[\w-]{16,}|xox[baprs]-[\w-]{18,})\b/,
  ],
  ["private key", /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/],
  [
    "signed token",
    /\beyJ[A-Za-z0-9_-]{15,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{20,}\b/,
  ],
  [
    "embedded password",
    /(?:https?|postgres(?:ql)?|mongodb(?:\+srv)?|redis):\/\/[^\s\/:@]{1,80}:[^\s\/@]{4,}@/i,
  ],
  [
    "literal secret",
    /(?:[\w-]{0,64}(?:secret|api[_-]?key|access[_-]?token|auth[_-]?token|password|passwd|private[_-]?key|client[_-]?secret)|authorization)["']?\s*[:=]\s*['"](?:Bearer )?[\w+\/=.-]{16,}['"]/i,
  ],
  [
    "public secret variable",
    /(?:NEXT_PUBLIC|SANITY_STUDIO|VITE|REACT_APP)_[A-Z0-9_]*(?:TOKEN|PASSWORD|SECRET|PRIVATE_KEY|API_KEY)\b/,
  ],
];

export function scan(text) {
  // Registry package-integrity checksums are public and can look like tokens.
  const source = text.replace(
    /"integrity"\s*:\s*"sha(?:1|256|384|512)-[\w+/=]+"/g,
    "",
  );
  return checks.filter(([, regex]) => regex.test(source)).map(([name]) => name);
}
function walk(path) {
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    const child = join(path, entry.name);
    return entry.isDirectory() ? walk(child) : [child];
  });
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const files = existsSync(".git")
    ? execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" })
        .split("\0")
        .filter(Boolean)
    : [
        ...walk("src"),
        ...walk("scripts"),
        "package.json",
        "package-lock.json",
        "next.config.ts",
      ];
  const failures = [];
  for (const file of files) {
    if (
      /(?:^|\/)(?:\.env(?!\.example$)(?:\..*)?|\.netrc|\.npmrc|id_rsa|id_ed25519|.*\.(?:key|pem|p12|pfx))$/i.test(
        file,
      )
    )
      failures.push([file, "private configuration"]);
    if (/\.(?:jpe?g|webp|png|gif|avif|ico|svg|pdf)$/i.test(file))
      failures.push([file, "upload portfolio media through Studio"]);
  }
  if (process.argv.includes("--bundle")) {
    const home = ".next/server/app/index.html";
    if (
      !existsSync(home) ||
      !readFileSync(home, "utf8").includes('class="portfolio" id="top"')
    )
      throw Error(
        "No published portfolio on the built home page. Check Sanity before deploying.",
      );
    for (const dir of [".next/static", ".next/server/app"]) {
      if (!existsSync(dir))
        throw Error("Build the site before checking its output.");
      files.push(
        ...walk(dir).filter(
          (f) =>
            /\.(?:css|html|js|map|rsc|txt)$/.test(f) &&
            (!f.includes("server/app") || !f.endsWith(".js")),
        ),
      );
    }
  }
  for (const file of files) {
    if (!existsSync(file)) continue;
    for (const hit of scan(readFileSync(file, "utf8")))
      failures.push([file, hit]);
  }
  if (failures.length) {
    for (const [file, message] of failures) console.error(file, message);
    process.exitCode = 1;
  } else
    console.log(
      "Checked",
      files.length,
      "files. No credential patterns or tracked media detected.",
    );
}
