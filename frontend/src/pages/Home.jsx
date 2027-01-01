import { useEffect, useState } from "react";
import { Search, Sparkles } from "lucide-react";
import api from "../api";
import ProductCard from "../components/ProductCard";

const categories = ["All", "Fashion", "Electronics", "Home", "Beauty"];
export default function Home() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    setLoading(true);
    api.get("/products/", { params: { category, search } })
      .then(({ data }) => { setProducts(data); setError(""); })
      .catch(() => setError("Could not load products. Check that the Django server is running and add products in Django Admin."))
      .finally(() => setLoading(false));
  }, [category, search]);
  return <>
    <section className="hero">
      <div className="hero-copy"><span className="eyebrow"><Sparkles size={14}/> YOUR EVERYDAY MARKETPLACE</span>
        <h1>Find your next<br/><span>favourite thing.</span></h1>
        <p>Discover useful finds, timeless essentials and little upgrades for everyday life.</p>
        <a href="#catalog" className="hero-btn">Explore collection</a>
      </div>
      <div className="hero-art"><div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div>
        <div className="hero-bag">S<span>✦</span></div><div className="floating-tag tag-top">GOOD FINDS</div><div className="floating-tag tag-bottom">MADE FOR YOU</div></div>
    </section>
    <section id="catalog" className="catalog-section">
      <div className="section-heading"><div><span className="eyebrow">THE COLLECTION</span><h2>Shop the latest</h2></div>
        <label className="search-box"><Search size={18}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." /></label>
      </div>
      <div className="category-row">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={category === item ? "category-btn active" : "category-btn"}>{item}</button>)}</div>
      {loading ? <div className="empty-state">Loading products...</div> : error ? <div className="notice error">{error}</div> :
        products.length ? <div className="product-grid">{products.map((p) => <ProductCard key={p.id} product={p}/>)}</div> :
        <div className="empty-state"><div className="empty-icon">✧</div><h3>No products found</h3><p>Try another search or add products through the Django admin panel.</p></div>}
    </section>
  </>;
}
