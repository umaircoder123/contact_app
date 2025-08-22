import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";

const CheckAuthentication = ({ children }) => {
  const { userLoggedIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  console.log("userLoggedIn", userLoggedIn);
  useEffect(() => {
    if (userLoggedIn) {
      navigate("/home");
    } else if (!userLoggedIn && location.pathname === "/register") {
      navigate("/register");
    } else {
      navigate("/");
    }
  }, [userLoggedIn, navigate]);

  return children;
};

export default CheckAuthentication;
