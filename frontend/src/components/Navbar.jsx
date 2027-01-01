import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShoppingBag, Sun, Moon, LogOut, UserRound } from "lucide-react";
import { useShop } from "../context/ShopContext";

export default function Navbar() {
  const { user, logout, cartCount, theme, setTheme } = useShop();
  const navigate = useNavigate();
  const signOut = () => { logout(); navigate("/"); };
  return <header className="navbar">
    <div className="nav-inner">
      <Link to="/" className="brand"><span className="brand-mark"><ShoppingBag size={19}/></span> ShopSphere</Link>
      <nav>
        <NavLink to="/">Shop</NavLink>
        {user && <NavLink to="/orders">My orders</NavLink>}
        <NavLink to="/cart" className="cart-link"><ShoppingBag size={17}/> Cart <span className="count">{cartCount}</span></NavLink>
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" title="Toggle theme" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          {theme === "light" ? <Moon size={18}/> : <Sun size={18}/>}
        </button>
        {user ? <><span className="welcome"><UserRound size={16}/> {user}</span><button className="outline-btn small" onClick={signOut}><LogOut size={15}/> Sign out</button></>
          : <Link className="outline-btn small" to="/login">Sign in</Link>}
      </div>
    </div>
  </header>;
}
