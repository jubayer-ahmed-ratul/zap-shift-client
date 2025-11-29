import React from "react";
import { useForm } from "react-hook-form"; 
import axios from "axios";
import useAuth from "../../../hooks/useAuth";
import SocialLogin from "../SocialLogin/SocialLogin";

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { registerUser } = useAuth();

  const handleRegistration = async (data) => {
    try {
      let imageUrl = null;

      // Upload profile image to ImgBB if selected
      if (data.profileImage?.[0]) {
        const formData = new FormData();
        formData.append("image", data.profileImage[0]);

        const imgbbKey = import.meta.env.VITE_image_host;

        console.log("Using ImgBB API Key:", imgbbKey); // should print your key

        const response = await axios.post(
          `https://api.imgbb.com/1/upload?expiration=600&key=${imgbbKey}`,
          formData
        );

        if (response.data.success) {
          imageUrl = response.data.data.url;
          console.log("Uploaded image URL:", imageUrl);
        }
      }

      // Register user with Firebase
      const userCredential = await registerUser(data.email, data.password);
      console.log("Registered user:", userCredential.user);

      // Update user profile with image URL
      if (imageUrl) {
        await userCredential.user.updateProfile({
          photoURL: imageUrl
        });
        console.log("User profile updated with image");
      }

    } catch (error) {
      console.error("Registration error:", error);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(handleRegistration)}>
        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input
            type="email"
            {...register('email', { 
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address"
              }
            })}
            aria-invalid={errors.email ? "true" : "false"}
            className="input"
            placeholder="Email"
          />
          {errors.email && <p role="alert">{errors.email.message}</p>}

          <label className="label">Password</label>
          <input
            type="password"
            {...register('password', { 
              required: "Password is required",
              pattern: {
                value: /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
                message: "Password must be 8+ chars, include 1 uppercase, 1 number & 1 symbol"
              }
            })}
            aria-invalid={errors.password ? "true" : "false"}
            className="input"
            placeholder="Password"
          />
          {errors.password && <p role="alert">{errors.password.message}</p>}

          {/* Profile Image Upload */}
          <label className="label">Profile Image</label>
          <input
            type="file"
            accept="image/*"
            {...register("profileImage")}
            className="input"
          />

          <div>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <button className="btn btn-neutral mt-4">Register</button>
        </fieldset>
      </form>

      <SocialLogin />
    </div>
  );
};

export default Register;
