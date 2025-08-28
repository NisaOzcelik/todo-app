import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";

function App() {

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [
      { id: 1, text: "İlk Todo", isComplete: false, desc: "", date: "" },
      { id: 2, text: "React Çalış", isComplete: true, desc: "", date: "" },
    ];
  });

 
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);


  const addTodo = (newTodo) => {
    const todo = {
      id: Date.now(),
      text: newTodo.text || newTodo,
      desc: newTodo.desc || "",
      date: newTodo.date || "",
      isComplete: false
    };
    setTodos([...todos, todo]);
  };


  const updateTodo = (id, updatedTodo) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, ...updatedTodo } : t)));
  };

  
  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  
  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, isComplete: !t.isComplete } : t
      )
    );
  };

  return (
    <div className="bg-[#D6A99D] min-h-screen p-2 sm:p-4 md:p-6 flex items-center justify-center">
      <Routes>
        
        <Route
          path="/"
          element={
            <TodoList
              todos={todos}
              addTodo={addTodo}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
            />
          }
        />

       
        <Route
          path="/todo/:id"
          element={<TodoForm todos={todos} updateTodo={updateTodo} />}
        />
      </Routes>
    </div>
  );
}

export default App;