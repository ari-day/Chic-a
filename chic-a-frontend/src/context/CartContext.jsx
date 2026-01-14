import { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (user?.id) {
      axios
        .get(`http://localhost:8080/api/carrito/${user.id}`)
        .then(res => setCart(res.data.productos || []))
        .catch(err => {
          console.error("Error cargando el carrito:", err);
          setCart([]);
        });
    } else {
      setCart([]);
    }
  }, [user]);

  const addToCart = async (item) => {
    if (!user?.id) {
      alert("Debes iniciar sesión");
      return;
    }

    if (!item.productoId || !item.talla || !item.color) {
      alert("Datos incompletos");
      return;
    }

    const payload = {
      productoId: item.productoId,
      nombre: item.nombre,
      imagen: item.imagen || "",
      precio: item.precio || 0,
      cantidad: item.cantidad || 1,
      talla: item.talla,
      color: item.color,
      tallasDisponibles: item.tallasDisponibles || [],  
      coloresDisponibles: item.coloresDisponibles || [] 
    };

    try {
      const res = await axios.post(`http://localhost:8080/api/carrito/${user.id}`, payload);
      setCart(res.data.productos || []);
    } catch (err) {
      console.error("Error agregando al carrito:", err);
      alert("Error al agregar al carrito");
    }
  };

  const updateCartItem = async (item) => {
    if (!user?.id) return;

    if (!item.productoId || !item.talla || !item.color) {
      console.error("Datos incompletos para actualizar");
      return;
    }

    const payload = {
      productoId: item.productoId,
      nombre: item.nombre,
      imagen: item.imagen || "",
      precio: item.precio || 0,
      cantidad: item.cantidad || 1,
      talla: item.talla,
      color: item.color,
      tallasDisponibles: item.tallasDisponibles || [],  
      coloresDisponibles: item.coloresDisponibles || [] 
    };

    try {
      const res = await axios.put(`http://localhost:8080/api/carrito/${user.id}`, payload);
      setCart(res.data.productos || []);
    } catch (err) {
      console.error("Error actualizando el carrito:", err);
      alert("Error al actualizar el carrito");
    }
  };

  const removeFromCart = async (productoId, talla, color) => {
    if (!user?.id) return;
    
    try {
      const res = await axios.delete(`http://localhost:8080/api/carrito/${user.id}`, {
        params: { productoId, talla, color },
      });
      setCart(res.data.productos || []);
    } catch (err) {
      console.error("Error eliminando del carrito:", err);
      alert("Error al eliminar del carrito");
    }
  };

  const clearCart = async () => {
    if (!user?.id) return;
    
    try {
      await axios.delete(`http://localhost:8080/api/carrito/clear/${user.id}`);
      setCart([]);
    } catch (err) {
      console.error("Error limpiando el carrito:", err);
      alert("Error al limpiar el carrito");
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, updateCartItem, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;