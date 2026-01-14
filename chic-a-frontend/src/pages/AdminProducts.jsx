import { useState, useEffect } from "react";
import axios from "axios";
import "./AdminProducts.css";

const AdminProducts = () => {
  const [tab, setTab] = useState("dashboard");
  
  
  const [stats, setStats] = useState(null);
  const [stockBajo, setStockBajo] = useState([]);
  
  const [productos, setProductos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    nombre: "",
    categoria: "",
    precio: 0,
    stock: 0,
    tallas: [],
    colores: [],
    imagenUrl: ""
  });


  const [tallasInput, setTallasInput] = useState("");
  const [coloresInput, setColoresInput] = useState("");

  
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    loadStats();
    loadStockBajo();
    loadProductos();
    loadPedidos();
  }, []);

  const loadStats = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/admin/estadisticas");
      setStats(res.data);
    } catch (err) {
      console.error("Error cargando estadísticas:", err);
    }
  };

  const loadStockBajo = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/productos/stock-bajo");
      setStockBajo(res.data);
    } catch (err) {
      console.error("Error cargando stock bajo:", err);
    }
  };

  const loadProductos = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/productos");
      setProductos(res.data);
    } catch (err) {
      console.error("Error cargando productos:", err);
    }
  };

  const loadPedidos = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/admin/pedidos");
      setPedidos(res.data);
    } catch (err) {
      console.error("Error cargando pedidos:", err);
    }
  };

  
  const openModal = (producto = null) => {
    if (producto) {
      setEditingProduct(producto);
      setFormData({
        ...producto,
        tallas: producto.tallas || [],
        colores: producto.colores || []
      });
    
      setTallasInput(producto.tallas ? producto.tallas.join(", ") : "");
      setColoresInput(producto.colores ? producto.colores.join(", ") : "");
    } else {
      setEditingProduct(null);
      setFormData({
        nombre: "",
        categoria: "",
        precio: 0,
        stock: 0,
        tallas: [],
        colores: [],
        imagenUrl: ""
      });
      setTallasInput("");
      setColoresInput("");
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingProduct(null);
    setTallasInput("");
    setColoresInput("");
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    
    const tallasArray = tallasInput
      .split(",")
      .map(item => item.trim())
      .filter(item => item !== "");
    
    const coloresArray = coloresInput
      .split(",")
      .map(item => item.trim())
      .filter(item => item !== "");

    const dataToSend = {
      ...formData,
      tallas: tallasArray,
      colores: coloresArray
    };

    try {
      if (editingProduct) {
        await axios.put(`http://localhost:8080/api/productos/${editingProduct.id}`, dataToSend);
        alert("Producto actualizado ✅");
      } else {
        await axios.post("http://localhost:8080/api/productos", dataToSend);
        alert("Producto creado ✅");
      }
      closeModal();
      loadProductos();
      loadStockBajo();
    } catch (err) {
      console.error("Error guardando producto:", err);
      alert("Error al guardar producto");
    }
  };

  const deleteProducto = async (id) => {
    if (!window.confirm("¿Eliminar este producto?")) return;

    try {
      await axios.delete(`http://localhost:8080/api/productos/${id}`);
      alert("Producto eliminado ✅");
      loadProductos();
      loadStockBajo();
    } catch (err) {
      console.error("Error eliminando producto:", err);
      alert("Error al eliminar producto");
    }
  };

  return (
    <div className="admin-container">
      <h1>Panel de Administración</h1>

    
      <div className="admin-tabs">
        <button 
          className={tab === "dashboard" ? "active" : ""} 
          onClick={() => setTab("dashboard")}
        >
          📊 Dashboard
        </button>
        <button 
          className={tab === "productos" ? "active" : ""} 
          onClick={() => setTab("productos")}
        >
          📦 Productos
        </button>
        <button 
          className={tab === "pedidos" ? "active" : ""} 
          onClick={() => setTab("pedidos")}
        >
          🛒 Pedidos
        </button>
      </div>

    
      {tab === "dashboard" && (
        <div className="dashboard">
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Ventas</h3>
              <p className="stat-value">${stats?.totalVentas.toFixed(2) || "0.00"}</p>
            </div>
            <div className="stat-card">
              <h3>Total Pedidos</h3>
              <p className="stat-value">{stats?.totalPedidos || 0}</p>
            </div>
            <div className="stat-card highlight">
              <h3>🏆 Producto Más Vendido</h3>
              <p className="stat-value">{stats?.productoMasVendido || "N/A"}</p>
              <p className="stat-subtitle">{stats?.cantidadMasVendido || 0} vendidos</p>
            </div>
          </div>

          {/* ALERTA STOCK BAJO */}
          {stockBajo.length > 0 && (
            <div className="alert-stock">
              <h3>⚠️ Productos con Stock Bajo (menos de 8)</h3>
              <div className="stock-list">
                {stockBajo.map(producto => (
                  <div key={producto.id} className="stock-item">
                    <img src={producto.imagenUrl || "https://via.placeholder.com/50"} alt={producto.nombre} />
                    <div className="stock-info">
                      <h4>{producto.nombre}</h4>
                      <p className="stock-warning">Stock: {producto.stock} unidades</p>
                    </div>
                    <button onClick={() => openModal(producto)}>Editar</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "productos" && (
        <div className="productos-section">
          <div className="section-header">
            <h2>Gestión de Productos</h2>
            <button className="btn-primary" onClick={() => openModal()}>+ Nuevo Producto</button>
          </div>

          <div className="productos-grid">
            {productos.map(producto => (
              <div key={producto.id} className="producto-card">
                <img src={producto.imagenUrl || "https://via.placeholder.com/150"} alt={producto.nombre} />
                <div className="producto-info">
                  <h3>{producto.nombre}</h3>
                  <p className="categoria">{producto.categoria}</p>
                  <p className="precio">${producto.precio}</p>
                  <p className={`stock ${producto.stock < 8 ? 'low' : ''}`}>
                    Stock: {producto.stock}
                  </p>
                  <div className="producto-actions">
                    <button onClick={() => openModal(producto)}>✏️ Editar</button>
                    <button className="btn-danger" onClick={() => deleteProducto(producto.id)}>🗑️</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    
      {tab === "pedidos" && (
        <div className="pedidos-section">
          <h2>Todos los Pedidos</h2>
          <div className="pedidos-list">
            {pedidos.map(pedido => (
              <div key={pedido.id} className="pedido-card">
                <div className="pedido-header">
                  <h3>Pedido #{pedido.id.substring(0, 8)}</h3>
                  <span className="pedido-total">${pedido.total.toFixed(2)}</span>
                </div>
                <p><strong>Fecha:</strong> {new Date(pedido.fecha).toLocaleString('es-ES')}</p>
                <p><strong>Cliente:</strong> Usuario {pedido.usuarioId.substring(0, 8)}</p>
                <p><strong>Dirección:</strong> {pedido.direccion}, {pedido.ciudad}</p>
                <p><strong>Teléfono:</strong> {pedido.telefono}</p>
                <div className="pedido-items">
                  <strong>Productos:</strong>
                  {pedido.items.map((item, idx) => (
                    <p key={idx}>• {item.nombreProducto} (x{item.cantidad})</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL PRODUCTO */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            <h2>{editingProduct ? "Editar Producto" : "Nuevo Producto"}</h2>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nombre *</label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Categoría *</label>
                <select
                  value={formData.categoria}
                  onChange={(e) => setFormData({...formData, categoria: e.target.value})}
                  required
                >
                  <option value="">Seleccionar...</option>
                  <option value="Vestidos">Vestidos</option>
                  <option value="Blusas">Blusas</option>
                  <option value="Pantalones">Pantalones</option>
                  <option value="Faldas">Faldas</option>
                  <option value="Accesorios">Accesorios</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Precio *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.precio}
                    onChange={(e) => setFormData({...formData, precio: e.target.value === "" ? 0 : parseFloat(e.target.value)})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Stock *</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({...formData, stock: e.target.value === "" ? 0 : parseInt(e.target.value)})}
                    required
                  />
                </div>
              </div>

              {/* 🔥 CORREGIDO: Ahora usa tallasInput */}
              <div className="form-group">
                <label>Tallas (separadas por coma) *</label>
                <input
                  type="text"
                  placeholder="XS, S, M, L, XL"
                  value={tallasInput}
                  onChange={(e) => setTallasInput(e.target.value)}
                  required
                />
                <small style={{color: '#666', fontSize: '12px'}}>
                  Ejemplo: XS, S, M, L, XL
                </small>
              </div>

              {/* 🔥 CORREGIDO: Ahora usa coloresInput */}
              <div className="form-group">
                <label>Colores (separados por coma) *</label>
                <input
                  type="text"
                  placeholder="Rojo, Azul, Negro"
                  value={coloresInput}
                  onChange={(e) => setColoresInput(e.target.value)}
                  required
                />
                <small style={{color: '#666', fontSize: '12px'}}>
                  Ejemplo: Rojo, Azul, Negro, Blanco
                </small>
              </div>

              <div className="form-group">
                <label>URL de Imagen *</label>
                <input
                  type="url"
                  value={formData.imagenUrl}
                  onChange={(e) => setFormData({...formData, imagenUrl: e.target.value})}
                  placeholder="https://..."
                  required
                />
              </div>

              {formData.imagenUrl && (
                <div className="image-preview">
                  <img src={formData.imagenUrl} alt="Preview" />
                </div>
              )}

              <div className="modal-actions">
                <button type="button" onClick={closeModal}>Cancelar</button>
                <button type="submit" className="btn-primary">
                  {editingProduct ? "Actualizar" : "Crear"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;