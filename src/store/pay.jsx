import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";

export default function Pay() {
  const pays = JSON.parse(localStorage.getItem("selected"));
  const [quantity, setQuantity] = React.useState(1);
  const navigate = useNavigate();
  const { addToCart } = useCart();
  if (!pays) return <div>No product selected</div>;

  return (
    <div className="list-flex">
      <section className="card cards" key={pays.id}>
        <img src={pays.image} className="card-img-top w-im" alt="kkkk" />
        <div className="card-body ca">
          <h4 className="card-title">{pays.name}</h4>
          <p className="card-text">{pays.description}</p>
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) =>
              setQuantity(Math.max(1, Number(e.target.value) || 1))
            }
          />
          <p className="card-text" style={{ fontSize: "20px" }}>
            price:{pays.price}{" "}
          </p>
          <p className="card-text" style={{ fontSize: "20px" }}>
            Total :{pays.price * quantity}
          </p>
          <button
            className="btn-solid theme-primary but"
            onClick={() => {
              const clo = JSON.parse(localStorage.getItem("sto")) || [];

              const existing = clo.find((item) => item.id === pays.id);
              if (existing) {
                existing.quantity += quantity;
              } else {
                clo.push({ ...pays, quantity });
              }

              addToCart(pays, quantity);
              navigate("/store/cart");
            }}
          >
            pay
          </button>
        </div>
      </section>
    </div>
  );
}
