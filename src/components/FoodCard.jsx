import React, { useContext } from "react";
import { motion } from "framer-motion";
import AuthContext from "../contexts/AuthContext";
import { useNavigate } from "react-router";

const FoodCard = ({ foods }) => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const handleViewDetails = (id) => {
    if (!user) {
      navigate("/login");
    } else {
      navigate(`/food-details/${id}`);
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {foods.map((food, idx) => (
        <motion.div
          key={food._id}
          className="bg-white rounded-lg shadow-lg p-4 flex flex-col"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.2 }}
        >
          <img
            src={food?.foodImage}
            alt={food?.foodName}
            className="h-48 w-full object-cover rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold mb-2">{food?.foodName}</h3>
          <p className="text-gray-600 mb-4">
            Available Quantity: <strong>{food.foodQuantity}</strong>
          </p>
          <button
            className="mt-auto btn bg-[#faa82d] text-white hover:bg-[#e69522] rounded"
            onClick={() => handleViewDetails(food._id)}
          >
            View Details
          </button>
        </motion.div>
      ))}
    </div>
  );
};

export default FoodCard;

