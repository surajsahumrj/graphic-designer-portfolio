import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight:"100vh", display:"grid", placeItems:"center", background:"#171717", color:"#f8f7f3", textAlign:"center", padding:"30px" }}>
      <div><p style={{ textTransform:"uppercase", letterSpacing:".15em", fontSize:"10px" }}>404 / This page left the folio</p><h1 style={{ fontFamily:"Georgia, serif", fontSize:"clamp(80px,18vw,220px)", lineHeight:.8, fontWeight:400, margin:"40px 0" }}>404</h1><Link href="/" style={{ borderBottom:"1px solid", paddingBottom:"8px", textTransform:"uppercase", fontSize:"11px" }}>Return home</Link></div>
    </main>
  );
}
