import React, { useContext } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import AuthContext from "../contexts/AuthContext";
import useTitle from "../hooks/useTitle";
import { section } from "motion/react-client";
import works from "../assets/works.svg";
import banner from "../assets/banner.jpg";
import FoodCard from "../components/FoodCard";

// Dummy food data (replace with API call in real app)
const featuredFoods = [
  { id: 1, name: "Veggie Salad", img: "/images/salad.jpg", available: 25 },
  { id: 2, name: "Chicken Wrap", img: "/images/wrap.jpg", available: 30 },
  { id: 3, name: "Fruit Platter", img: "/images/fruits.jpg", available: 20 },
  { id: 4, name: "Pasta Bowl", img: "/images/pasta.jpg", available: 18 },
  { id: 5, name: "Sushi Combo", img: "/images/sushi.jpg", available: 15 },
  { id: 6, name: "BBQ Platter", img: "/images/bbq.jpg", available: 40 },
];

const Home = () => {
  useTitle("Home");
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleViewDetails = (id) => {
    if (!user) {
      navigate("/login");
    } else {
      navigate(`/food-details/${id}`);
    }
  };

  return (
    <section className="max-w-7xl mt-8 flex flex-col gap-16">
      {/* Banner */}
      <motion.section
        className="bg-cover bg-center rounded-lg"
        style={{ backgroundImage: `url(${banner})` }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        <motion.div
          className="bg-black/50 p-8 rounded-lg text-white text-center"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Welcome to ShareMeal!
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Delicious meals, shared with love and purpose.
          </p>
          <button
            className="btn bg-[#faa82d] hover:bg-[#e69522] text-white text-lg px-6 py-3 rounded"
            onClick={() => navigate("/available-foods")}
          >
            Explore Now
          </button>
        </motion.div>
      </motion.section>

      {/* Featured Foods */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8">Featured Foods</h2>
        <FoodCard
          featuredFoods={featuredFoods}
          handleViewDetails={handleViewDetails}
        ></FoodCard>
        <div className="text-center mt-8">
          <button
            className="btn bg-[#faa82d] text-white px-8 py-3 rounded hover:bg-[#e69522] text-lg"
            onClick={() => navigate("/available-foods")}
          >
            Show All Foods
          </button>
        </div>
      </section>

      {/* Extra Section #1: How It Works */}
      <motion.section
        className="bg-[#ffd18d] shadow-md shadow-gray-200 rounded-xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        variants={{
          hidden: { opacity: 0, x: -100 },
          visible: { opacity: 1, x: 0 },
        }}
      >
        <div className="flex flex-col lg:flex-row items-center gap-8 px-4">
          <motion.img
            src={works}
            alt="How it works"
            className="rounded-lg w-full lg:w-1/2"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
          <div className="lg:w-1/2 py-4">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <ol className="list-decimal list-inside text-gray-700 space-y-2">
              <li>Post your excess food.</li>
              <li>Browse available meals near you.</li>
              <li>Request and enjoy a meal.</li>
            </ol>
          </div>
        </div>
      </motion.section>

      {/*  Extra Section #2: Join Our Community */}
      <motion.section
        className="py-16 flex flex-col items-center text-center px-4"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <h2 className="text-3xl font-bold mb-4">
          Join Our Food-Saving Community
        </h2>
        <p className="text-gray-700 mb-6 max-w-2xl">
          Together, we can reduce food waste and nourish our community. Share
          leftover meals or request meals when you need them.
        </p>
        <button
          className="btn bg-[#faa82d] text-white px-6 py-3 rounded hover:bg-[#e69522]"
          onClick={() => navigate("/register")}
        >
          Sign Up Now
        </button>
      </motion.section>
    </section>
  );
};

export default Home;
