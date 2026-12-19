
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Get registered users
    const storedUsers = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    // Find matching user
    const normalizedEmail = email.trim().toLowerCase();

    const user = storedUsers.find(
      (item) =>
        item.email === normalizedEmail &&
        item.password === password
    );

    // Invalid credentials
    if (!user) {
      setError("Invalid email or password!");
      return;
    }

    // Save logged-in user
    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(user)
    );

    // Navigate according to role
    if (user.role === "admin") {
      navigate("/admin-dashboard");
    } else if (user.role === "employee") {
      navigate("/Employee-dashboard");
    } else {
      setError("Invalid user role!");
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
                onClick={() =>
                  setShowPassword(!showPassword)
                }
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
                onChange={(e) =>
                  setRememberMe(e.target.checked)
                }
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
          >
            Login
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
