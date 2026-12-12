import Link from "next/link";
import LoginForm from "@/features/auth/login-form";
import "./login.css";

export const metadata = { title: "Admin login", robots: { index: false, follow: false } };

export default function LoginPage() {
  return <main className="admin-login"><section className="login-story"><Link href="/" className="login-brand">DrifooTune</Link><div><p className="login-kicker">BEHIND THE SOUND</p><h1>Your band.<br />Your backstage.</h1><p>A space to manage the moments, stories, and people behind the music.</p></div><span>INDEPENDENT SPIRITS. ONE SHARED SOUND.</span></section><section className="login-panel"><div className="login-card"><Link className="login-back" href="/">← Back to website</Link><p className="login-kicker">ADMIN ACCESS</p><h2>Welcome back.</h2><p className="login-description">Sign in to your DrifooTune dashboard.</p><LoginForm /><p className="login-access-note">Access is reserved for authorised administrators.</p></div></section></main>;
}
