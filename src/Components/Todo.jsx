import React from "react";

const Todo = () => {
  const [todos, setTodos] = React.useState([]);
  const [inputValue, setInputValue] = React.useState({
    text: "",
    completed: false,
  });
  const [editingIndex, setEditingIndex] = React.useState(null);

  const handleAddTodo = () => {
    if (editingIndex !== null) {
      const updatedTodos = [...todos];
      updatedTodos[editingIndex] = inputValue;
      setTodos(updatedTodos);
      setEditingIndex(null);
      setInputValue({ text: "", completed: false });
    } else {
      if (inputValue.text.trim() !== "") {
        setTodos([...todos, inputValue]);
        setInputValue({ text: "", completed: false });
      }
    }
  };
  const handleEditTodo = (index) => {
    setEditingIndex(index);
    setInputValue(todos[index]);
  };
  const handledelete = (index) => {
    const updateTodos = [...todos];
    const newtodos = updateTodos.filter((_, i) => i !== index);
    setTodos(newtodos);
  };

  const todosindex = [...todos].map((todo, orginalindex) => ({
    ...todo,
    orginalindex,
  }));
  const completedtodos = todosindex.filter((data) => data?.completed);
  const incompletedtodos = todosindex.filter((data) => !data?.completed);
  const dataindex = [...completedtodos, ...incompletedtodos];
  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Add a todo"
          value={inputValue.text}
          onChange={(e) =>
            setInputValue({ ...inputValue, text: e.target.value })
          }
        />
        <button onClick={handleAddTodo}>Add</button>
      </div>

      {dataindex.length > 0 ? (
        <ul>
          {dataindex.map((todo, index) => (
            <li key={index}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => {
                  const updatedTodos = [...todos];
                  updatedTodos[todo.orginalindex].completed =
                    !updatedTodos[todo.orginalindex].completed;
                  setTodos(updatedTodos);
                }}
              />
              {todo?.text}
              <button onClick={() => handleEditTodo(index, todo.orginalindex)}>
                edit
              </button>
              <button onClick={() => handledelete(todo.orginalindex)}>
                delete
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No todos available</p>
      )}
    </div>
  );
};

export default Todo;
