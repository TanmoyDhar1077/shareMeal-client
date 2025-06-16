import React, { useContext, useEffect, useState } from "react";
import axiosSecure from "../hooks/axiosSecure";
import AuthContext from "../contexts/AuthContext";
import Spinner from "../components/Spinner";
import useTitle from "../hooks/useTitle";

const MyFoodRequest = () => {
  useTitle("My Food Requests");
  const { user } = useContext(AuthContext);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosSecure
      .get(`/my-requests?email=${user.email}`)
      .then((res) => setRequests(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [user.email]);

  if (loading) return <Spinner />;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-center">My Food Requests</h2>
      {requests.length === 0 ? (
        <p className="text-center text-gray-500">No food requests found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full border border-[#faa82d]">
            <thead className="bg-[#faa82d] text-white">
              <tr>
                <th>#</th>
                <th>Food Name</th>
                <th>Donor Name</th>
                <th>Location</th>
                <th>Expire Date</th>
                <th>Request Date</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req, index) => (
                <tr key={req._id}>
                  <td>{index + 1}</td>
                  <td>{req.foodName}</td>
                  <td>{req.donorName}</td>
                  <td>{req.location || "N/A"}</td>
                  <td>{new Date(req.expireAt).toLocaleString("en-BD")}</td>
                  <td>{new Date(req.requestDate).toLocaleString("en-BD")}</td>
                  <td>{req.notes || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyFoodRequest;
