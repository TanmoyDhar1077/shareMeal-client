import React, { useContext } from "react";
import Spinner from "../components/Spinner";
import useTitle from "../hooks/useTitle";
import AuthContext from "../contexts/AuthContext";
import { FaGoogle } from "react-icons/fa6";

const Login = () => {
  useTitle("Login");
  const { loading, googleSignIn } = useContext(AuthContext);

  const handleGoogleSignIn = async () => {
    try {
      await googleSignIn();
    } catch (error) {
      console.error("Google Sign-In Error:", error.message);
    }
  };

  if (loading) {
    return <Spinner />;
  }

  return (
    <div>
      
    </div>
  );
};

export default Login;
