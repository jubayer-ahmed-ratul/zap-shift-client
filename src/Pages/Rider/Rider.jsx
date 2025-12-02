import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

const Rider = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await axios.post("http://localhost:3000/riders", data);
      if (res.data.success) {
        console.log("Rider saved:", res.data.data);
        alert("Rider info submitted successfully!");
      } else {
        alert("Failed to save rider info.");
      }
    } catch (error) {
      console.error("Error saving rider:", error);
      alert("Error saving rider info.");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">Rider Registration</h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {/* Rider Details */}
        <div className="border rounded-xl p-6 shadow">
          <h3 className="text-xl font-bold mb-4">Rider Details</h3>
          <label className="font-semibold">Name</label>
          <input
            type="text"
            {...register("name", { required: true })}
            className="input input-bordered w-full mb-2"
            placeholder="Full Name"
          />
          {errors.name && <p className="text-red-500">Required</p>}

          <label className="font-semibold">Email</label>
          <input
            type="email"
            {...register("email", { required: true })}
            className="input input-bordered w-full mb-2"
            placeholder="Email"
          />
          {errors.email && <p className="text-red-500">Required</p>}

          <label className="font-semibold">Region</label>
          <input
            type="text"
            {...register("region", { required: true })}
            className="input input-bordered w-full mb-2"
            placeholder="Region"
          />
          {errors.region && <p className="text-red-500">Required</p>}

          <label className="font-semibold">District</label>
          <input
            type="text"
            {...register("district", { required: true })}
            className="input input-bordered w-full mb-2"
            placeholder="District"
          />
          {errors.district && <p className="text-red-500">Required</p>}

          <label className="font-semibold">Address</label>
          <textarea
            {...register("address", { required: true })}
            className="textarea textarea-bordered w-full mb-2"
            placeholder="Full Address"
          />
          {errors.address && <p className="text-red-500">Required</p>}
        </div>

        {/* More Details */}
        <div className="border rounded-xl p-6 shadow">
          <h3 className="text-xl font-bold mb-4">More Details</h3>

          <label className="font-semibold">Driving License</label>
          <input
            type="text"
            {...register("drivingLicense", { required: true })}
            className="input input-bordered w-full mb-2"
            placeholder="Driving License Number"
          />
          {errors.drivingLicense && <p className="text-red-500">Required</p>}

          <label className="font-semibold">NID</label>
          <input
            type="text"
            {...register("nid", { required: true })}
            className="input input-bordered w-full mb-2"
            placeholder="National ID Number"
          />
          {errors.nid && <p className="text-red-500">Required</p>}

          <label className="font-semibold">Bike Info</label>
          <input
            type="text"
            {...register("bike", { required: true })}
            className="input input-bordered w-full mb-2"
            placeholder="Bike Model / Number"
          />
          {errors.bike && <p className="text-red-500">Required</p>}
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2 text-center mt-4">
          <button type="submit" className="btn btn-primary">
            Submit Rider Info
          </button>
        </div>
      </form>
    </div>
  );
};

export default Rider;
