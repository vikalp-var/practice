import React from "react";

function debounce(func, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

const Color = () => {
  const [color, setColor] = React.useState("#ff0000");
  console.log("co", color);
  const debouncedSetColor = React.useCallback(
    debounce((newColor) => {
      setColor(newColor);
    }, 300),
    [],
  );
  const debouncedSetaaColor = React.useMemo(
    () =>
      debounce((newColor) => {
        setColor(newColor);
      }, 300),
    [],
  );
  return (
    <div>
      <div
        style={{ width: "100px", height: "100px", backgroundColor: color }}
      ></div>
      <input
        type="color"
        name=""
        id=""
        value={color}
        onChange={(e) => debouncedSetColor(e.target.value)}
      />
    </div>
  );
};

export default Color;
