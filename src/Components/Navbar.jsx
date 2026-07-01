import React from "react";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = React.useContext(ThemeContext);
  return (
    <div>
      <h1 style={{ color: theme === "light" ? "black" : "white" }}>Navbar</h1>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
};

export default Navbar;
