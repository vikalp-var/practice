import React from "react";

const images = [
  "https://up.yimg.com/ib/th/id/OIP._vFhp4PlmDjOzFomMKxSwgHaE8?pid=Api&rs=1&c=1&qlt=95&w=181&h=121",
  "https://up.yimg.com/ib/th/id/OIP.YgVEBi1DmpH15Ose-WkMrwHaEJ?pid=Api&rs=1&c=1&qlt=95&w=217&h=121",
  "https://up.yimg.com/ib/th/id/OIP.MrLlPYvPg2cCu9jXd7CZSwHaEO?pid=Api&rs=1&c=1&qlt=95&w=212&h=121",
];
const ImageCrousal = () => {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const interval = React.useRef(null);
  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };
  const handlePrev = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length,
    );
  };
  React.useEffect(() => {
    interval.current = setInterval(() => {
      handleNext();
    }, 1000);
    return () => clearInterval(interval.current);
  }, []);
  return (
    <div
      style={{
        width: "800px",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto",
      }}
      onMouseEnter={() => clearInterval(interval.current)}
      onMouseLeave={() => {
        interval.current = setInterval(() => {
          handleNext();
        }, 1000);
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "0",
          padding: "10px",
          backgroundColor: "rgba(0,0,0,0.5)",
          color: "white",
          cursor: "pointer",
        }}
        onClick={() => {
          handlePrev();
        }}
      >
        {"<"}
      </div>
      <img
        src={images[currentIndex]}
        alt="carousel"
        style={{ width: "800px", height: "auto" }}
      />
      <div
        style={{
          position: "absolute",
          right: "0",
          padding: "10px",
          backgroundColor: "rgba(0,0,0,0.5)",
          color: "white",
          cursor: "pointer",
        }}
        onClick={() => {
          handleNext();
        }}
      >
        {">"}
      </div>
    </div>
  );
};

export default ImageCrousal;
