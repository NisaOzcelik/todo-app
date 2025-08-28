import React, { useState, useRef, useEffect } from "react";
import { CiBoxList, CiCirclePlus } from "react-icons/ci";
import TodoItem from "./TodoItem";

const Todo = () => {
  const [todos, setTodos] = useState(
    localStorage.getItem("todos")
      ? JSON.parse(localStorage.getItem("todos"))
      : []
  );
  const data = useRef();

  function generateUUID() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  const addTodos = () => {
    if (!data.current) return;
    const inputText = data.current.value.trim();
    if (inputText === "") return;

    const newTodo = {
      id: generateUUID(),
      text: inputText,
      isComplete: false,
    };
    setTodos((prev) => [...prev, newTodo]);
    data.current.value = "";
  };

  const toggle = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, isComplete: !todo.isComplete } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    const temparr = todos.filter((todo) => todo.id !== id);
    setTodos(temparr);
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="place-self-center bg-[#FBF3D5] w-[450px] h-[600px] p-12 flex flex-col gap-10 rounded-lg">
      <div className="flex justify-center items-center gap-5">
        <CiBoxList className="text-4xl" />
        <h1 className="text-4xl font-semibold tracking-wider">Todo App</h1>
      </div>

      <div className="flex items-center gap-2 bg-[#D6DAC8] p-2 rounded">
        <input
          ref={data}
          type="text"
          className="border flex-1 p-2 rounded focus:outline-none"
          placeholder="Add a task..."
        />
        <div
          className="p-2 rounded bg-[#9CAFAA] hover:opacity-80 cursor-pointer"
          onClick={addTodos}
        >
          <CiCirclePlus className="text-2xl" />
        </div>
      </div>

 
      <div
        className="todo-scroll mt-5 w-full flex flex-col p-2 py-4 gap-2 
               max-h-96 overflow-y-auto rounded bg-[#FBF3D5]"
      >
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggle={toggle}
            deleteTodo={deleteTodo}
          />
        ))}
      </div>
    </div>
  );
};

export default Todo;
