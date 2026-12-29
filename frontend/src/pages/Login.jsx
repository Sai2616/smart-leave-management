
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../services/authService";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // Step 1: Prepare login data
    const userData = {
      email: email.trim().toLowerCase(),
      password: password
    };

    try {
      // Step 2: Start loading
      setLoading(true);

      // Step 3: Send login request to backend
      const response = await loginUser(userData);

      // Step 4: Extract user and token
      const { token, user } = response;

      // Step 5: Check whether token and user exist
      if (!token || !user) {
        throw new Error("Invalid server response. Please try again.");
      }

      // Step 6: Store login details
      localStorage.setItem("token", token);
      localStorage.setItem("loggedInUser", JSON.stringify(user));

      // Step 7: Navigate according to user role
      if (user.role === "admin") {
        navigate("/admin-dashboard");
      } else if (user.role === "employee") {
        navigate("/employee-dashboard");
      } else {
        localStorage.removeItem("token");
        localStorage.removeItem("loggedInUser");
        setError("Invalid user role!");
      }

    } catch (error) {
      // Step 8: Display login error
      setError(
        error.response?.data?.message ||
        error.message ||
        "Login failed. Please try again."
      );

    } finally {
      // Step 9: Stop loading
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-header">
          <h1>Welcome Back!</h1>
          <p>
            Login to your Smart Leave Management account
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="login-input-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-input-group">
            <label htmlFor="password">Password</label>

            <div className="password-wrapper">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="login-options">
            <label className="remember-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>

            <a
              href="#"
              onClick={(e) => e.preventDefault()}
            >
              Forgot password?
            </a>
          </div>

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <div className="register-link">
          Don't have an account?
          <Link to="/register">Register here</Link>
        </div>

      </div>
    </div>
  );
}

export default Login;
