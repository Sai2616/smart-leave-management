
import { Link } from "react-router-dom";
import { useState } from "react";
import "./Register.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Step 1: Check password match
    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    // Step 2: Get existing users
    const existingUsers = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    // Step 3: Normalise email
    const normalizedEmail = email.trim().toLowerCase();

    // Step 4: Check duplicate email
    const userExists = existingUsers.some(
      (user) => user.email === normalizedEmail
    );

    if (userExists) {
      setError("This email is already registered!");
      return;
    }

    // Step 5: Create employee account
    const newUser = {
      name: name.trim(),
      email: normalizedEmail,
      password: password,
      role: "employee"
    };

    // Step 6: Save user
    const updatedUsers = [
      ...existingUsers,
      newUser
    ];

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    // Step 7: Success message
    setSuccess("Registration successful! Please login.");

    // Clear form
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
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
                onClick={() =>
                  setShowPassword(!showPassword)
                }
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
              type={showPassword ? "text" : "password"}
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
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
          >
            Create Account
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
