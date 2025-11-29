import React from "react";
import { useForm } from "react-hook-form"; 
import { useLocation, useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";
import SocialLogin from "../SocialLogin/SocialLogin";

const Login = () => {
    const { register, handleSubmit, formState:{errors} } = useForm();
    const { signInUser } = useAuth();   // Firebase login
    const navigate = useNavigate();
    const location = useLocation();

    // Page the user tried to access before being redirected
    const from = location.state?.from?.pathname || "/";

    const handleLogin = (data) => {
        console.log("Login data:", data);

        signInUser(data.email, data.password)
            .then(result => {
                console.log("Logged in:", result.user);
                // Redirect to the originally requested page
                navigate(from, { replace: true });
            })
            .catch(error => {
                console.error("Login error:", error);
                alert("Login failed: " + error.message);
            });
    };

    return (
        <div>
            <form onSubmit={handleSubmit(handleLogin)}>
                <fieldset className="fieldset">

                    <label className="label">Email</label>
                    <input
                        type="email"
                        {...register("email", {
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
                        {...register("password", {
                            required: "Password is required"
                        })}
                        aria-invalid={errors.password ? "true" : "false"}
                        className="input"
                        placeholder="Password"
                    />
                    {errors.password && <p role="alert">{errors.password.message}</p>}

                    <div>
                        <a className="link link-hover">Forgot password?</a>
                    </div>

                    <button className="btn btn-neutral mt-4">Login</button>
                </fieldset>
            </form>

            <SocialLogin />
        </div>
    );
};

export default Login;
