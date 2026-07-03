import React, { useState } from "react";

function ProductCarousel({ images = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images.length) {
    return <p>Loading images...</p>;
  }

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <div style={{ textAlign: "center", marginTop: "200px" }}>
      <div style={{ marginTop: "10px" }}>
        <button onClick={prevSlide}>👈</button>

        <img
          src={images[currentIndex]}
          alt="product"
          style={{
            width: "250px",
            borderRadius: "10px",
            margin: "0 10px",
          }}
        />

        <button onClick={nextSlide}>👉</button>
      </div>
    </div>
  );
}

export default ProductCarousel;