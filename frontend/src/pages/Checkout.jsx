import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { useShop } from "../context/ShopContext";
export default function Checkout() {
  const { cart, cartTotal, clearCart } = useShop(); const navigate = useNavigate();
  const [form, setForm] = useState({ full_name: "", phone: "", address: "" });
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => { e.preventDefault(); setError(""); setBusy(true);
    try { await api.post("/orders/", { ...form, items: cart.map((i) => ({ product_id: i.id, quantity: i.quantity })) }); clearCart(); navigate("/orders", { state: { success: true } }); }
    catch (err) { setError(err.response?.data?.detail || "Could not place order. Please try again."); }
    finally { setBusy(false); }
  };
  if (!cart.length) return <div className="empty-state"><h2>Your cart is empty</h2><Link to="/">Shop now</Link></div>;
  return <section className="content-section narrow"><div className="section-heading"><div><span className="eyebrow">ALMOST YOURS</span><h2>Checkout</h2></div></div>
    <div className="checkout-layout"><form className="auth-card checkout-form" onSubmit={submit}><h3>Delivery details</h3>{error && <div className="notice error">{error}</div>}
      <label>Full name<input name="full_name" value={form.full_name} onChange={change} required placeholder="Name on delivery"/></label>
      <label>Phone number<input name="phone" value={form.phone} onChange={change} required pattern="[0-9+() -]{8,20}" placeholder="Your contact number"/></label>
      <label>Delivery address<textarea name="address" value={form.address} onChange={change} required rows="4" placeholder="House number, street, city, PIN code"/></label>
      <button className="primary-btn full" disabled={busy}>{busy ? "Placing order..." : `Place order · ₹${cartTotal.toLocaleString("en-IN")}`}</button>
      <p className="secure-note">Demo checkout creates an order; no real payment is collected.</p>
    </form><aside className="summary-card"><h3>Your items</h3>{cart.map((i) => <div className="summary-line" key={i.id}><span>{i.name} × {i.quantity}</span><span>₹{(Number(i.price)*i.quantity).toLocaleString("en-IN")}</span></div>)}<div className="summary-total"><span>Total</span><strong>₹{cartTotal.toLocaleString("en-IN")}</strong></div></aside></div>
  </section>;
}
