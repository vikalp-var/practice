import React from "react";

const BoxGrid = ({ boxes = 9, rows = 3 }) => {
  const [selectedBoxes, setSelectedBoxes] = React.useState([]);
  const [isunselected, setIsUnselected] = React.useState(false);
  const hiddenIndices = [3, 5, 6, 8];
  const activeBoxes = boxes - hiddenIndices.length;
  const handleBoxClick = (index) => {
    const selectedbox = [...selectedBoxes, index];
    setSelectedBoxes(selectedbox);
    //now i have to unselecte the box when all box are selected in reverse order
    if (selectedbox.length === activeBoxes) {
      setIsUnselected(true);
      for (let i = 0; i < selectedbox.length; i++) {
        setTimeout(
          () => {
            setSelectedBoxes((prev) => prev.slice(0, -1));
            if (i === activeBoxes - 1) {
              setIsUnselected(false);
            }
          },
          (i + 1) * 500,
        );
      }
    }
  };
  console.log(selectedBoxes);
  return (
    <div
      style={{
        width: "400px",
        display: "grid",
        gridTemplateColumns: `repeat(${rows}, 1fr)`,
        gap: "10px",
      }}
    >
      {Array.from({ length: boxes }, (_, i) => {
        if (hiddenIndices.includes(i)) return <div key={i} />;
        return (
          <div
            key={i}
            style={{
              width: "100px",
              height: "100px",
              backgroundColor: `${selectedBoxes.includes(i) ? "blue" : "white"}`,
              border: "1px solid black",
              display: "inline-block",
              margin: "5px",
            }}
            onClick={() => handleBoxClick(i)}
          ></div>
        );
      })}
    </div>
  );
};

export default BoxGrid;
