import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { useContext } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import AdminProducts from "./pages/AdminProducts";
import Navbar from "./components/Navbar";


function ProtectedAdminRoute({ children }) {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.rol !== "ADMIN") {
    return <Navigate to="/" />;
  }

  return children;
}


function ProtectedUserRoute({ children }) {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/cart" element={
              <ProtectedUserRoute><Cart /></ProtectedUserRoute>} />
            <Route path="/checkout" element={<ProtectedUserRoute><Checkout /></ProtectedUserRoute>} />
            <Route path="/orders" element={<ProtectedUserRoute><Orders /></ProtectedUserRoute>} />
            <Route path="/admin" element={<ProtectedAdminRoute><AdminProducts /></ProtectedAdminRoute>} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
