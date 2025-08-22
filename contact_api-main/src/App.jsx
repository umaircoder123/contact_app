import React, { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/home";
import Login from "./login/login";
import RegisterForm from "./register/register";
import CheckAuthentication from "./components/ckeckAuthentication";
import { AuthProvider } from "./components/authcontext";

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CheckAuthentication>
          <Routes>
            <Route path="/register" element={<RegisterForm />} />
            <Route path="/" element={<Login />} />

            <Route path="/home" element={<Home />} />
          </Routes>
        </CheckAuthentication>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
