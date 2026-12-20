
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      await register(
        formData.name,
        formData.email,
        formData.password
      );

      navigate("/dashboard");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-brand-panel">
        <div className="auth-brand">
          <div className="brand-icon">C</div>
          <h2>CareerTrack</h2>
        </div>

        <div className="auth-brand-content">
          <h1>Your next opportunity starts here.</h1>
          <p>
            Create your account and bring your entire job
            search journey into one organized workspace.
          </p>

          <div className="auth-feature">
            <span>✓</span>
            Organize job and internship applications
          </div>

          <div className="auth-feature">
            <span>✓</span>
            Keep track of interviews and results
          </div>

          <div className="auth-feature">
            <span>✓</span>
            Manage your career journey with ease
          </div>
        </div>

        <p className="auth-footer-text">
          Start building your future today.
        </p>
      </div>

      <div className="auth-form-panel">
        <div className="auth-card">
          <div className="auth-mobile-brand">
            <div className="brand-icon">C</div>
            <h2>CareerTrack</h2>
          </div>

          <p className="auth-eyebrow">GET STARTED</p>
          <h1>Create your account</h1>
          <p className="auth-subtitle">
            Fill in your details to get started with CareerTrack.
          </p>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Minimum 6 characters"
                value={formData.password}
                onChange={handleChange}
                minLength={6}
                required
              />
            </div>

            {message && (
              <div className="auth-error">{message}</div>
            )}

            <button
              type="submit"
              className="auth-submit-button"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <Link to="/login">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
