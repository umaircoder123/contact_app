import React, { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("loggedIn");
  const [userLoggedIn, setUserLoggedIn] = useState(isLoggedIn);

  const login = () => {
    localStorage.setItem("loggedIn", true);
    setUserLoggedIn(true);
  };
  const logout = () => {
    if (logout) {
      setUserLoggedIn(false);
      navigate("/");
      localStorage.removeItem("loggedIn");
    }
  };

  return (
    <AuthContext.Provider value={{ userLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
