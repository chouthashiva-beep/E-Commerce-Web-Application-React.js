import Home from "./pages/Home/Home";
import StoreNavbar from "./Components/Navbar/Navbar";
import "./App.css";
import Product from "./pages/Product/Product";
import { Routes, Route } from "react-router-dom";
import CartPage from "./pages/CartPage/Cart";
function App() {
  return (
    <>
      <StoreNavbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/Mycart" element={<CartPage />} />
      </Routes>
    </>
  );
}

export default App;