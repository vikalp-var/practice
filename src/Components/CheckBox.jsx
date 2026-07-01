import React from "react";
const array = ["qqq", "ccc", "Aaa"];
const CheckBox = () => {
  const [checkedItems, setCheckedItems] = React.useState([]);
  const [todo, setTodo] = React.useState(array);
  const handleClick = (e, index) => {
    console.log(e.target.checked);
    setCheckedItems((prev) => {
      if (e.target.checked) {
        return [...prev, index];
      } else {
        return prev.filter((item) => item !== index);
      }
    });
  };
  const handleDelete = (index) => {
    setCheckedItems((prev) =>
      prev
        .filter((item) => item !== index)
        .map((item) => (item > index ? item - 1 : item)),
    );
    setTodo((prev) => prev.filter((item, i) => i !== index));
  };
  console.log(1 < 2 < 3);
  return (
    <div>
      {todo.map((item, index) => (
        <div key={index}>
          <input
            type="checkbox"
            id={`checkbox-${index}`}
            checked={checkedItems.includes(index)}
            onChange={(e) => handleClick(e, index)}
          />
          <label htmlFor={`checkbox-${index}`}>{item}</label>
          {checkedItems.includes(index) && (
            <button onClick={() => handleDelete(index)}>delete</button>
          )}
        </div>
      ))}
    </div>
  );
};

export default CheckBox;
