import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BRAND_INFO } from "../data/products";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setLoginSuccess(false);

    try {
      const result = await login(formData.email, formData.password);
      if (result.success) {
        setLoginSuccess(true);
        setTimeout(() => {
          // Redirect to home or previous page after successful login
          navigate("/");
        }, 1500);
      } else {
        setErrors({ form: result.error || "Login failed. Please check your credentials and try again." });
      }
    } catch (error) {
      setErrors({ form: "Login failed. Please check your credentials and try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <section className="login-section">
        <div className="container">
          <div className="login-wrapper">
            <div className="login-brand">
              <Link to="/" className="brand" aria-label="Kesar Kreation Threads Home">
                <img
                  className="brand-logo"
                  src="/assets/logo.svg"
                  alt="Kesar Kreation Threads logo"
                />
                <div className="brand-text">
                  <span className="brand-name">{BRAND_INFO.name}</span>
                  <span className="brand-sub">{BRAND_INFO.tagline}</span>
                </div>
              </Link>

              <div className="login-header">
                <h1 className="login-title">Welcome Back</h1>
                <p className="login-subtitle">
                  Sign in to access your wholesale account, view order history, and manage
                  your trade preferences.
                </p>
              </div>

              {loginSuccess && (
                <div className="success-banner" role="status">
                  <svg
                    className="success-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  <span>Welcome back! Redirecting you to your dashboard...</span>
                </div>
              )}

              {!loginSuccess && (
                <form className="login-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className={`form-input ${errors.email ? "error" : ""}`}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@boutique.com"
                      autoComplete="email"
                      required
                      disabled={isLoading}
                      aria-invalid={errors.email ? "true" : "false"}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {errors.email && (
                      <span id="email-error" className="form-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <div className="form-label-row">
                      <label htmlFor="password" className="form-label">
                        Password
                      </label>
                      <Link to="/forgot-password" className="forgot-link">
                        Forgot password?
                      </Link>
                    </div>
                    <div className="password-wrapper">
                      <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        name="password"
                        className={`form-input ${errors.password ? "error" : ""}`}
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        autoComplete="current-password"
                        required
                        disabled={isLoading}
                        aria-invalid={errors.password ? "true" : "false"}
                        aria-describedby={errors.password ? "password-error" : undefined}
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        aria-pressed={showPassword}
                      >
                        {showPassword ? (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden="true"
                          >
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                            <line x1="1" y1="1" x2="23" y2="23" />
                          </svg>
                        ) : (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden="true"
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        )}
                      </button>
                    </div>
                    {errors.password && (
                      <span id="password-error" className="form-error" role="alert">
                        {errors.password}
                      </span>
                    )}
                  </div>

                  {errors.form && (
                    <div className="form-error form-error-global" role="alert">
                      {errors.form}
                    </div>
                  )}

                  <div className="form-group form-checkbox-group">
                    <label className="checkbox-wrapper">
                      <input
                        type="checkbox"
                        name="rememberMe"
                        checked={formData.rememberMe}
                        onChange={handleChange}
                        disabled={isLoading}
                      />
                      <span className="checkbox-custom" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          aria-hidden="true"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      <span className="checkbox-label">Remember me</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-submit"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner" aria-hidden="true"></span>
                        Signing in...
                      </>
                    ) : (
                      "Sign In"
                    )}
                  </button>
                </form>
              )}

              <div className="login-footer">
                <p>
                  Don't have a trade account?{" "}
                  <Link to="/register" className="register-link">
                    Apply for wholesale access
                  </Link>
                </p>
                <p className="guest-link">
                  <Link to="/products" className="btn btn-outline btn-sm">
                    Continue as Guest
                  </Link>
                </p>
              </div>
            </div>

            <div className="login-visual" aria-hidden="true">
              <div className="visual-content">
                <div className="visual-badge">B2B Wholesale Portal</div>
                <h2 className="visual-title">Trade-Only Access</h2>
                <p className="visual-desc">
                  Kesar Kreation Threads is a wholesale supplier for boutiques, interior
                  designers, and trade professionals. Our handcrafted cotton canvas cushion
                  covers are made to order with MOQs starting at 10 pieces per design.
                </p>
                <ul className="visual-benefits">
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Exclusive trade pricing
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Sample orders welcome
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    UK delivery & international shipping
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Custom colours & sizes on request
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}