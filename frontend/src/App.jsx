import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useNavigate
} from "react-router-dom";
import ProductCatalog from "./components/ProductCatalog";
import PrivateRoute from "./components/PrivateRoute";
import LoginPage from "./pages/LoginPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";

function Navigation() {
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem("authToken"));

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        gap: "16px",
        marginBottom: "20px",
        paddingBottom: "10px",
        borderBottom: "1px solid #ddd"
      }}
    >
      <Link to="/">Products</Link>
      <Link to="/cart">Cart</Link>
      <Link to="/checkout">Checkout</Link>
      {isLoggedIn ? (
        <button onClick={handleLogout}>Logout</button>
      ) : (
        <Link to="/login">Login</Link>
      )}
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ maxWidth: "850px", margin: "24px auto", padding: "0 16px" }}>
        <h1>Lab 12: Auth, Checkout, Testing & Deployment</h1>
        <Navigation />
        <Routes>
          <Route path="/" element={<ProductCatalog />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/cart"
            element={
              <PrivateRoute>
                <CartPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <PrivateRoute>
                <CheckoutPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <PrivateRoute>
                <CheckoutPage />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}