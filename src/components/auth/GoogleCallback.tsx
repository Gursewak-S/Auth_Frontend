import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { googleLogin } from "../../redux/slices/authSlice";
import { AppDispatch } from "../../redux/store";

/**
 * Google OAuth Callback Component
 * Following coding rules: camelCase, double quotes, semicolons, proper typing
 * 
 * This component handles the callback from Google OAuth after successful authentication.
 * It extracts the JWT token from the URL and logs the user in.
 */
const GoogleCallback: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const token = searchParams.get("token");
    const error = searchParams.get("error");

    if (error) {
      // Handle OAuth error
      console.error("Google OAuth error:", error);
      navigate("/login?error=google_auth_failed");
      return;
    }

    if (token) {
      // Dispatch googleLogin action to handle token and fetch user data
      dispatch(googleLogin(token))
        .unwrap()
        .then(() => {
          // Success - redirect to dashboard
          navigate("/dashboard");
        })
        .catch((error: unknown) => {
          // Error - redirect to login
          console.error("Google login failed:", error);
          navigate("/login?error=google_auth_failed");
        });
    } else {
      // No token received, redirect to login
      navigate("/login?error=no_token");
    }
  }, [searchParams, navigate, dispatch]);

  return (
    <div className="loading">
      <div className="loading-spinner"></div>
      <h3>Completing Google Sign-In...</h3>
      <p>Please wait while we verify your account and redirect you to your dashboard.</p>
    </div>
  );
};

export default GoogleCallback;
