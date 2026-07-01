import React from "react";

const StartRating = ({ totalStars = 5 }) => {
  const [selectedStars, setSelectedStars] = React.useState(0);
  const [hoveredStar, setHoveredStar] = React.useState(0);
  const handleStarClick = (index) => {
    setSelectedStars(index + 1);
  };
  const activeRating = hoveredStar || selectedStars;
  console.log(activeRating);
  return (
    <div>
      {Array.from({ length: totalStars }, (_, index) => {
        const halfStar = index + 0.5;
        const fullStar = index + 1;
        return (
          <span
            key={index}
            style={{
              position: "relative",
              fontSize: "80px",
            }}
          >
            <span
              style={{
                position: "absolute",
                width: "50%",
                overflow: "hidden",
                color: halfStar <= activeRating ? "gold" : "gray",
              }}
              onClick={() => handleStarClick(halfStar)}
              onMouseEnter={() => setHoveredStar(halfStar)}
              onMouseLeave={() => setHoveredStar(0)}
            >
              &#9734;
            </span>
            <span
              onClick={() => handleStarClick(fullStar)}
              onMouseEnter={() => setHoveredStar(fullStar)}
              onMouseLeave={() => setHoveredStar(0)}
              style={{
                color: fullStar <= activeRating ? "gold" : "gray",
              }}
            >
              &#9733;
            </span>
          </span>
        );
      })}
    </div>
  );
};

export default StartRating;
