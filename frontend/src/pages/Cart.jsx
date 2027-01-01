import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useShop } from "../context/ShopContext";
export default function Cart() {
  const { cart, updateQuantity, removeFromCart, cartTotal, user } = useShop(); const navigate = useNavigate();
  if (!cart.length) return <div className="empty-state cart-empty"><div className="empty-icon"><ShoppingBag size={30}/></div><h2>Your cart is taking a break</h2><p>Add something you love and it will show up here.</p><Link className="primary-btn" to="/">Explore products</Link></div>;
  return <section className="content-section"><div className="section-heading"><div><span className="eyebrow">YOUR SELECTION</span><h2>Shopping cart</h2></div><Link to="/" className="text-link">Continue shopping</Link></div>
    <div className="cart-layout"><div className="cart-list">{cart.map((item) => <article className="cart-item" key={item.id}>
      <img src={item.image_url || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300"} alt={item.name}/>
      <div className="cart-item-info"><h3>{item.name}</h3><small>{item.category}</small><strong>₹{Number(item.price).toLocaleString("en-IN")}</strong></div>
      <div className="quantity"><button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={14}/></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={14}/></button></div>
      <button className="icon-btn danger" onClick={() => removeFromCart(item.id)} aria-label="Remove item"><Trash2 size={17}/></button>
    </article>)}</div>
      <aside className="summary-card"><h3>Order summary</h3><div className="summary-line"><span>Subtotal</span><span>₹{cartTotal.toLocaleString("en-IN")}</span></div><div className="summary-line"><span>Delivery</span><span className="free">Free</span></div><div className="summary-total"><span>Total</span><strong>₹{cartTotal.toLocaleString("en-IN")}</strong></div>
        <button className="primary-btn full" onClick={() => navigate(user ? "/checkout" : "/login")}>Continue to checkout <ArrowRight size={17}/></button><p className="secure-note">Secure checkout · No payment gateway in this demo</p></aside>
    </div></section>;
}
