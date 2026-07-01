import React from "react";

const ProgressBar = () => {
  const [progress, setProgress] = React.useState(0);
  React.useEffect(() => {
    setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 100;
        }
        return prev + 10;
      });
    }, 1000);
  }, []);
  console.log(progress);
  return (
    <div className="container">
      <div
        className="progress"
        style={{ transform: `translateX(${progress - 100}%)` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
