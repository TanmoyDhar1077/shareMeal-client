import React from "react";
import { motion } from "framer-motion";

const FoodCard = ({featuredFoods, handleViewDetails}) => {
  return (
    
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredFoods.map((food, idx) => (
          <motion.div
            key={food.id}
            className="bg-white rounded-lg shadow-lg p-4 flex flex-col"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2 }}
          >
            <img
              src={food.img}
              alt={food.name}
              className="h-48 w-full object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">{food.name}</h3>
            <p className="text-gray-600 mb-4">
              Available Quantity: <strong>{food.available}</strong>
            </p>
            <button
              className="mt-auto btn bg-[#faa82d] text-white hover:bg-[#e69522] rounded"
              onClick={() => handleViewDetails(food.id)}
            >
              View Details
            </button>
          </motion.div>
        ))}
      </div>
  );
};

export default FoodCard;
