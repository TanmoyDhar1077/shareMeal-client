import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router";
import axiosSecure from "../hooks/axiosSecure";
import AuthContext from "../contexts/AuthContext";
import Swal from "sweetalert2";
import Spinner from "../components/Spinner";
import { motion } from "framer-motion";
import useTitle from "../hooks/useTitle";

const FoodDetails = () => {
  useTitle("Food Details");
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [food, setFood] = useState(null);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosSecure
      .get(`/food/${id}`)
      .then((res) => {
        if (res.data) setFood(res.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  const handleRequest = () => {
    const requestData = {
      foodId: food?._id,
      foodName: food?.name,
      donorName: food?.donorName,
      donorEmail: food?.donorEmail,
      userEmail: user.email,
      location: food?.location,
      expireAt: food?.expireAt,
      requestDate: new Date().toISOString(),
      notes,
    };

    axiosSecure
      .post("/request-food", requestData)
      .then(() => {
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Requested!",
          text: "Your food request was successful.",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/food-requests");
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Request Failed",
          text: error.response?.data?.message || "Something went wrong",
          confirmButtonColor: "#faa82d",
        });
        console.error(error);
      });
  };

  if (loading) return <Spinner />;
  if (!food)
    return <p className="text-center text-gray-500">Food not found.</p>;

  return (
    <motion.div className="max-w-xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-center mb-2">{food?.name}</h2>
      <img
        src={food?.img}
        alt={food?.name}
        className="w-full h-64 object-cover rounded mb-4"
      />
      <div className="bg-white p-4 rounded shadow">
        <p>
          <strong>Donor:</strong> {food?.donorName} ({food?.donorEmail})
        </p>
        <p>
          <strong>Quantity:</strong> {food?.available}
        </p>
        <p>
          <strong>Pickup Location:</strong> {food?.location}
        </p>
        <p>
          <strong>Expire Date:</strong>{" "}
          {new Date(food?.expireAt).toLocaleString("en-BD", {
            timeZone: "Asia/Dhaka",
          })}
        </p>
        <p>
          <strong>Additional Notes:</strong> {food?.notes || "-"}
        </p>

        <textarea
          className="w-full border rounded p-2 mt-4"
          placeholder="Add a note (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <button
          className="mt-4 w-full btn bg-[#faa82d] hover:bg-[#e69522] text-white"
          onClick={handleRequest}
        >
          Request
        </button>
      </div>
    </motion.div>
  );
};

export default FoodDetails;
