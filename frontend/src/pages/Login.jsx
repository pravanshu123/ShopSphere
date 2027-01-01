import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
export default function Login() {
  const { login } = useShop(); const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => { e.preventDefault(); setError(""); setBusy(true);
    try { await login(form.username, form.password); navigate("/"); }
    catch { setError("Login failed. Check your username and password."); }
    finally { setBusy(false); }
  };
  return <section className="auth-layout"><div className="auth-aside"><span className="eyebrow">WELCOME BACK</span><h1>Your next great find is waiting.</h1><p>Sign in and pick up where you left off.</p><div className="auth-decoration">S<span>✦</span></div></div>
    <form className="auth-card" onSubmit={submit}><span className="eyebrow">YOUR ACCOUNT</span><h2>Sign in</h2><p className="muted">Enter your details to continue.</p>
      {error && <div className="notice error">{error}</div>}
      <label>Username<input name="username" value={form.username} onChange={change} required autoComplete="username" placeholder="Your username"/></label>
      <label>Password<input type="password" name="password" value={form.password} onChange={change} required autoComplete="current-password" placeholder="Your password"/></label>
      <button className="primary-btn full" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button>
      <p className="auth-switch">New to ShopSphere? <Link to="/register">Create an account</Link></p>
    </form></section>;
}
