import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../api";
export default function Orders() {
  const [orders, setOrders] = useState([]); const [error, setError] = useState("");
  const location = useLocation();
  useEffect(() => { api.get("/orders/").then(({ data }) => setOrders(data)).catch(() => setError("Unable to load your orders.")); }, []);
  return <section className="content-section"><div className="section-heading"><div><span className="eyebrow">YOUR PURCHASES</span><h2>My orders</h2></div><Link to="/" className="text-link">Continue shopping</Link></div>
    {location.state?.success && <div className="notice success">Your order was placed successfully!</div>}
    {error && <div className="notice error">{error}</div>}
    {!orders.length && !error ? <div className="empty-state"><h3>No orders yet</h3><p>Your placed orders will appear here.</p><Link className="primary-btn" to="/">Start shopping</Link></div> :
      <div className="orders-list">{orders.map((order) => <article className="order-card" key={order.id}><div className="order-head"><div><small>ORDER #{order.id}</small><h3>{order.full_name}</h3><span>{new Date(order.created_at).toLocaleString()}</span></div><span className="status-pill">{order.status}</span></div>
        {order.items.map((item) => <div className="order-line" key={item.id}><span>{item.product_name} × {item.quantity}</span><span>₹{(Number(item.unit_price)*item.quantity).toLocaleString("en-IN")}</span></div>)}
        <div className="summary-total"><span>Order total</span><strong>₹{Number(order.total).toLocaleString("en-IN")}</strong></div></article>)}</div>}
  </section>;
}
