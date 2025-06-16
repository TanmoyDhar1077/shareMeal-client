import React, { useContext, useEffect, useState } from "react";
import axiosSecure from "../hooks/axiosSecure";
import AuthContext from "../contexts/AuthContext";
import Spinner from "../components/Spinner";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import useTitle from "../hooks/useTitle";

const ManageMyFoods = () => {
  useTitle("Manage My Foods");
  const { user } = useContext(AuthContext);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.email) {
      axiosSecure
        .get(`/my-foods?email=${user.email}`)
        .then((res) => setFoods(res.data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [user?.email]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#faa82d",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure
          .delete(`/foods/${id}`)
          .then(() => {
            setFoods(foods.filter((food) => food._id !== id));
            Swal.fire({
              icon: "success",
              title: "Deleted Successfully!",
              timer: 1500,
              showConfirmButton: false,
            });
          })
          .catch((err) => {
            Swal.fire({
              icon: "error",
              title: "Delete Failed",
              text: err.message,
              showConfirmButton: true,
              confirmButtonColor: "#faa82d",
            });
            console.error(err);
          });
      }
    });
  };

  if (loading) return <Spinner />;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-center">Manage My Foods</h2>
      {foods.length === 0 ? (
        <p className="text-center text-gray-500">No foods found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full border border-[#faa82d]">
            <thead className="bg-[#faa82d] text-white">
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Name</th>
                <th>Location</th>
                <th>Status</th>
                <th>Expire Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {foods.map((food, index) => (
                <tr key={food._id}>
                  <td>{index + 1}</td>
                  <td>
                    <img
                      src={food.img}
                      alt={food.name}
                      className="w-12 h-12 rounded"
                    />
                  </td>
                  <td>{food.name}</td>
                  <td>{food.location}</td>
                  <td>{food.status}</td>
                  <td>{new Date(food.expireAt).toLocaleDateString("en-BD")}</td>
                  <td className="flex gap-2">
                    <button
                      onClick={() => navigate(`/update-food/${food._id}`)}
                      className="btn btn-sm bg-blue-500 text-white"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDelete(food._id)}
                      className="btn btn-sm bg-red-500 text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageMyFoods;
