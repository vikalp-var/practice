import React from "react";

const Hoc = () => {
  const counter = withCounter(Counter);

  return <div>{counter()}</div>;
};
function withCounter(Component) {
  return (...props) => (
    <div style={{ color: "red", border: "1px solid black", padding: "10px" }}>
      <Component {...props} />
    </div>
  );
}

function Counter() {
  const [count, setCount] = React.useState(0);
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
export default Hoc;
