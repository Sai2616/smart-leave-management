
import { Link } from "react-router-dom";
import { useState } from "react";
import { registerUser } from "../services/authService";
import "./Register.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Step 1: Check password match
    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    // Step 2: Prepare user data
    const newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password
    };

    try {
      // Step 3: Start loading
      setLoading(true);

      // Step 4: Send registration data to backend
      const response = await registerUser(newUser);

      // Step 5: Show success message
      setSuccess(
        response.message || "Registration successful! Please login."
      );

      // Step 6: Clear form fields
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setShowPassword(false);

    } catch (error) {
      // Step 7: Display error from backend
      setError(
        error.message || "Registration failed. Please try again."
      );

    } finally {
      // Step 8: Stop loading
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">

        <div className="register-header">
          <h1>Create Account</h1>
          <p>
            Register to access Smart Leave Management System
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="register-input-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="register-input-group">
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

          <div className="register-input-group">
            <label htmlFor="password">Password</label>

            <div className="register-password-wrapper">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />

              <button
                type="button"
                className="register-toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="register-input-group">
            <label htmlFor="confirmPassword">
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={8}
            />
          </div>

          {error && (
            <p className="register-message" role="alert">
              {error}
            </p>
          )}

          {success && (
            <p className="register-message" role="status">
              {success}
            </p>
          )}

          <button
            type="submit"
            className="register-button"
            disabled={loading}
          >
            {loading ? "Registering..." : "Create Account"}
          </button>

        </form>

        <div className="login-link">
          Already have an account?
          <Link to="/">Login here</Link>
        </div>

      </div>
    </div>
  );
}

export default Register;
