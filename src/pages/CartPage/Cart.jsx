import { useEffect, useState } from "react";

function CartPage() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

    // ensure every item has quantity
    const updatedCart = storedCart.map(item => ({
      ...item,
      quantity: item.quantity || 1,
    }));

    setCart(updatedCart);
  }, []);

  
  const updateQuantity = (index, type) => {
    const updatedCart = [...cart];

    if (type === "inc") {
      updatedCart[index].quantity += 1;
    } else {
      updatedCart[index].quantity -= 1;
      if (updatedCart[index].quantity < 1) updatedCart[index].quantity = 1;
    }

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  
  const grandTotal = cart.reduce((acc, item) => {
  const price = Number(item.price) || 0;
  const qty = item.quantity || 1;

  return acc + price * qty;
}, 0);

  return (
    <div 
  style={{
     minHeight: "100vh",
    background:
      "radial-gradient(circle at 20% 10%, rgba(124, 58, 237, 0.10), transparent 40%), radial-gradient(circle at 80% 20%, rgba(236, 72, 153, 0.08), transparent 45%), radial-gradient(circle at 50% 90%, rgba(59, 130, 246, 0.08), transparent 40%), #ffffff",
  }}
>
      <h1>🛍️ Cart Page</h1>

      {cart.length === 0 ? (
        <h3>Cart is empty</h3>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} style={{ margin: "15px", borderBottom: "1px solid #ccc" }}>
              
              {/* IMAGE */}
              <img
                src={item.thumbnail || "https://via.placeholder.com/100"}
                alt={item.title}
                style={{ width: "100px", height: "100px", objectFit: "cover" }}
              />

              {/* DETAILS */}
              <h3>{item.title}</h3>
              <p>Price: ${item.price}</p>

              {/* QUANTITY CONTROLS */}
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <button onClick={() => updateQuantity(index, "dec")}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(index, "inc")}>+</button>
              </div>

              {/* ITEM TOTAL */}
              <p>
                Item Total: ${item.price * item.quantity}
              </p>

            </div>
          ))}

          {/* GRAND TOTAL */}
          <hr />
          <h2>Grand Total: ${grandTotal}</h2>
        </>
      )}
    </div>
  );
}

export default CartPage;