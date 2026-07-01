import React from "react";

const Otp = ({ length = 6 }) => {
  const [otp, setOtp] = React.useState(Array(length).fill(""));
  const inputRefs = React.useRef([]);
  const handleChange = (e, index) => {
    const value = e.target.value;
    if (isNaN(value)) return;
    setOtp((prev) => {
      const newOtp = [...prev];
      newOtp[index] = value;
      return newOtp;
    });
    inputRefs.current[index + 1]?.focus();
  };
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      setOtp((prev) => {
        const newOtp = [...prev];
        newOtp[index] = "";
        return newOtp;
      });
      inputRefs.current[index - 1]?.focus();
      return;
    }
    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1].focus();
      return;
    }
    if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1].focus();
      return;
    }
  };
  React.useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);
  return (
    <div style={{ display: "flex", gap: "10px" }}>
      {Array.from({ length }, (_, i) => (
        <input
          key={i}
          type="text"
          maxLength="1"
          style={{
            width: "30px",
            height: "30px",
          }}
          value={otp[i]}
          onChange={(e) => handleChange(e, i)}
          ref={(el) => (inputRefs.current[i] = el)}
          onKeyDown={(e) => {
            handleKeyDown(e, i);
          }}
        />
      ))}
    </div>
  );
};

export default Otp;
