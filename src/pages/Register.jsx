import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa6";
import useTitle from "../hooks/useTitle";
import AuthContext from "../contexts/AuthContext";
import Swal from "sweetalert2";
import Spinner from "../components/Spinner";
import registerAnimation from "../assets/animation/register.json";
import Lottie from "lottie-react";

const Register = () => {
  useTitle("Register");
  const navigate = useNavigate();
  const from = useLocation().state?.from?.pathname || "/";
  const { loading, signIn, googleSignIn, updatedProfile } =
    useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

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

  const handleRegister = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const photoURL = e.target.photoURL.value;
    const password = e.target.password.value;

    // Password validation
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasMinLength = password.length >= 6;

    if (!hasUpper || !hasLower || !hasMinLength) {
      let errorMsg = "<ul class='text-left list-disc list-inside'>";
      if (!hasUpper) errorMsg += "<li>At least one uppercase letter</li>";
      if (!hasLower) errorMsg += "<li>At least one lowercase letter</li>";
      if (!hasMinLength) errorMsg += "<li>At least 6 characters</li>";
      errorMsg += "</ul>";

      Swal.fire({
        icon: "error",
        title: "Password Requirements",
        html: errorMsg,
        confirmButtonColor: "#faa82d",
      });

      return;
    }

    setError("");

    try {
      const result = await signIn(email, password);
      await updatedProfile(name, photoURL);
      const user = result?.user;
      console.log(user);
      Swal.fire({
        position: "center",
        icon: "success",
        title: `Welcome, ${user?.displayName}!`,
        text: "Your account has been created.",
        showConfirmButton: false,
        timer: 2000,
      });
      navigate("/", { replace: true });
    } catch (error) {
      setError(error.message);
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: error.message,
        confirmButtonColor: "#faa82d",
      });
    }
  };

  if (loading) return <Spinner />;

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-yellow-50 to-orange-100 px-4 py-5 md:px-0">
      <div className="max-w-5xl w-full bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
        {/* Lottie Animation */}
        <div className="lg:w-1/2 flex justify-center items-center bg-[#fef5e7] p-6">
          <Lottie
            animationData={registerAnimation}
            loop={true}
            className="w-full h-full"
          />
        </div>

        {/* Registration Form */}
        <div className="lg:w-1/2 flex flex-col justify-center items-center p-10 w-full">
          <h2 className="text-3xl md:text-4xl font-bold text-[#faa82d] mb-4">
            Create Account
          </h2>
          <p className="text-gray-600 mb-6 text-center">
            Sign up with your email and password or continue with Google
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

          {error && (
            <div className="mb-4 w-full max-w-sm text-sm text-red-600 bg-red-100 px-3 py-2 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="w-full max-w-sm space-y-4">
            {/* Name */}
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="Enter your name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
              />
            </div>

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

            {/* Photo URL */}
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Photo URL
              </label>
              <input
                type="url"
                name="photoURL"
                placeholder="https://example.com/photo.jpg"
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
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-500"
                >
                  {showPassword ? (
                    <FaEyeSlash size={20} />
                  ) : (
                    <FaEye size={20} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#faa82d] hover:bg-[#e69522] text-white py-2 rounded-lg shadow-md transition duration-300 cursor-pointer"
            >
              Register
            </button>
          </form>

          <p className="mt-4 text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-[#faa82d] font-medium">
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Register;
