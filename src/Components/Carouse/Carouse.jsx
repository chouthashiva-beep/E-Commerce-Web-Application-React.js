import { useState, useEffect } from "react";

function Carsoul() {
  const slides = [
    "/Couple_Shopping.jpg",
    "/shopping.jpg",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setIndex((index + 1) % slides.length);
  };

  const prevSlide = () => {
    setIndex((index - 1 + slides.length) % slides.length);
  };

  return (
    <div>
      <div
        style={{
          width: "100%",
          height: "500px",
          overflow: "hidden",
        }}
      >
        <img
          src={slides[index]}
          alt="banner"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            objectPosition: "center",
            display: "block",
            backgroundColor: "gray",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "10px",
        }}
      >
        <button
          onClick={prevSlide}
          style={{
            border: "none",
            background: "none",
            cursor: "pointer",
            fontSize: "30px",
          }}
        >
          ●
        </button>

        <button
          onClick={nextSlide}
          style={{
            border: "none",
            background: "none",
            cursor: "pointer",
            fontSize: "30px",
          }}
        >
          ●
        </button>
      </div>
    </div>
  );
}

export default Carsoul;