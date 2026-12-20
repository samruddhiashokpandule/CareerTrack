
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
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
      await login(formData.email, formData.password);
      navigate("/dashboard");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed."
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
          <h1>Take control of your career journey.</h1>
          <p>
            Organize your job applications, track interviews,
            and stay focused on your next opportunity.
          </p>

          <div className="auth-feature">
            <span>✓</span>
            Track all your applications in one place
          </div>

          <div className="auth-feature">
            <span>✓</span>
            Monitor your application progress
          </div>

          <div className="auth-feature">
            <span>✓</span>
            Stay organized and career-ready
          </div>
        </div>

        <p className="auth-footer-text">
          Your career journey, organized.
        </p>
      </div>

      <div className="auth-form-panel">
        <div className="auth-card">
          <div className="auth-mobile-brand">
            <div className="brand-icon">C</div>
            <h2>CareerTrack</h2>
          </div>

          <p className="auth-eyebrow">WELCOME BACK</p>
          <h1>Login to your account</h1>
          <p className="auth-subtitle">
            Enter your details to access your dashboard.
          </p>

          <form onSubmit={handleSubmit} className="auth-form">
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
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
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
              {loading ? "Logging In..." : "Login to CareerTrack"}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account?{" "}
            <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
