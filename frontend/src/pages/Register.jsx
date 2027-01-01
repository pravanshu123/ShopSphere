import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
export default function Register() {
  const { register } = useShop(); const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => { e.preventDefault(); setError("");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    if (form.password.length < 8) return setError("Password must contain at least 8 characters.");
    setBusy(true);
    try { await register(form.username, form.email, form.password); navigate("/"); }
    catch (err) { const data = err.response?.data; setError(data ? Object.values(data).flat().join(" ") : "Could not create account. Please try again."); }
    finally { setBusy(false); }
  };
  return <section className="auth-layout"><div className="auth-aside"><span className="eyebrow">JOIN THE COMMUNITY</span><h1>A little more joy in every delivery.</h1><p>Create an account to save your cart and track your orders.</p><div className="auth-decoration">S<span>✦</span></div></div>
    <form className="auth-card" onSubmit={submit}><span className="eyebrow">GET STARTED</span><h2>Create account</h2><p className="muted">It only takes a moment.</p>
      {error && <div className="notice error">{error}</div>}
      <label>Username<input name="username" value={form.username} onChange={change} required minLength="3" autoComplete="username" placeholder="Choose a username"/></label>
      <label>Email address<input type="email" name="email" value={form.email} onChange={change} required autoComplete="email" placeholder="you@example.com"/></label>
      <label>Password<input type="password" name="password" value={form.password} onChange={change} required minLength="8" autoComplete="new-password" placeholder="At least 8 characters"/></label>
      <label>Confirm password<input type="password" name="confirm" value={form.confirm} onChange={change} required autoComplete="new-password" placeholder="Enter password again"/></label>
      <button className="primary-btn full" disabled={busy}>{busy ? "Creating account..." : "Create account"}</button>
      <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
    </form></section>;
}
