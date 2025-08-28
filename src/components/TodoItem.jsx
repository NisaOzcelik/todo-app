import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaRegCircle, FaCheckCircle, FaRegTrashAlt } from "react-icons/fa";

const TodoItem = ({ todo, toggle, deleteTodo }) => {
  const navigate = useNavigate();

 
  const handleTodoClick = () => {
    navigate(`/todo/${todo.id}`);
  };

 
  const handleToggleClick = (e) => {
    e.stopPropagation();
    toggle(todo.id);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    deleteTodo(todo.id);
  };

  return (
    <div
      className="w-full bg-[#D6DAC8] flex items-center p-2 sm:p-3 gap-2 sm:gap-3 mb-1 cursor-pointer select-none hover:bg-[#c5cec0] transition-colors rounded"
      onClick={handleTodoClick}
    >
     
      <div onClick={handleToggleClick} className="cursor-pointer flex-shrink-0">
        {todo.isComplete ? (
          <FaCheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#9CAFAA]" />
        ) : (
          <FaRegCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#9CAFAA]" />
        )}
      </div>

  
      <div className="flex-1 min-w-0">
        <p className={`font-medium text-sm sm:text-base break-words ${todo.isComplete ? "line-through text-gray-500" : ""}`}>
          {todo.text}
        </p>
        {todo.desc && (
          <p className="text-xs sm:text-sm text-gray-600 mt-1 break-words">{todo.desc}</p>
        )}
        {todo.date && (
          <p className="text-xs text-gray-500 mt-1">📅 {todo.date}</p>
        )}
      </div>

     
      <FaRegTrashAlt 
        className="w-4 h-4 sm:w-5 sm:h-5 hover:scale-110 hover:text-red-500 transition-all cursor-pointer flex-shrink-0" 
        onClick={handleDeleteClick}
      />
    </div>
  );
};

export default TodoItem;