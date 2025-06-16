import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import axiosSecure from "../hooks/axiosSecure";
import { motion } from "framer-motion";
import Spinner from "../components/Spinner";
import useTitle from "../hooks/useTitle";

const AvailableFoods = () => {
  useTitle("Available Foods");
  const [foods, setFoods] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [gridCols, setGridCols] = useState(3);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axiosSecure
      .get(`/foods-available?search=${searchText}&sort=${sortOrder}`)
      .then((res) => setFoods(res.data))
      .catch((err) => console.error("Failed to fetch foods:", err))
      .finally(() => setLoading(false));
  }, [searchText, sortOrder]);

  const handleSearch = (e) => {
    setSearchText(e.target.value.toLowerCase());
  };

  const toggleSort = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  const toggleLayout = () => {
    setGridCols((prev) => (prev === 3 ? 2 : 3));
  };

  // Format date to BD time
  const formatDateBD = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleString("en-BD", {
      timeZone: "Asia/Dhaka",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  if (loading) return <Spinner />;

  return (
    <section className="max-w-7xl mx-auto p-4">
      {/* Search & Controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
        <input
          type="text"
          value={searchText}
          onChange={handleSearch}
          placeholder="Search by food name..."
          className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
        />
        <div className="flex gap-4">
          <button onClick={toggleSort} className="btn bg-[#faa82d] text-white">
            Sort by Expire Date ({sortOrder === "asc" ? "⬆️" : "⬇️"})
          </button>
          <button onClick={toggleLayout} className="btn bg-gray-200">
            {gridCols === 3 ? "2-Column View" : "3-Column View"}
          </button>
        </div>
      </div>

      {/* Food Cards */}
      <div
        className={`grid gap-6 ${
          gridCols === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
        } grid-cols-1`}
      >
        {foods.length === 0 ? (
          <p className="text-center text-gray-500 col-span-full">
            No foods found.
          </p>
        ) : (
          foods.map((food) => (
            <motion.div
              key={food._id}
              className="bg-white rounded-lg shadow p-4 flex flex-col justify-between"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src={food.img}
                alt={food.name}
                className="w-full h-40 object-cover rounded"
              />
              <div className="mt-4">
                <h3 className="text-xl font-bold">{food.name}</h3>
                <p className="text-gray-600 text-sm">
                  Location: {food.location}
                </p>
                <p className="text-gray-500 text-sm">
                  Expire: {formatDateBD(food.expireAt)}
                </p>
              </div>
              <button
                onClick={() => navigate(`/food-details/${food._id}`)}
                className="mt-4 btn btn-sm bg-[#faa82d] hover:bg-[#e69522] text-white"
              >
                View Details
              </button>
            </motion.div>
          ))
        )}
      </div>
    </section>
  );
};

export default AvailableFoods;
