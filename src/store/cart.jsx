import { useCart } from "./CartContext";

export default function Cart() {
  const { items, removeFromCart, clearCart, updateQuantity, total } = useCart();
  return (
    <div className="con-flex">
      <div className="products-flex">
        {items.map((item) => (
          <section className="card" key={item.id}>
            <img src={item.image} className="card-img-top" alt={item.name} />
            <div className="card-body">
              <h4 className="card-title">{item.name}</h4>
              <p className="card-text">{item.description}</p>
              <p className="card-text">Quantity: {item.quantity}</p>

              <button
                style={{ fontSize: "20px" }}
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
              >
                -
              </button>
              <span> {item.quantity} </span>
              <button
                style={{ fontSize: "20px" }}
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
              <p className="card-text" style={{ fontSize: "20px" }}>
                Subtotal: {Number(item.price) * item.quantity}
              </p>
              <button
                onClick={() => removeFromCart(item.id)}
                className="btn-solid theme-primary but"
              >
                Remove
              </button>
            </div>
          </section>
        ))}
      </div>
      {items.length > 0 && <h2 className="h2">Total : ${total}</h2>}

      {items.length > 1 && (
        <button
          onClick={() => clearCart()}
          className="btn-solid theme-primary but"
        >
          Remove all
        </button>
      )}
    </div>
  );
}
