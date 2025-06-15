import React, { useContext } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import axios from "axios";
import useTitle from "../hooks/useTitle";
import AuthContext from "../contexts/AuthContext";

const AddFood = () => {
  useTitle("Add Food");
  const { user } = useContext(AuthContext);
  console.log(user.accessToken);
  const navigate = useNavigate();

  const handleAddFood = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const newFood = Object.fromEntries(formData.entries());
    newFood.status = "available";
    newFood.donorName = user.displayName;
    newFood.donorEmail = user.email;
    newFood.donorImg = user.photoURL;

    try {
      const token = await user.getIdToken();
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/foods`,
        newFood,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.insertedId) {
        Swal.fire({
          icon: "success",
          title: "Food Added Successfully",
          text: `Food: ${newFood?.name}`,
          timer: 1500,
          showConfirmButton: false,
        });
        form.reset();
        // navigate("/available-foods");
      }
    } catch (err) {
      console.error("Add food error:", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message,
      });
    }
  };

  return (
    <section className="w-11/12 lg:w-9/12 mx-auto">
      <div className="bg-white shadow-md rounded-xl p-8 my-10 border border-gray-200">
        <h2 className="text-3xl font-bold text-center mb-8 text-[#faa82d]">
          Add New Food
        </h2>

        <form
          onSubmit={handleAddFood}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Food Name */}
          <div className="flex flex-col">
            <label htmlFor="name" className="font-medium mb-1 text-gray-700">
              Food Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              required
              className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
              placeholder="e.g., Cooked Rice"
            />
          </div>

          {/* Food Image */}
          <div className="flex flex-col">
            <label htmlFor="img" className="font-medium mb-1 text-gray-700">
              Food Image URL
            </label>
            <input
              type="url"
              name="img"
              id="img"
              required
              className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
              placeholder="https://image-link.com"
            />
          </div>

          {/* Quantity */}
          <div className="flex flex-col">
            <label
              htmlFor="available"
              className="font-medium mb-1 text-gray-700"
            >
              Quantity
            </label>
            <input
              type="text"
              name="available"
              id="available"
              required
              className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
              placeholder="e.g., 3 plates / 2kg"
            />
          </div>

          {/* Pickup Location */}
          <div className="flex flex-col">
            <label
              htmlFor="location"
              className="font-medium mb-1 text-gray-700"
            >
              Pickup Location
            </label>
            <input
              type="text"
              name="location"
              id="location"
              required
              className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
              placeholder="e.g., Dhanmondi 27"
            />
          </div>

          {/* Expiry Date & Time */}
          <div className="flex flex-col md:col-span-2">
            <label
              htmlFor="expireAt"
              className="font-medium mb-1 text-gray-700"
            >
              Expired Date & Time
            </label>
            <input
              type="datetime-local"
              name="expireAt"
              id="expireAt"
              required
              className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
            />
          </div>

          {/* Additional Notes */}
          <div className="flex flex-col md:col-span-2">
            <label htmlFor="notes" className="font-medium mb-1 text-gray-700">
              Additional Notes
            </label>
            <textarea
              name="notes"
              id="notes"
              className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
              placeholder="e.g., Best consumed within 6 hours."
            />
          </div>

          {/* Donor Info */}
          <div className="flex flex-col">
            <label className="font-medium mb-1 text-gray-700">Donor Name</label>
            <input
              type="text"
              name="donorName"
              value={user.displayName}
              readOnly
              className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
            />
          </div>
          <div className="flex flex-col">
            <label className="font-medium mb-1 text-gray-700">
              Donor Email
            </label>
            <input
              type="email"
              name="donorEmail"
              value={user.email}
              readOnly
              className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
            />
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="btn w-full text-white bg-[#faa82d] hover:bg-[#e69522] transition"
            >
              Add Food
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default AddFood;
