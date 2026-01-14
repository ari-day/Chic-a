import { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import "./Checkout.css";

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [direccion, setDireccion] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [telefono, setTelefono] = useState("");
  const [metodoPago, setMetodoPago] = useState("efectivo");
  const [loading, setLoading] = useState(false);
  

  const [esPrimeraCompra, setEsPrimeraCompra] = useState(false);
  const [verificandoDescuento, setVerificandoDescuento] = useState(true);

 
  useEffect(() => {
    const verificarPrimeraCompra = async () => {
      if (user?.id) {
        try {
          const res = await axios.get(`http://localhost:8080/api/pedidos/usuario/${user.id}/es-primera-compra`);
          setEsPrimeraCompra(res.data.primeraCompra);
        } catch (err) {
          console.error("Error verificando primera compra:", err);
        } finally {
          setVerificandoDescuento(false);
        }
      }
    };

    verificarPrimeraCompra();
  }, [user]);

  if (!cart || cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>No hay productos en el carrito</h2>
        <button onClick={() => navigate("/")}>Ir a la tienda</button>
      </div>
    );
  }


  const subtotal = cart.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const descuento = esPrimeraCompra ? subtotal * 0.20 : 0;
  const total = subtotal - descuento;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!direccion || !ciudad || !telefono) {
      alert("Por favor completa todos los campos");
      return;
    }

    setLoading(true);

    const pedido = {
      usuarioId: user.id,
      items: cart.map(item => ({
        productoId: item.productoId,
        nombreProducto: item.nombre,
        imagen: item.imagen,
        precio: item.precio,
        cantidad: item.cantidad,
        talla: item.talla,
        color: item.color
      })),
      total: subtotal, 
      descuentoAplicado: esPrimeraCompra,
      direccion,
      ciudad,
      telefono
    };

    try {
      const res = await axios.post("http://localhost:8080/api/pedidos", pedido);
      
      await clearCart();
      
    
      const mensaje = esPrimeraCompra 
        ? `¡Pedido confirmado! 🎉\n¡Felicidades por tu primera compra!\n\nDescuento aplicado: $${descuento.toFixed(2)}\nTotal pagado: $${total.toFixed(2)}\nNúmero de pedido: ${res.data.id}`
        : `¡Pedido confirmado! 🎉\n\nTotal: $${total.toFixed(2)}\nNúmero de pedido: ${res.data.id}`;
      
      alert(mensaje);
      navigate("/orders");
    } catch (err) {
      console.error("Error al crear pedido:", err);
      alert("Error al procesar el pedido. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-container">
      <h2>Finalizar Compra</h2>

      {verificandoDescuento && (
        <div className="loading-discount">Verificando descuentos disponibles...</div>
      )}

      <div className="checkout-content">

        <div className="checkout-summary">
          <h3>Resumen del Pedido</h3>
          
          <div className="summary-items">
            {cart.map((item, index) => (
              <div key={index} className="summary-item">
                <img src={item.imagen || "https://via.placeholder.com/60"} alt={item.nombre} />
                <div className="summary-item-info">
                  <h4>{item.nombre}</h4>
                  <p>Talla: {item.talla} | Color: {item.color}</p>
                  <p>Cantidad: {item.cantidad}</p>
                </div>
                <p className="summary-item-price">${(item.precio * item.cantidad).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="summary-totals">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            
            {esPrimeraCompra && (
              <div className="summary-row discount">
                <span>🎉 Descuento primera compra (20%):</span>
                <span>-${descuento.toFixed(2)}</span>
              </div>
            )}
            
            <div className="summary-row total">
              <span>Total a pagar:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

        
                </div>

        <div className="checkout-form">
          <h3>Datos de Envío</h3>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Dirección completa *</label>
              <input
                type="text"
                value={direccion}
                onChange={(e) => setDireccion(e.target.value)}
                placeholder="Calle, número, apartamento..."
                required
              />
            </div>

            <div className="form-group">
              <label>Ciudad *</label>
              <input
                type="text"
                value={ciudad}
                onChange={(e) => setCiudad(e.target.value)}
                placeholder="Tu ciudad"
                required
              />
            </div>

            <div className="form-group">
              <label>Teléfono *</label>
              <input
                type="tel"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                placeholder="Número de contacto"
                required
              />
            </div>

            <div className="form-group">
              <label>Método de Pago</label>
              <select value={metodoPago} onChange={(e) => setMetodoPago(e.target.value)}>
                <option value="efectivo">Pago contra entrega</option>
                <option value="transferencia">Transferencia bancaria</option>
                <option value="tarjeta">Tarjeta de crédito/débito</option>
              </select>
            </div>

            <button type="submit" className="btn-confirm" disabled={loading}>
              {loading ? "Procesando..." : `Confirmar Pedido - $${total.toFixed(2)}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Checkout;