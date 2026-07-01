import React from "react";

let dataindex = 100;
const initalTodos = [];
const Component = ({ todos, onreply, ondelete, depth }) => {
  const [inputValue, setInputValue] = React.useState("");
  const [showInput, setShowInput] = React.useState(false);
  //   console.log(todos, "todos");
  const handleAddTodo = () => {
    // const updatedTodos = [...todos];
    onreply(todos.id, inputValue);
    setInputValue("");
    setShowInput(false);
  };
  return (
    <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
      <div
        style={{ border: "1px solid black", margin: "10px", padding: "10px" }}
      >
        <h3>{todos.text}</h3>
        <button onClick={() => setShowInput(!showInput)}>add</button>
        <button onClick={() => ondelete(todos.id)}>delete</button>
      </div>
      {showInput && (
        <div>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button onClick={handleAddTodo}>Add</button>
        </div>
      )}
      {todos?.container?.map((data) => (
        <Component
          key={data.id}
          todos={data}
          onreply={onreply}
          ondelete={ondelete}
          depth={depth + 1}
        />
      ))}
    </div>
  );
};
const addReply = ({ todos, id, updatetodos }) => {
  console.log(todos, "todos");
  return todos.map((data) => {
    if (data.id === id) {
      return {
        ...data,
        container: [...data.container, updatetodos],
      };
    } else {
      return {
        ...data,
        container: addReply({ todos: data.container, id, updatetodos }),
      };
    }
  });
};
const deleteTodos = (id, todos = initalTodos) => {
  return todos
    .filter((data) => data.id !== id)
    .map((data) => ({
      ...data,
      container: deleteTodos(id, data.container),
    }));
};
const Nestedtodo = () => {
  const [todos, setTodos] = React.useState(initalTodos);
  const [inputValue, setInputValue] = React.useState("");
  const handleAddTodo = () => {
    setTodos([...todos, { id: dataindex++, text: inputValue, container: [] }]);
    setInputValue("");
  };
  const onreply = (id, text) => {
    const updatetodos = { id: dataindex++, text, container: [] };
    console.log(todos, "todos ddd");
    setTodos(addReply({ todos, id, updatetodos }));
    // const updatedTodos = [...todos];
  };
  const ondelete = (id) => {
    setTodos(deleteTodos(id, todos));
  };
  return (
    <div>
      <div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button
          onClick={() => {
            handleAddTodo();
          }}
        >
          Add Todo
        </button>
      </div>

      {todos.length > 0 &&
        todos.map((data) => (
          <Component
            key={data.id}
            // todo={data}
            onreply={onreply}
            ondelete={ondelete}
            todos={data}
            depth={0}
          />
        ))}
    </div>
  );
};

export default Nestedtodo;
