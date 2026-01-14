import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  const [talla, setTalla] = useState("");
  const [color, setColor] = useState("");
  const [mensaje, setMensaje] = useState("");

  const tallas = product.tallas || [];
  const colores = product.colores || [];

  const stockPercentage = Math.min(product.stock * 10, 100);

  const agregar = () => {
    if (!talla || !color) {
      alert("Selecciona talla y color");
      return;
    }
    if (product.stock <= 0) {
      alert("No hay stock disponible");
      return;
    }

    addToCart({
      productoId: product.id,
      nombre: product.nombre,
      imagen: product.imagenUrl,
      precio: product.precio,
      cantidad: 1,
      talla: talla,
      color: color,
      tallasDisponibles: product.tallas || [], 
      coloresDisponibles: product.colores || [] 
    });

    setMensaje("Añadido 💕");
    setTimeout(() => setMensaje(""), 2000);
  };

  return (
    <div className="product-card">
      <img src={product.imagenUrl} alt={product.nombre} />

      <h3>{product.nombre}</h3>
      <p className="price">${product.precio}</p>

      <div className="stock-container">
        <div className={`stock-bar ${product.stock <= 3 ? "low" : ""}`} style={{ width: `${stockPercentage}%` }}></div>
        <span className="stock-text">
          {product.stock > 0 
            ? product.stock <= 3 ? "Últimas unidades" : `${product.stock} disponibles`
            : "Agotado"}
        </span>
      </div>

      <div className="options-container">
        <p>Tallas:</p>
        <div className="options">
          {tallas.map(t => (
            <div
              key={t}
              className={`option-circle ${talla === t ? "selected" : ""}`}
              onClick={() => setTalla(t)}
            >
              {t}
            </div>
          ))}
        </div>
      </div>

      <div className="options-container">
        <p>Colores:</p>
        <div className="options">
          {colores.map(c => (
            <div
              key={c}
              className={`color-option ${color === c ? "selected" : ""}`}
              onClick={() => setColor(c)}
            >
              {c}
            </div>
          ))}
        </div>
      </div>

      {user ? (
        <>
          <button onClick={agregar} className="add-btn" disabled={product.stock <= 0}>
            {product.stock > 0 ? "Añadir al carrito" : "Agotado"}
          </button>
          {mensaje && <p className="added-msg">{mensaje}</p>}
        </>
      ) : (
        <p>Inicia sesión para comprar</p>
      )}
    </div>
  );
}