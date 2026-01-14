import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateCartItem, clearCart, addToCart } = useContext(CartContext);
  const [editingItem, setEditingItem] = useState(null);
  const [editTalla, setEditTalla] = useState("");
  const [editColor, setEditColor] = useState("");
  const [productosStock, setProductosStock] = useState({});

  
  useEffect(() => {
    const loadStock = async () => {
      const stockData = {};
      for (const item of cart) {
        try {
          const res = await axios.get(`http://localhost:8080/api/productos/${item.productoId}`);
          stockData[item.productoId] = res.data.stock;
        } catch (err) {
          console.error(`Error cargando stock del producto ${item.productoId}:`, err);
        }
      }
      setProductosStock(stockData);
    };

    if (cart && cart.length > 0) {
      loadStock();
    }
  }, [cart]);

  if (!cart || cart.length === 0) {
    return <div className="cart-empty"><h2>Tu carrito está vacío</h2></div>;
  }

  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity < 1) return;
    
    const stockDisponible = productosStock[item.productoId] || 0;
    
    if (newQuantity > stockDisponible) {
      alert(`Solo hay ${stockDisponible} unidades disponibles en stock`);
      return;
    }
    
    updateCartItem({ 
      productoId: item.productoId,
      nombre: item.nombre,
      imagen: item.imagen,
      precio: item.precio,
      talla: item.talla,
      color: item.color,
      cantidad: newQuantity,
      tallasDisponibles: item.tallasDisponibles || [],
      coloresDisponibles: item.coloresDisponibles || []
    });
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setEditTalla(item.talla);
    setEditColor(item.color);
  };

  const closeEditModal = () => {
    setEditingItem(null);
    setEditTalla("");
    setEditColor("");
  };

  const saveChanges = async () => {
    if (!editingItem) return;

    if (editTalla !== editingItem.talla || editColor !== editingItem.color) {
      await removeFromCart(editingItem.productoId, editingItem.talla, editingItem.color);
      await addToCart({
        productoId: editingItem.productoId,
        nombre: editingItem.nombre,
        imagen: editingItem.imagen,
        precio: editingItem.precio,
        talla: editTalla,
        color: editColor,
        cantidad: editingItem.cantidad,
        tallasDisponibles: editingItem.tallasDisponibles || [],
        coloresDisponibles: editingItem.coloresDisponibles || []
      });
    }

    closeEditModal();
  };

  const total = cart.reduce((acc, item) => acc + item.precio * (item.cantidad || 1), 0);

  return (
    <>
      <div className="cart-container">
        <h2 className="cart-title">Mi Carrito</h2>
        <div className="cart-items">
          {cart.map((item, index) => {
            const stockDisponible = productosStock[item.productoId] || 0;
            const cantidadActual = item.cantidad || 1;
            
            return (
              <div key={`${item.productoId}-${item.talla}-${item.color}-${index}`} className="cart-item">
                <img 
                  src={item.imagen || "https://via.placeholder.com/150?text=Sin+Imagen"} 
                  alt={item.nombre} 
                  className="cart-item-img"
                  onError={(e) => e.target.src = "https://via.placeholder.com/150?text=Error"}
                />
                
                <div className="cart-item-info">
                  <h3>{item.nombre}</h3>
                  
                  <div className="cart-item-details">
                    <span className="detail-badge">Talla: <strong>{item.talla}</strong></span>
                    <span className="detail-badge">Color: <strong>{item.color}</strong></span>
                  </div>
                  
                  <p className="cart-item-price">Precio: ${item.precio.toFixed(2)}</p>
                  <p className="cart-item-subtotal">
                    Subtotal: ${(item.precio * cantidadActual).toFixed(2)}
                  </p>
                  
                  {stockDisponible > 0 && (
                    <p className="stock-info" style={{ fontSize: '0.85em', color: stockDisponible <= 3 ? '#ff6b6b' : '#666' }}>
                      {stockDisponible <= 3 
                        ? `⚠️ Solo quedan ${stockDisponible} unidades` 
                        : `Stock disponible: ${stockDisponible}`}
                    </p>
                  )}
                </div>
                
                <div className="cart-item-actions">
                  <div className="quantity-controls">
                    <button 
                      onClick={() => handleQuantityChange(item, cantidadActual - 1)}
                      disabled={cantidadActual <= 1}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={cantidadActual}
                      min="1"
                      max={stockDisponible}
                      onChange={(e) => {
                        const value = parseInt(e.target.value) || 1;
                        handleQuantityChange(item, value);
                      }}
                    />
                    <button 
                      onClick={() => handleQuantityChange(item, cantidadActual + 1)}
                      disabled={cantidadActual >= stockDisponible}
                    >
                      +
                    </button>
                  </div>
                  
                  <div className="action-buttons">
                    <button 
                      className="edit-btn"
                      onClick={() => openEditModal(item)}
                    >
                      Editar
                    </button>
                    <button 
                      className="remove-btn"
                      onClick={() => removeFromCart(item.productoId, item.talla, item.color)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="cart-footer">
          <div className="cart-summary">
            <p>Productos: {cart.length}</p>
            <p>Total de artículos: {cart.reduce((acc, item) => acc + (item.cantidad || 1), 0)}</p>
            <h3>Total: ${total.toFixed(2)}</h3>
          </div>
          
          <div className="cart-actions">
            <button className="clear-btn" onClick={clearCart}>
              Vaciar Carrito
            </button>
            <button className="checkout-btn" onClick={() => navigate("/checkout")}>
              Comprar
            </button>
          </div>
        </div>
      </div>

      
      {editingItem && (
        <div className="modal-overlay" onClick={closeEditModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeEditModal}>✕</button>
            
            <h2>Editar Producto</h2>
            
            <div className="modal-product">
              <img 
                src={editingItem.imagen || "https://via.placeholder.com/150"} 
                alt={editingItem.nombre}
                className="modal-img"
              />
              <h3>{editingItem.nombre}</h3>
              <p className="modal-price">${editingItem.precio.toFixed(2)}</p>
            </div>

            <div className="modal-options">
              <div className="modal-option-group">
                <label>Talla:</label>
                <div className="options-grid">
                  {(editingItem.tallasDisponibles || []).map(t => (
                    <div
                      key={t}
                      className={`option-circle ${editTalla === t ? "selected" : ""}`}
                      onClick={() => setEditTalla(t)}
                    >
                      {t}
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-option-group">
                <label>Color:</label>
                <div className="options-grid">
                  {(editingItem.coloresDisponibles || []).map(c => (
                    <div
                      key={c}
                      className={`color-option ${editColor === c ? "selected" : ""}`}
                      onClick={() => setEditColor(c)}
                    >
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="modal-cancel" onClick={closeEditModal}>
                Cancelar
              </button>
              <button 
                className="modal-save" 
                onClick={saveChanges}
                disabled={!editTalla || !editColor}
              >
                Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;