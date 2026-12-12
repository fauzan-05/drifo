import Link from "next/link";
import "./brand-logo.css";

export default function BrandLogo({ onClick }) {
  return <Link href="/" onClick={onClick} className="brand-logo" aria-label="DrifooTune home"><span><img src="/images/drifootune-logo.png" alt="DrifooTune" width="1080" height="1001" /></span></Link>;
}
