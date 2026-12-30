// The project ID is public. Never put a write token in a NEXT_PUBLIC variable.
const id = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
export const projectId =
  id &&
  ![
    "eyx4d1ne",
    "your-sanity-project-id",
    "replace-with-sanity-project-id",
  ].includes(id)
    ? id
    : "0yx4dlne";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
