import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, clearErrors } from "../../redux/slices/authSlice";
import { UserLogin } from "../../types";
import { AppDispatch, AppRootState } from "../../redux/store";

/**
 * Login Component
 * Following coding rules: camelCase, double quotes, semicolons, proper typing
 * 
 * This component renders the login form and handles user authentication.
 */

// Define validation rules for our login form
const loginSchema = yup.object({
  // Email field validation
  email: yup.string()
    .required("Email is required")                  // Must not be empty
    .email("Invalid email format"),                 // Must be valid email format
  
  // Password field validation
  password: yup.string()
    .required("Password is required")               // Must not be empty
    .min(6, "Password must be at least 6 characters")  // Must be at least 6 chars
});

const Login: React.FC = () => {
  // Redux hooks with proper typing
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, isAuthenticated } = useSelector((state: AppRootState) => state.auth);
  
  // Hook to navigate to different pages after login
  const navigate = useNavigate();
  
  // Clear errors when component mounts
  useEffect(() => {
    dispatch(clearErrors());
  }, [dispatch]);
  
  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  // Set up react-hook-form with our validation schema
  const { 
    register,            // Function to register inputs with validation
    handleSubmit,        // Function to handle form submission
    formState: { errors } // Contains validation errors
  } = useForm<UserLogin>({
    resolver: yupResolver(loginSchema)  // Connect Yup validation
  });

  // Handle form submission
  const onSubmit = (data: UserLogin): void => {
    // Dispatch login action
    dispatch(loginUser(data));
  };

  // Handle Google Sign-In
  const handleGoogleSignIn = (): void => {
    // Redirect to backend Google OAuth endpoint
    window.location.href = "http://localhost:5000/api/auth/google";
  };

  // Render the login form
  return (
    <div className="auth-container">
      <h2>Login</h2>
      
      {/* Show error message if there is one */}
      {error && <div className="error-message">{error}</div>}
      
      {/* Login form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Email field */}
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            {...register("email")}
            placeholder="Enter your email"
          />
          {errors.email && <p className="error">{errors.email.message}</p>}
        </div>
        
        {/* Password field */}
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            {...register("password")}
            placeholder="Enter your password"
          />
          {errors.password && <p className="error">{errors.password.message}</p>}
        </div>
        
        {/* Submit button */}
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? (
            <>
              <div className="loading-spinner" style={{width: "16px", height: "16px", borderWidth: "2px", margin: "0"}}></div>
              Signing in...
            </>
          ) : (
            "Sign In"
          )}
        </button>
      </form>
      
      {/* Divider */}
      <div className="divider">
        <span>OR</span>
      </div>
      
      {/* Google Sign-In button */}
      <button 
        type="button" 
        onClick={handleGoogleSignIn}
        className="btn btn-google"
        disabled={loading}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" className="google-icon">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        Continue with Google
      </button>
      
      {/* Link to registration page */}
      <p className="auth-redirect">
        Don&apos;t have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
};

export default Login;
