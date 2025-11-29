import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLoaderData, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const SendParcel = () => {
  const serviceCenters = useLoaderData();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      parcelType: "document",
    },
  });

  const { user } = useAuth();
  const AxiosSecure = useAxiosSecure();

  const [senderDistricts, setSenderDistricts] = useState([]);
  const [receiverDistricts, setReceiverDistricts] = useState([]);

  const selectedSenderRegion = watch("senderRegion");
  const selectedReceiverRegion = watch("receiverRegion");
  const selectedSenderDistrict = watch("senderDistrict");
  const selectedReceiverDistrict = watch("receiverDistrict");
  const parcelType = watch("parcelType");
  const parcelWeight = parseFloat(watch("parcelWeight")) || 0;

  const regions = [...new Set(serviceCenters.map((item) => item.region))];

  // Sender District update
  useEffect(() => {
    if (selectedSenderRegion) {
      const districts = [
        ...new Set(
          serviceCenters
            .filter((item) => item.region === selectedSenderRegion)
            .map((item) => item.district)
        ),
      ];
      setSenderDistricts(districts);
      setValue("senderDistrict", "");
    } else setSenderDistricts([]);
  }, [selectedSenderRegion, serviceCenters, setValue]);

  // Receiver District update
  useEffect(() => {
    if (selectedReceiverRegion) {
      const districts = [
        ...new Set(
          serviceCenters
            .filter((item) => item.region === selectedReceiverRegion)
            .map((item) => item.district)
        ),
      ];
      setReceiverDistricts(districts);
      setValue("receiverDistrict", "");
    } else setReceiverDistricts([]);
  }, [selectedReceiverRegion, serviceCenters, setValue]);

  // Price Calculation
  const calculatePrice = () => {
    let price = 0;
    const sameCity =
      selectedSenderDistrict &&
      selectedReceiverDistrict &&
      selectedSenderDistrict === selectedReceiverDistrict;

    if (parcelType === "document") {
      price = sameCity ? 60 : 80;
    } else if (parcelType === "non-document") {
      if (parcelWeight <= 3) {
        price = sameCity ? 110 : 150;
      } else {
        const extraKg = parcelWeight - 3;
        price = sameCity
          ? 110 + extraKg * 40
          : 150 + extraKg * 40 + 40;
      }
    }
    return price;
  };

  // Submit Handler
  const handleSendParcel = (data) => {
    const totalPrice = calculatePrice();
    data.cost = totalPrice;

    Swal.fire({
      title: "Confirm Order",
      html: `<p>Total Price: <strong>৳${totalPrice}</strong></p>`,
      icon: "info",
      showCancelButton: true,
      confirmButtonText: "Confirm",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        AxiosSecure.post("/parcels", data)
          .then((res) => {
            Swal.fire("Success!", "Your parcel has been sent.", "success").then(
              () => {
                navigate("/dashboard/my-parcels");
              }
            );
          })
          .catch(() => {
            Swal.fire("Error", "Something went wrong. Try again.", "error");
          });
      } else {
        Swal.fire("Cancelled", "Your parcel order was cancelled.", "error");
      }
    });
  };

  return (
    <div className="p-6">
      <h2 className="text-4xl font-bold mb-6">Send a Parcel</h2>

      <form onSubmit={handleSubmit(handleSendParcel)} className="space-y-6">
        {/* Parcel Type */}
        <div className="flex items-center gap-8">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              {...register("parcelType")}
              value="document"
              className="radio"
              defaultChecked
            />
            Document
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              {...register("parcelType")}
              value="non-document"
              className="radio"
            />
            Non-Document
          </label>
        </div>

        {/* Parcel Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold">Parcel Name</label>
            <input
              type="text"
              {...register("parcelName", { required: true })}
              className="input input-bordered w-full"
              placeholder="Enter parcel name"
            />
            {errors.parcelName && <p className="text-red-500">Required</p>}
          </div>

          <div>
            <label className="font-semibold">Parcel Weight (KG)</label>
            <input
              type="number"
              step="0.1"
              {...register("parcelWeight", { required: true })}
              className="input input-bordered w-full"
              placeholder="e.g. 2.5"
            />
            {errors.parcelWeight && <p className="text-red-500">Required</p>}
          </div>
        </div>

        {/* Sender & Receiver */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Sender */}
          <div className="border rounded-xl p-4 shadow">
            <h3 className="text-xl font-bold mb-3">Sender Details</h3>
            <label className="font-semibold">Name</label>
            <input
              type="text"
              {...register("senderName", { required: true })}
              defaultValue={user?.displayName}
              className="input input-bordered w-full mb-2"
            />
            <label className="font-semibold">Email</label>
            <input
              type="email"
              {...register("senderEmail", { required: true })}
              defaultValue={user?.email}
              className="input input-bordered w-full mb-2"
            />
            <label className="font-semibold">Address</label>
            <textarea
              {...register("senderAddress", { required: true })}
              className="textarea textarea-bordered w-full mb-2"
            />
            <label className="font-semibold">Phone</label>
            <input
              type="text"
              {...register("senderPhone", { required: true })}
              className="input input-bordered w-full mb-2"
            />
            <label className="font-semibold">Region</label>
            <select
              {...register("senderRegion", { required: true })}
              className="input input-bordered w-full mb-2"
            >
              <option value="">Select Region</option>
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
            <label className="font-semibold">District</label>
            <select
              {...register("senderDistrict", { required: true })}
              className="input input-bordered w-full mb-2"
              disabled={!selectedSenderRegion}
            >
              <option value="">Select District</option>
              {senderDistricts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </div>

          {/* Receiver */}
          <div className="border rounded-xl p-4 shadow">
            <h3 className="text-xl font-bold mb-3">Receiver Details</h3>
            <label className="font-semibold">Name</label>
            <input
              type="text"
              {...register("receiverName", { required: true })}
              className="input input-bordered w-full mb-2"
            />
            <label className="font-semibold">Email</label>
            <input
              type="email"
              {...register("receiverEmail", { required: true })}
              className="input input-bordered w-full mb-2"
            />
            <label className="font-semibold">Address</label>
            <textarea
              {...register("receiverAddress", { required: true })}
              className="textarea textarea-bordered w-full mb-2"
            />
            <label className="font-semibold">Phone</label>
            <input
              type="text"
              {...register("receiverPhone", { required: true })}
              className="input input-bordered w-full mb-2"
            />
            <label className="font-semibold">Region</label>
            <select
              {...register("receiverRegion", { required: true })}
              className="input input-bordered w-full mb-2"
            >
              <option value="">Select Region</option>
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
            <label className="font-semibold">District</label>
            <select
              {...register("receiverDistrict", { required: true })}
              className="input input-bordered w-full mb-2"
              disabled={!selectedReceiverRegion}
            >
              <option value="">Select District</option>
              {receiverDistricts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </div>
        </div>

        <input
          type="submit"
          className="btn btn-primary text-black mt-4"
          value="Send Parcel"
        />
      </form>
    </div>
  );
};

export default SendParcel;
