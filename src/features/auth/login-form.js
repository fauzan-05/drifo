"use client";

import { useActionState, useState } from "react";
import { loginAdmin } from "@/server/auth/actions";

export default function LoginForm() {
  const [visible, setVisible] = useState(false);
  const [state, action, pending] = useActionState(loginAdmin, { message: "" });
  return <form className="login-form" action={action} autoComplete="off"><label htmlFor="admin-email">Email address</label><input id="admin-email" name="email" type="email" autoComplete="off" placeholder="you@example.com" required maxLength={254} /><label htmlFor="admin-password">Password</label><div className="login-password"><input id="admin-password" name="password" type={visible ? "text" : "password"} autoComplete="new-password" placeholder="Enter your password" required maxLength={256} /><button type="button" aria-controls="admin-password" aria-label={visible ? "Hide password" : "Show password"} aria-pressed={visible} onClick={() => setVisible(!visible)}>{visible ? "Hide" : "Show"}</button></div><button className="login-submit" type="submit" disabled={pending}>{pending ? "Signing in…" : "Sign in"}<span aria-hidden="true">↗</span></button><p className="login-message" role="status">{state.message}</p></form>;
}
