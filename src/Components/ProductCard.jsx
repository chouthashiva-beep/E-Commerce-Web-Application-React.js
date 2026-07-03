import { Link } from "react-router-dom";
function ProductCard({product}) {
  return (
    <div
      style={{
        width: "20rem",
        
        border: "1px solid #ddd",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        backgroundColor:"white"

      }}
    >
      <Link to={`/product/${product.id}`}>
      {/* Card Image */}
      <img
        src={product.thumbnail}
        alt="Card"
        style={{
          width: "100%",
          height: "200px",
          objectFit: "contain",
        }}
      />

      {/* Card Body */}
      <div
        style={{
          padding: "16px",
        }}
      >
        <h3
          style={{
            
  
margin:"0 0 10px 0",
          }}
        >
      
       <h3>{product.title}</h3>
        </h3>

        <p
          style={{
            marginBottom: "15px",
            color: "#555",
          }}
        >
          {product.id}
          <br>
          </br>
            Category : {product.category}
            <br></br>
            <br></br>
            
          Price :${product.price}
        </p>

        
      </div>
      </Link>
    </div>
  );
}

export default ProductCard;