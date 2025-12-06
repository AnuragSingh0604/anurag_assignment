import React, { useState, useEffect } from "react";
import useDebounce from "../hooks/useDebounce";
import { useNavigate } from "react-router-dom";

const Navbar = ({ onSearch }) => {
  const navigate=useNavigate();
  const [inputValue, setInputValue] = useState("");
  
  
  const debouncedSearch = useDebounce(inputValue, 500);

 
  useEffect(() => {
    if (onSearch) onSearch(debouncedSearch);
  }, [debouncedSearch]);
  return (
    <nav className="w-full bg-white border-b shadow-sm py-3 px-4 sm:px-10 sticky top-0 z-50">
      <div className="flex items-center justify-between gap-4">

       
        <div className="w-[60px] sm:w-[100px]"></div>

        
        <div className="flex-1 flex justify-center">
          <input
            type="text"
            placeholder="Search products..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="
              w-full max-w-md
              border border-gray-300 
              px-4 py-2 rounded-full
              text-sm
              focus:outline-none 
              focus:ring-2 focus:ring-primary focus:border-transparent
              shadow-sm
              transition
            "
          />
        </div>

      
        <button onClick={()=>navigate('/AddProduct')} className="bg-primary text-white text-sm px-6 sm:px-10 py-2 rounded-full font-medium hover:bg-opacity-90 transition">
          Add
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
