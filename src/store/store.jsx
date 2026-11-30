import { FaShoppingCart } from "react-icons/fa";
import { NavLink, Outlet } from "react-router-dom";
import { useCart } from "./CartContext";

const links = [
  { label: "Home", to: "/store" },
  { label: "Products", to: "/store/Products" },
  { label: "Cart", to: "/store/cart" },
];

export function CartIcon({ count = 0 }) {
  return (
    <div className="cart-icon">
      <FaShoppingCart size={28} />
      {count > 0 && <span className="cart-count">{count}</span>}
    </div>
  );
}

export default function Store() {
  const { count } = useCart();

  return (
    <div className="store-container">
      <nav className="store-nav">
        <ul className="store-list">
          {links.map((p) => (
            <li key={p.to} className="store-item">
              <NavLink
                to={p.to}
                end
                className={({ isActive }) =>
                  `store-item ${isActive ? "focsed" : ""}`
                }
              >
                {p.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <CartIcon count={count} />
      </nav>
      <main className="store-main">
        <Outlet />
      </main>
    </div>
  );
}
