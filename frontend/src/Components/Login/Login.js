import React, { useEffect, useState } from "react";
import "./login.css";
import axios from "axios";
import Swal from "sweetalert2";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loader, setloader] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setloader(false);
    }, 1000);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation
    if (!email || !password) {
      setError("All fields are required.");
      return;
    }
    const emailRegex = /^[^@]+@[^@]+\.[^@]+$/;
    if (!emailRegex.test(email)) {
      setError("Invalid email format.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:6664/login", {
        email,
        password,
      });
      Swal.fire({
        title: "Welcome Back!",
        text: "Login successful! Redirecting to your account...",
        icon: "success",
        showCancelButton: true,
        confirmButtonColor: "#10b981",
        cancelButtonColor: "#6b7280",
        confirmButtonText: "Continue Shopping!",
      }).then((result) => {
        if (result.isConfirmed) {
          console.log("object");
          localStorage.setItem("token", response.data.token);
          localStorage.setItem("user", JSON.stringify(response.data.user));
          window.location.href = "/home";
        }
      });

      setError("");
    } catch (err) {
      console.log(err);
      setError("Invalid email or password. Please try again.");
    }
  };

  // Social login handlers
  const handleGoogleLogin = () => {
    console.log("Google login clicked");
  };

  const handleGithubLogin = () => {
    console.log("GitHub login clicked");
  };

  return (
    <div className="page">
      <div className="container">
        <div className="login-card">
          <div className="left-section">
            <div className="form-container">
              <div className="logo-section">
                <div className="logo">
                  <svg
                    viewBox="0 0 24 24"
                    width="32"
                    height="32"
                    fill="#10b981"
                  >
                    <path d="M19 5h-14l-3 8c0 2.209 1.791 4 4 4h12c2.209 0 4-1.791 4-4l-3-8zm-14 1h14l2.4 6.4c0 1.658-1.342 3-3 3h-12c-1.658 0-3-1.342-3-3l2.4-6.4zm2 2v2h2v-2h-2zm4 0v2h2v-2h-2zm-6 4v2h2v-2h-2zm4 0v2h2v-2h-2zm10 0v2h2v-2h-2zm-14 4v2h14v-2h-14z" />
                  </svg>
                </div>
                <h2>Welcome Back</h2>
                <p className="subtitle">Sign in to your Bazaar account</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="input-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    id="email"
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    id="password"
                  />
                </div>

                <div className="forgot-password">
                  <a href="/forgot-password">Forgot your password?</a>
                </div>

                <button className="loginBtn" type="submit">
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="currentColor"
                    style={{ marginRight: "8px" }}
                  >
                    <path d="M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z" />
                  </svg>
                  Sign In to Bazaar
                </button>

                {error && <p className="error">{error}</p>}
              </form>

              <p className="register-link">
                Don't have an account? <a href="/">Create New Account</a>
              </p>
            </div>
          </div>

          <div className="right-section">
            <div className="social-login">
              <div className="social-header">
                <h3>Quick Sign In</h3>
                <p>Access your account with one click</p>
              </div>

              <div className="social-buttons">
                <button
                  className="social-btn google-btn"
                  onClick={handleGoogleLogin}
                  type="button"
                >
                  <svg
                    className="social-icon"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                  >
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <a
                    href="http://localhost:6664/auth/google"
                    style={{ color: "black", textDecoration: "none" }}
                  >
                    {" "}
                    Continue with Google
                  </a>
                </button>

                <button
                  className="social-btn github-btn"
                  onClick={handleGithubLogin}
                  type="button"
                >
                  <svg
                    className="social-icon"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                  >
                    <path
                      fill="currentColor"
                      d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
                    />
                  </svg>
                  <a
                    href="http://localhost:6664/auth/github"
                    style={{ color: "white", textDecoration: "none" }}
                  >
                    Continue with GitHub
                  </a>
                </button>
              </div>

              <div className="divider">
                <span>OR</span>
              </div>

              <div className="benefits">
                <h4>Your Shopping Benefits</h4>
                <ul>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="#10b981"
                    >
                      <path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" />
                    </svg>
                    Access your order history
                  </li>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="#10b981"
                    >
                      <path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" />
                    </svg>
                    Manage your wishlist
                  </li>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="#10b981"
                    >
                      <path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" />
                    </svg>
                    Fast checkout experience
                  </li>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="#10b981"
                    >
                      <path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" />
                    </svg>
                    Personalized recommendations
                  </li>
                </ul>
              </div>

              <div className="security-badge">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="#10b981">
                  <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.6 14.8,10V10.7C15.4,10.9 16,11.3 16,12V16C16,16.6 15.4,17 15,17V21H9V17C8.6,17 8,16.5 8,16V12C8,11.3 8.6,10.9 9.2,10.7V10C9.2,8.6 10.6,7 12,7M12,9C11.5,9 11,9.5 11,10V10.7C12.2,11.3 13,11.8 13,12V15H11V12C11,11.8 11.2,11.3 12.5,10.7V10C12.5,9.5 12.1,9 12,9Z" />
                </svg>
                <span>Secure & encrypted login</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
