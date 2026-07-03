function CategoryCard({fileName,CategoryName}) {
  return (
    <div
      style={{
        width: "250px",
        height: "250px",
        position: "relative",
      //  backgroundColor: "#000",
        color: "white",
        overflow: "hidden",
      }}
    >
      {/* Card Image */}
      <img
        src={`public/${fileName}`}
        alt="Card image"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          
        }}
      />

      {/* Image Overlay */}
      <div
  style={{
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.7)",

    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}
>
  <p
    style={{
      margin: 0,
      fontSize: "24px",
      fontWeight: "bold",
    }}
  >
    {CategoryName}
  </p>
</div>
    </div>
  );
}

export default CategoryCard;