import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import toast from "react-hot-toast";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  // TODO: Implement login form submission
  const onSubmit = async (data) => {
    // setIsLoading(true);
    // try {
    //   const result = await login(data.email, data.password);
    //   if (result.success) {
    //     toast.success('Welcome back!');
    //     navigate('/dashboard');
    //   } else {
    //     toast.error(result.error);
    //   }
    // } catch (error) {
    //   toast.error('Login failed. Please try again.');
    // } finally {
    //   setIsLoading(false);
    // }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Welcome Back</h1>
        <p>Sign in to your habit tracker</p>

        {/* TODO: Implement login form */}
        <form onSubmit={handleSubmit(onSubmit)} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              })}
            />
            {errors.email && (
              <span className="error">{errors.email.message}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />
            {errors.password && (
              <span className="error">{errors.password.message}</span>
            )}
          </div>

          <button type="submit" className="submit-button" disabled={isLoading}>
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="auth-links">
          <p>
            Don't have an account? <Link to="/register">Sign up here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;

// IMPLEMENTATION TASKS:
// 1. Implement the onSubmit function
// 2. Add CSS styling for the login form
// 3. Add "Remember Me" checkbox functionality
// 4. Implement "Forgot Password" functionality
// 5. Add social login options (Google, GitHub, etc.)
// 6. Add form validation and error handling
// 7. Implement loading states and animations
// 8. Add accessibility features (ARIA labels, focus management)
// 9. Add password visibility toggle
// 10. Implement form auto-fill detection
