import React, { useState } from "react";
import { useAuth } from "./authcontext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { logout } = useAuth();

  return (
    <nav className="w-full bg-gray-300 shadow px-6 md:px-10">
      <div className="flex justify-between items-center h-20">
        <div className="flex items-center w-1/4 md:w-[10%]">
          <h1 className="font-bold text-zinc-800 text-xl">LOGO</h1>
        </div>
        <div className="hidden md:flex w-3/4 md:w-[80%]"></div>

        <div className="hidden md:flex w-1/4 md:w-[10%] justify-end">
          <button
            className="text-red-600 font-medium hover:text-red-800"
            onClick={logout}
          >
            LOGOUT
          </button>
        </div>
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-zinc-800"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <ul className="md:hidden flex flex-col py-4 text-center font-medium list-none gap-4">
          <li
            className="cursor-pointer text-red-600 hover:text-red-800"
            onClick={logout}
          >
            LOGOUT
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
