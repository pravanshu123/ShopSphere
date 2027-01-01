import { ShoppingCart } from "lucide-react";
import { useShop } from "../context/ShopContext";

const fallback = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800";
export default function ProductCard({ product }) {
  const { addToCart } = useShop();
  return <article className="product-card">
    <div className="product-image-wrap">
      <img src={product.image_url || fallback} alt={product.name} onError={(e) => { e.currentTarget.src = fallback; }} />
      <span className="category-pill">{product.category}</span>
    </div>
    <div className="product-info">
      <h3>{product.name}</h3>
      <p>{product.description || "Thoughtfully selected for your everyday needs."}</p>
      <div className="product-bottom"><strong>₹{Number(product.price).toLocaleString("en-IN")}</strong>
        <button className="primary-btn add-btn" onClick={() => addToCart(product)}><ShoppingCart size={16}/> Add</button>
      </div>
      <small className="stock">{product.stock} in stock</small>
    </div>
  </article>;
}
