import { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { FaGoogle, FaEye, FaEyeSlash } from "react-icons/fa6";
import useTitle from "../hooks/useTitle";
import AuthContext from "../contexts/AuthContext";
import Spinner from "../components/Spinner";
import loginAnimation from "../assets/animation/login.json";
import Lottie from "lottie-react";
import Swal from "sweetalert2";

const Login = () => {
  useTitle("Login");
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, googleSignIn, login } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const from = location.state?.from?.pathname || "/";

  const handleGoogleSignIn = () => {
    googleSignIn()
      .then((result) => {
        const user = result?.user;
        Swal.fire({
          position: "center",
          icon: "success",
          title: `Welcome ${user.displayName}`,
          showConfirmButton: false,
          timer: 1500,
        });
        navigate(from, { replace: true });
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: `Something went wrong! ${error.message}`,
          confirmButtonColor: "#faa82d",
        });
      });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    login(email, password)
      .then((result) => {
        const user = result?.user;
        Swal.fire({
          position: "center",
          icon: "success",
          title: `Welcome ${user.displayName || "User"}`,
          showConfirmButton: false,
          timer: 1500,
        });
        navigate(from, { replace: true });
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text: error.message,
          confirmButtonColor: "#faa82d",
        });
      });
  };

  if (loading) return <Spinner />;

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-yellow-50 to-orange-100 px-4 py-5 md:px-0">
      <div className="max-w-5xl w-full bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
        {/* Lottie Animation */}
        <div className="lg:w-1/2 flex justify-center items-center bg-[#fef5e7] p-6">
          <Lottie
            animationData={loginAnimation}
            loop={true}
            className="w-full h-full"
          />
        </div>

        {/* Login Form */}
        <div className="lg:w-1/2 flex flex-col justify-center items-center p-10 w-full">
          <h2 className="text-3xl md:text-4xl font-bold text-[#faa82d] mb-4">
            Welcome Back!
          </h2>
          <p className="text-gray-600 mb-6 text-center">
            Sign in with your email or Google account to continue.
          </p>

          <button
            onClick={handleGoogleSignIn}
            className="flex items-center gap-3 bg-[#faa82d] hover:bg-[#e69522] text-white px-6 py-3 rounded-lg shadow-md transition duration-300 cursor-pointer"
          >
            <FaGoogle className="text-xl" />
            Sign in with Google
          </button>
          {/* Divider */}
          <div className="divider my-4">OR</div>

          <form onSubmit={handleLogin} className="w-full max-w-sm space-y-4">
            {/* Email */}
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Enter password"
                  className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
                />
                <button
                  type="button"
                  className="absolute right-3 top-2.5 text-gray-500 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#faa82d] hover:bg-[#e69522] text-white py-2 rounded-lg shadow-md transition duration-300 cursor-pointer"
            >
              Login
            </button>
          </form>

          {/* Link to Register */}
          <p className="mt-4 text-gray-600">
            Don't have an account?{" "}
            <Link to="/register" className="text-[#faa82d] font-medium">
              Register
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;
