import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaArrowLeft, FaSave } from "react-icons/fa";

export default function TodoForm({ todos = [], updateTodo }) {
  const { id } = useParams();
  const navigate = useNavigate();


  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [date, setDate] = useState("");


  useEffect(() => {
    const todo = todos.find((t) => t.id === Number(id));
    if (todo) {
      setTitle(todo.text || "");
      setDesc(todo.desc || "");
      setDate(todo.date || "");
    }
  }, [id, todos]);


  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const updatedTodo = { 
      text: title, 
      desc, 
      date 
    };

    updateTodo(Number(id), updatedTodo);
    navigate("/");
  };

  
  const handleBackClick = () => {
    navigate("/");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#D6A99D] p-4">
      <div className="w-full p-8 rounded-2xl shadow-lg bg-[#FBF3D5]" style={{minWidth: "500px", maxWidth: "600px"}}>
        
        
        <div className="flex items-center mb-6">
          <button
            onClick={handleBackClick}
            className="mr-3 p-2 rounded-full hover:bg-[#D6DAC8] transition-colors"
          >
            <FaArrowLeft className="text-xl text-[#9CAFAA]" />
          </button>
          <h2 className="text-2xl font-bold text-[#333] flex-1 text-center">
            Edit Todo
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        
          <div>
            <label className="block text-sm font-medium text-[#333] mb-2">
              📝 Title *
            </label>
            <input
              type="text"
              placeholder="Enter todo title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-[#D6DAC8] p-4 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-[#9CAFAA] 
                         focus:border-transparent bg-white text-base"
              required
            />
          </div>

          
          <div>
            <label className="block text-sm font-medium text-[#333] mb-2">
              📄 Description
            </label>
            <textarea
              placeholder="Add some details..."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full border border-[#D6DAC8] p-4 rounded-lg resize-none 
                         focus:outline-none focus:ring-2 focus:ring-[#9CAFAA] 
                         focus:border-transparent bg-white text-base"
              rows="4"
            />
          </div>

        
          <div>
            <label className="block text-sm font-medium text-[#333] mb-2">
              📅 Due Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border border-[#D6DAC8] p-4 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-[#9CAFAA] 
                         focus:border-transparent bg-white text-base"
            />
          </div>

          <div className="flex gap-4 mt-6">
           
            <button
              type="button"
              onClick={handleBackClick}
              className="flex-1 bg-gray-500 hover:bg-gray-600 text-white 
                         font-semibold py-3 rounded-lg transition-all"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 bg-[#9CAFAA] hover:bg-[#7f948c] text-white 
                         font-semibold py-3 rounded-lg transition-all flex items-center justify-center gap-2"
            >
              <FaSave className="text-sm" />
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}