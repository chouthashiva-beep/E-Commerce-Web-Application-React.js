import "./Product.css";
import { useState, useEffect } from "react";
import ProductCarousel from "../../Components/ProductCarousel/ProductCarousel";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

  
function Product() {
  const [product, setProduct] = useState({});
  const { id } = useParams();
  console.log(id);
const navigate = useNavigate();

console.log("hi");
  useEffect(() => {
    async function productDetails() {
        if (id){

            try {
        let res = await axios.get(
          `https://dummyjson.com/products/${id || 2}`
        );
        setProduct(res.data);
         console.log(res.data.description)
         console.log("productthu:", product.images);
console.log("thumbnaildta:", res.data.images);
      } catch (error) {

        console.log(res.data.description)
        console.log("Error fetching product:", error);
      }
        }
      
    }

    productDetails();
  }, [id]);

  const addToCart = () => {
  if (!product || !product.id) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  console.log("product:", product);
console.log("thumbnail:", product.thumbnail);
cart.push({
  id: product.id,
  title: product.title,
  price: product.price,
  thumbnail: product.thumbnail || product.images?.[0],
  quantity: 1,
});

  localStorage.setItem("cart", JSON.stringify(cart));

  navigate("/Mycart");
};


   
  return (
    <div
      className="ProductPage"
      style={{ display: "flex", gap: "20px" ,
      
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #f8fafc 0%, #dbeafe 30%, #ede9fe 70%, #ffffff 100%)",
      }}

    >
      {/* Images */}
      <div className="halfDiv">
        <ProductCarousel images={product.images || []} />
      </div>

      {/* Info */}
      <div
        className="halfDiv"
        style={{
          display: "flex",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            padding: "20px",
          }}
        >
          <h1>{product.title}</h1>
          <h3>Price: ${product.price}</h3>
          <h4>Category: {product.category}</h4>
          <p>{product.description}</p>
         



          <button
            className="btn btn-primary btn-lg"
            style={{ width: "150px" }}
         onClick={addToCart}  >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Product;