import "./StoreNavbar.css";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function StoreNavbar() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function getProducts() {
      try {
        const res = await axios.get(
          "https://dummyjson.com/products?limit=100"
        );
        setProducts(res.data.products);
      } catch (err) {
        console.log(err);
      }
    }

    getProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    product.id.toString().includes(search)
  );

  return (
    <nav className="navbar">
      {/* LOGO */}
      <div className="logo">
        <Link
          to="/"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          My Store
        </Link>
      </div>

      {/* SEARCH */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search Product ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button>Search</button>

        {search && (
          <div className="search-dropdown">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="search-item"
                  onClick={() => {
                    navigate(`/product/${product.id}`);
                    setSearch("");
                  }}
                >
                  <b>ID:</b> {product.id}
                  <br />
                  {product.title}
                </div>
              ))
            ) : (
              <div className="search-item">
                No Product Found
              </div>
            )}
          </div>
        )}
      </div>

      {/* CART */}
      <div>
        <Link to="/Mycart" className="cart-btn">
          🛒 My Cart
        </Link>
      </div>
    </nav>
  );
}

export default StoreNavbar;