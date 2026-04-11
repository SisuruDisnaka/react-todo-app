import { useState } from "react";

function App() {
  const [task, setTask] = useState<string>("");

  const [todos, setTodos] = useState<string[]>([]); 

  const addTodo = () => {
    if (task.trim() === "") return;
    setTodos([...todos, task]);
    setTask("");
  };

  const deleteTodo = (index: number) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Lume v1</h1>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />
      
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((t: string, index: number) => (
          <li key={index}>
            {t}&nbsp;
            <button onClick={() => deleteTodo(index)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;