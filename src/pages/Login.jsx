// import React, { useContext } from "react";
// import Spinner from "../components/Spinner";
// import useTitle from "../hooks/useTitle";
// import AuthContext from "../contexts/AuthContext";
// import { FaGoogle } from "react-icons/fa6";

// const Login = () => {
//   useTitle("Login");
//   const { loading, googleSignIn } = useContext(AuthContext);

//   const handleGoogleSignIn = async () => {
//     try {
//       await googleSignIn();
//     } catch (error) {
//       console.error("Google Sign-In Error:", error.message);
//     }
//   };

//   if (loading) {
//     return <Spinner />;
//   }

//   return (
//     <div>
//       Login
//       <div>
//         <button
//           onClick={handleGoogleSignIn}
//           className="w-full flex items-center justify-center gap-2 bg-white border border-red-300 shadow-sm py-2 rounded-md text-red-500 hover:bg-red-500 hover:text-white mb-6 cursor-pointer transition duration-200"
//         >
//           <FaGoogle /> Log in with Google
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Login;
