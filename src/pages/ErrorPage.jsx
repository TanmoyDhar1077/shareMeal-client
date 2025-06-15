import Lottie from "lottie-react";
import { Link, useRouteError } from "react-router";
import errorAnimation from "../assets/animation/error.json";

const ErrorPage = () => {
  const error = useRouteError();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-yellow-50 to-orange-100 px-4 py-10">
      <h1 className="text-4xl md:text-5xl font-bold text-[#faa82d] mb-4 text-center">
        Oops!
      </h1>

      <div className="w-full max-w-lg mx-auto">
        <Lottie animationData={errorAnimation} loop={true} className="w-full h-auto" />
      </div>

      <p className="text-lg md:text-xl mt-6 text-center text-gray-700">
        Sorry, an unexpected error has occurred.
      </p>

      <p className="text-gray-600 italic mt-2 text-center px-4">
        {error?.statusText || error?.message}
      </p>

      <Link
        to="/"
        className="mt-6 inline-block bg-[#faa82d] hover:bg-[#e69522] text-white py-2 px-5 rounded-lg shadow-md transition"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default ErrorPage;
