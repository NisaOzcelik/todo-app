import React, { useRef, useState } from "react";
import { CiBoxList, CiCirclePlus } from "react-icons/ci";
import TodoItem from "./TodoItem";

const TodoList = ({ todos, addTodo, toggleTodo, deleteTodo }) => {
  const data = useRef();
  const [filter, setFilter] = useState('all'); 

  const handleAddTodo = () => {
    if (!data.current) return;
    const inputText = data.current.value.trim();
    if (inputText === "") return;

    addTodo({ text: inputText });
    data.current.value = "";
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  
  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.isComplete).length;
  const activeTodos = totalTodos - completedTodos;

  
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.isComplete;
    if (filter === 'completed') return todo.isComplete;
    return true; 
  });

  return (
    <div className="w-full max-w-lg mx-auto bg-[#FBF3D5] min-h-[600px] p-4 sm:p-8 md:p-12 flex flex-col gap-4 sm:gap-6 rounded-lg">
      <div className="flex justify-center items-center gap-3 sm:gap-5">
        <CiBoxList className="text-2xl sm:text-4xl" />
        <h1 className="text-2xl sm:text-4xl font-semibold tracking-wider">Todo App</h1>
      </div>

     
      <div className="text-center text-sm text-gray-600">
        {totalTodos > 0 && (
          <p>{activeTodos} of {totalTodos} tasks remaining</p>
        )}
      </div>

    
      <div className="flex items-center gap-2 bg-[#D6DAC8] p-2 rounded">
        <input
          ref={data}
          type="text"
          className="border flex-1 p-2 sm:p-3 rounded focus:outline-none text-sm sm:text-base"
          placeholder="Add a task..."
          onKeyPress={handleKeyPress}
        />
        <div
          className="p-2 sm:p-2 rounded bg-[#9CAFAA] hover:opacity-80 cursor-pointer transition-all"
          onClick={handleAddTodo}
        >
          <CiCirclePlus className="text-xl sm:text-2xl" />
        </div>
      </div>

      <div className="flex gap-2 justify-center">
        <button 
          onClick={() => setFilter('all')}
          className={`px-3 py-1 text-xs sm:text-sm rounded transition-all ${
            filter === 'all' 
              ? 'bg-[#9CAFAA] text-white' 
              : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
          }`}
        >
          All ({totalTodos})
        </button>
        <button 
          onClick={() => setFilter('active')}
          className={`px-3 py-1 text-xs sm:text-sm rounded transition-all ${
            filter === 'active' 
              ? 'bg-[#9CAFAA] text-white' 
              : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
          }`}
        >
          Active ({activeTodos})
        </button>
        <button 
          onClick={() => setFilter('completed')}
          className={`px-3 py-1 text-xs sm:text-sm rounded transition-all ${
            filter === 'completed' 
              ? 'bg-[#9CAFAA] text-white' 
              : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
          }`}
        >
          Done ({completedTodos})
        </button>
      </div>

    
      <div className="w-full flex flex-col gap-1 max-h-60 sm:max-h-80 overflow-y-auto rounded bg-[#FBF3D5]">
        {filteredTodos.length === 0 ? (
          <p className="text-center text-gray-500 py-8 text-sm sm:text-base">
            {filter === 'active' ? 'No active tasks!' :
             filter === 'completed' ? 'No completed tasks!' :
             'No todos yet. Add one above!'}
          </p>
        ) : (
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggle={toggleTodo}
              deleteTodo={deleteTodo}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TodoList;