// import List from "./list.json";
import useProducts from "./useProducts";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const navigate = useNavigate();
  const { products, loading, error } = useProducts();

  if (loading) return <p className="card-title">Loading...</p>;
  if (error) return <p>Something went wrong: {error}</p>;
  return (
    <div className="products-flex">
      {products.map((p) => (
        <section className="card" key={p.id}>
          <img src={p.image} className="card-img-top" alt="kkkk" />
          <div className="card-body">
            <h4 className="card-title">{p.name}</h4>
            <p className="card-text">{p.description}</p>
            <p className="card-text">{p.price}</p>
            <a
              href="#"
              className="btn-solid theme-primary"
              onClick={() => {
                localStorage.setItem("selected", JSON.stringify(p));
                navigate("/pay");
              }}
            >
              pay
            </a>
          </div>
        </section>
      ))}
    </div>
  );
}
