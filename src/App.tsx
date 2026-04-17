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
    <div className="min-h-screen flex felx-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold text-center mb-6">Lume v1</h1>
   
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
        className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      
      <button 
      onClick={addTodo}
      className="bg-blue-500 text-white px-4 py-2 mb-2 rounded-lg shadow" 
      >
        Add
      </button>
    </div>

    <br />
      <ul className="w-64">
        {todos.map((t: string, index: number) => (
          <li 
          key={index}
          className = "flex justify-between items-center bg-white p-3 mb-2 rounded-lg shadow">
            {t}&nbsp;
            <button 
            onClick={() => deleteTodo(index)}
            className="text-red-500 hover:text-red-700"
            >
              Remove
              </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;