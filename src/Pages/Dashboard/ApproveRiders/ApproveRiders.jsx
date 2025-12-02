import React from "react";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useQuery, useQueryClient } from "@tanstack/react-query";

const ApproveRiders = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  // GET Riders
  const { data: riders = [], isLoading } = useQuery({
    queryKey: ["riders"],
    queryFn: async () => {
      const res = await axiosSecure.get("/riders");
      return res.data.data; // backend structure: { success: true, data: [...] }
    },
  });

  const handleApprove = async (id) => {
    try {
      await axiosSecure.patch(`/riders/${id}`, { status: "approved" });
      queryClient.invalidateQueries(["riders"]);
    } catch (error) {
      console.error("Failed to approve rider:", error);
    }
  };

  const handleReject = async (id) => {
    try {
      await axiosSecure.patch(`/riders/${id}`, { status: "rejected" });
      queryClient.invalidateQueries(["riders"]);
    } catch (error) {
      console.error("Failed to reject rider:", error);
    }
  };

  if (isLoading) return <p className="p-6">Loading riders...</p>;

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">Rider Approval List</h2>

      {riders.length === 0 ? (
        <p>No riders found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Region</th>
                <th>District</th>
                <th>Address</th>
                <th>License</th>
                <th>NID</th>
                <th>Bike</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {riders.map((rider, idx) => (
                <tr key={rider._id} className="hover:bg-gray-50">
                  <td>{idx + 1}</td>
                  <td>{rider.name}</td>
                  <td>{rider.email}</td>
                  <td>{rider.region}</td>
                  <td>{rider.district}</td>
                  <td>{rider.address}</td>
                  <td>{rider.drivingLicense}</td>
                  <td>{rider.nid}</td>
                  <td>{rider.bike}</td>
                  <td>
                    <span
                      className={`font-semibold ${
                        rider.status === "approved"
                          ? "text-green-600"
                          : rider.status === "rejected"
                          ? "text-red-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {rider.status || "pending"}
                    </span>
                  </td>
                  <td className="flex gap-2">
                    {rider.status !== "approved" && (
                      <button
                        onClick={() => handleApprove(rider._id)}
                        className="btn btn-success btn-sm"
                      >
                        Approve
                      </button>
                    )}
                    {rider.status !== "rejected" && (
                      <button
                        onClick={() => handleReject(rider._id)}
                        className="btn btn-error btn-sm"
                      >
                        Reject
                      </button>
                    )}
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

export default ApproveRiders;
