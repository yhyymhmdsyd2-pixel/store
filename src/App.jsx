import "./App.css";
import Log from "./log/log";
import { Authprovder } from "./log/Auth";
import { Route, Routes } from "react-router-dom";
import Store from "./store/store";
import Pay from "./store/pay";
import Cart from "./store/cart";
import Products from "./store/Products";
import Home from "./store/Home";
import { CartProvider } from "./store/CartContext";
import ProtectedRoute from "./store/ProtectedRoute";
function Content() {
  return (
    <div>
      <Log />
    </div>
  );
}
function App() {
  return (
    <Authprovder>
      <CartProvider>
        <Routes>
          <Route path="/" element={<Content />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/store" element={<Store />}>
              <Route index element={<Home />} />
              <Route path="Products" element={<Products />} />
              <Route path="cart" element={<Cart />} />
            </Route>
          </Route>

          <Route path="pay" element={<Pay />} />
        </Routes>
      </CartProvider>
    </Authprovder>
  );
}

export default App;
