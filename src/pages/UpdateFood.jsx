import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import Swal from "sweetalert2";
import AuthContext from "../contexts/AuthContext";
import Spinner from "../components/Spinner";
import useTitle from "../hooks/useTitle";

const fetchFood = async ({ queryKey }) => {
  const [, id, token] = queryKey;
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/food/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

const UpdateFood = () => {
  useTitle("Update Food");
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useContext(AuthContext);

  const tokenPromise = user?.getIdToken?.();

  const { data: food, isLoading } = useQuery({
    queryKey: ["food", id, tokenPromise],
    queryFn: async () =>
      fetchFood({ queryKey: ["food", id, await tokenPromise] }),
    enabled: !!id && !!user,
  });

  const mutation = useMutation({
    mutationFn: async (updatedFood) => {
      const token = await user.getIdToken();
      return axios.put(
        `${import.meta.env.VITE_API_URL}/food/${id}`,
        updatedFood,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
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
          {/* Reuse form inputs like in AddFood */}
          <div className="flex flex-col">
            <label htmlFor="name" className="font-medium mb-1 text-gray-700">
              Food Name
            </label>
            <input
              defaultValue={food.name}
              type="text"
              name="name"
              id="name"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="img" className="font-medium mb-1 text-gray-700">
              Image URL
            </label>
            <input
              defaultValue={food.img}
              type="url"
              name="img"
              id="img"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="available"
              className="font-medium mb-1 text-gray-700"
            >
              Quantity
            </label>
            <input
              defaultValue={food.available}
              type="text"
              name="available"
              id="available"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="location"
              className="font-medium mb-1 text-gray-700"
            >
              Pickup Location
            </label>
            <input
              defaultValue={food.location}
              type="text"
              name="location"
              id="location"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
            />
          </div>

          <div className="flex flex-col md:col-span-2">
            <label
              htmlFor="expireAt"
              className="font-medium mb-1 text-gray-700"
            >
              Expiry Date & Time
            </label>
            <input
              defaultValue={food.expireAt}
              type="datetime-local"
              name="expireAt"
              id="expireAt"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#faa82d]"
            />
          </div>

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

export default UpdateFood;
