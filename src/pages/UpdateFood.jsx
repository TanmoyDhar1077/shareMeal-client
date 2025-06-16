import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import Spinner from "../components/Spinner";
import axiosSecure from "../hooks/axiosSecure";
import AuthContext from "../contexts/AuthContext";
import useTitle from "../hooks/useTitle";

const fetchFood = async (id) => {
  const res = await axiosSecure.get(`/food/${id}`);
  return res.data;
};

const UpdateFood = () => {
  useTitle("Update Food");
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useContext(AuthContext);

  const { data: food, isLoading } = useQuery({
    queryKey: ["food", id],
    queryFn: () => fetchFood(id),
    enabled: !!id && !!user,
  });

  const mutation = useMutation({
    mutationFn: async (updatedFood) => {
      return axiosSecure.put(`/food/${id}`, updatedFood, {
        headers: { "Content-Type": "application/json" },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["food", id]);
      Swal.fire({
        icon: "success",
        title: "Updated Successfully!",
        timer: 1500,
        showConfirmButton: false,
      });
      navigate("/my-foods");
    },
    onError: (err) => {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: err.message,
      });
    },
  });

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const updated = Object.fromEntries(formData.entries());
    mutation.mutate(updated);
  };

  if (isLoading || !food) return <Spinner />;

  return (
    <section className="w-11/12 lg:w-9/12 mx-auto">
      <div className="bg-white shadow-md rounded-xl p-8 my-10 border border-gray-200">
        <h2 className="text-3xl font-bold text-center mb-8 text-[#faa82d]">
          Update Food Info
        </h2>

        <form
          onSubmit={handleUpdate}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <InputField label="Food Name" name="name" defaultValue={food.name} />
          <InputField
            label="Image URL"
            name="img"
            type="url"
            defaultValue={food.img}
          />
          <InputField
            label="Quantity"
            name="available"
            defaultValue={food.available}
          />
          <InputField
            label="Pickup Location"
            name="location"
            defaultValue={food.location}
          />
          <InputField
            label="Expiry Date & Time"
            name="expireAt"
            type="datetime-local"
            defaultValue={food.expireAt}
            colSpan
          />
          <div className="flex flex-col md:col-span-2">
            <label htmlFor="notes" className="font-medium mb-1 text-gray-700">
              Additional Notes
            </label>
            <textarea
              defaultValue={food.notes}
              name="notes"
              id="notes"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="btn w-full text-white bg-[#faa82d] hover:bg-[#e69522] transition"
            >
              Update Food
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

// Reusable input component
const InputField = ({
  label,
  name,
  defaultValue,
  type = "text",
  colSpan = false,
}) => (
  <div className={`flex flex-col ${colSpan ? "md:col-span-2" : ""}`}>
    <label htmlFor={name} className="font-medium mb-1 text-gray-700">
      {label}
    </label>
    <input
      defaultValue={defaultValue}
      type={type}
      name={name}
      id={name}
      required
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
    />
  </div>
);

export default UpdateFood;
