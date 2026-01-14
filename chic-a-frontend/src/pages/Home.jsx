import { useEffect, useState } from "react";
import api from "../api/api";
import ProductCard from "../components/ProductCard";
import "./Home.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categoria, setCategoria] = useState("");

  const categories = ["Vestidos", "Blusas", "Faldas", "Pantalones", "Accesorios"];

  useEffect(() => {
    const url = categoria
      ? `/productos/categoria/${categoria}`
      : "/productos";

    api.get(url).then(res => setProducts(res.data));
  }, [categoria]);

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Chic-a 💕</h1>
        <p>tu estilo, tu actitud, tu esencia</p>
      </div>
      <div className="categories-bar">
        <div
          className={`category-item ${categoria === "" ? "active" : ""}`}
          onClick={() => setCategoria("")}
        >
          Todas
        </div>
        {categories.map(cat => (
          <div
            key={cat}
            className={`category-item ${categoria === cat ? "active" : ""}`}
            onClick={() => setCategoria(cat)}
          >
            {cat}
          </div>
        ))}
      </div>

      <div className="products-grid">
        {products.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
