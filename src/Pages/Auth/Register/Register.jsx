import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import useAuth from "../../../hooks/useAuth";
import SocialLogin from "../SocialLogin/SocialLogin";
import { updateProfile } from "firebase/auth";

const Register = () => {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { registerUser } = useAuth();

  const handleRegistration = async (data) => {
    setLoading(true);

    try {
      let imageUrl = null;

      // 1️⃣ Upload profile image to ImgBB if selected
      if (data.profileImage?.[0]) {
        const formData = new FormData();
        formData.append("image", data.profileImage[0]);

        const imgbbKey = import.meta.env.VITE_image_host;

        const response = await axios.post(
          `https://api.imgbb.com/1/upload?key=${imgbbKey}`,
          formData
        );

        if (response.data.success) {
          imageUrl = response.data.data.url;
        }
      }

      // 2️⃣ Register user with Firebase
      const userCredential = await registerUser(data.email, data.password);
      const user = userCredential.user;

      // 3️⃣ Update Firebase profile using modular v9 method
      await updateProfile(user, {
        displayName: data.name,
        photoURL: imageUrl || null,
      });

      // 4️⃣ Save user to backend database
      const newUser = {
        name: data.name,
        email: data.email,
        photoURL: imageUrl || null,
      };

      await axios.post(`${import.meta.env.VITE_API_URL}/users`, newUser);

      alert("Registration successful!");
    } catch (error) {
      console.error("Registration error:", error);
      alert(error.message);
    }

    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto p-6 shadow-lg rounded-lg bg-base-200">
      <h2 className="text-2xl font-semibold mb-4 text-center">Register</h2>

      <form onSubmit={handleSubmit(handleRegistration)}>
        <fieldset className="fieldset space-y-4">

          {/* Name */}
          <div>
            <label className="label">Full Name</label>
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
              className="input input-bordered w-full"
              placeholder="Your Name"
            />
            {errors.name && <p className="text-red-500">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="label">Email</label>
            <input
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email"
                }
              })}
              className="input input-bordered w-full"
              placeholder="Email"
            />
            {errors.email && <p className="text-red-500">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="label">Password</label>
            <input
              type="password"
              {...register("password", {
                required: "Password is required",
                pattern: {
                  value: /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
                  message:
                    "Password must be 8+ chars, include 1 uppercase, 1 number & 1 symbol",
                },
              })}
              className="input input-bordered w-full"
              placeholder="Password"
            />
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
          </div>

          {/* Profile Image */}
          <div>
            <label className="label">Profile Image</label>
            <input
              type="file"
              accept="image/*"
              {...register("profileImage")}
              className="file-input file-input-bordered w-full"
            />
          </div>

          <button
            className="btn btn-neutral w-full"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </fieldset>
      </form>

      <div className="mt-4">
        <SocialLogin />
      </div>
    </div>
  );
};

export default Register;
