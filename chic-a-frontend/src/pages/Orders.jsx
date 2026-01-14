import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import "./Orders.css";

const Orders = () => {
  const { user } = useContext(AuthContext);
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPedido, setSelectedPedido] = useState(null);

  useEffect(() => {
    if (user?.id) {
      axios
        .get(`http://localhost:8080/api/pedidos/usuario/${user.id}`)
        .then(res => {
          const pedidosOrdenados = res.data.sort((a, b) => 
            new Date(b.fecha) - new Date(a.fecha)
          );
          setPedidos(pedidosOrdenados);
        })
        .catch(err => console.error("Error cargando pedidos:", err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  const formatFecha = (fecha) => {
    const date = new Date(fecha);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="orders-loading">Cargando pedidos...</div>;
  }

  if (!pedidos || pedidos.length === 0) {
    return (
      <div className="orders-empty">
        <h2>No tienes pedidos aún</h2>
        <p>¡Empieza a comprar y tus pedidos aparecerán aquí!</p>
      </div>
    );
  }

  return (
    <>
      <div className="orders-container">
        <h2>Mis Pedidos</h2>

        <div className="orders-list">
          {pedidos.map(pedido => (
            <div key={pedido.id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Pedido #{pedido.id.substring(0, 8)}</h3>
                  <p className="order-date">{formatFecha(pedido.fecha)}</p>
                </div>
                <div className="order-total">
                  <span className="total-label">Total</span>
                  <span className="total-amount">${pedido.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="order-items-preview">
                {pedido.items.slice(0, 3).map((item, index) => (
                  <img 
                    key={index}
                    src={item.imagen || "https://via.placeholder.com/50"} 
                    alt={item.nombreProducto}
                    className="order-item-img"
                  />
                ))}
                {pedido.items.length > 3 && (
                  <div className="more-items">+{pedido.items.length - 3}</div>
                )}
              </div>

              <div className="order-info">
                <p><strong>Dirección:</strong> {pedido.direccion}, {pedido.ciudad}</p>
                <p><strong>Teléfono:</strong> {pedido.telefono}</p>
                {pedido.descuentoAplicado && (
                  <p className="discount-badge">Descuento primera compra aplicado</p>
                )}
              </div>

              <button 
                className="btn-details"
                onClick={() => setSelectedPedido(pedido)}
              >
                Ver Detalles
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL DE DETALLES */}
      {selectedPedido && (
        <div className="modal-overlay" onClick={() => setSelectedPedido(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedPedido(null)}>✕</button>

            <h2>Detalle del Pedido</h2>
            <p className="modal-order-id">#{selectedPedido.id}</p>
            <p className="modal-date">{formatFecha(selectedPedido.fecha)}</p>

            <div className="modal-items">
              <h3>Productos</h3>
              {selectedPedido.items.map((item, index) => (
                <div key={index} className="modal-item">
                  <img 
                    src={item.imagen || "https://via.placeholder.com/80"} 
                    alt={item.nombreProducto}
                  />
                  <div className="modal-item-info">
                    <h4>{item.nombreProducto}</h4>
                    <p>Talla: {item.talla} | Color: {item.color}</p>
                    <p>Cantidad: {item.cantidad}</p>
                    <p className="modal-item-price">${item.precio.toFixed(2)} c/u</p>
                  </div>
                  <div className="modal-item-total">
                    ${(item.precio * item.cantidad).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="modal-shipping">
              <h3>Datos de Envío</h3>
              <p><strong>Dirección:</strong> {selectedPedido.direccion}</p>
              <p><strong>Ciudad:</strong> {selectedPedido.ciudad}</p>
              <p><strong>Teléfono:</strong> {selectedPedido.telefono}</p>
            </div>

            <div className="modal-total">
              {selectedPedido.descuentoAplicado && (
                <p className="modal-discount"> Descuento primera compra aplicado</p>
              )}
              <h3>Total Pagado: ${selectedPedido.total.toFixed(2)}</h3>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Orders;