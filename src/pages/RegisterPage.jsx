import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BRAND_INFO } from "../data/products";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    businessName: "",
    contactName: "",
    email: "",
    phone: "",
    businessType: "",
    website: "",
    address: "",
    country: "UK",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
    newsletter: true,
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registerSuccess, setRegisterSuccess] = useState(false);
  const [step, setStep] = useState(1);

  const businessTypes = [
    { value: "boutique", label: "Boutique / Independent Retailer" },
    { value: "interior_designer", label: "Interior Designer / Decorator" },
    { value: "department_store", label: "Department Store / Chain" },
    { value: "online_retailer", label: "Online Retailer" },
    { value: "wholesaler", label: "Wholesaler / Distributor" },
    { value: "other", label: "Other" },
  ];

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.businessName.trim()) {
      newErrors.businessName = "Business name is required";
    }
    if (!formData.contactName.trim()) {
      newErrors.contactName = "Contact name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }
    if (!formData.businessType) {
      newErrors.businessType = "Please select your business type";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.address.trim()) {
      newErrors.address = "Business address is required";
    }
    if (!formData.country) {
      newErrors.country = "Country is required";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = "Password must contain uppercase, lowercase, and number";
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = "You must agree to the terms and conditions";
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

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep2()) return;

    setIsLoading(true);

    try {
      // Map form data to backend expected format
      const userData = {
        name: formData.contactName,
        email: formData.email,
        password: formData.password,
        boutiqueName: formData.businessName,
        phone: formData.phone,
        country: formData.country,
        role: "wholesale"
      };

      const result = await register(userData);
      if (result.success) {
        setRegisterSuccess(true);
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        setErrors({ form: result.error || "Registration failed. Please try again." });
      }
    } catch (error) {
      setErrors({ form: "Registration failed. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  if (registerSuccess) {
    return (
      <div className="login-page">
        <section className="login-section">
          <div className="container">
            <div className="login-wrapper">
              <div className="login-brand success-state">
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

                <div className="success-content" role="status">
                  <div className="success-icon-large" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <h1 className="success-title">Application Submitted!</h1>
                  <p className="success-message">
                    Thank you for applying for a wholesale trade account with Kesar Kreation
                    Threads. Our team will review your application within 1-2 business days.
                  </p>
                  <p className="success-note">
                    You'll receive an email at <strong>{formData.email}</strong> once your
                    account is approved with login credentials.
                  </p>
                  <Link to="/" className="btn btn-primary" style={{ marginTop: "var(--space-xl)" }}>
                    Back to Home
                  </Link>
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
          </div>
        </section>
      </div>
    );
  }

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

              <div className="register-progress">
                <div
                  className={`progress-step ${step >= 1 ? "active" : ""} ${step > 1 ? "completed" : ""}`}
                >
                  <span className="progress-circle">{step > 1 ? "✓" : "1"}</span>
                  <span className="progress-label">Business Details</span>
                </div>
                <div className="progress-line" />
                <div
                  className={`progress-step ${step >= 2 ? "active" : ""}`}
                >
                  <span className="progress-circle">{step > 2 ? "✓" : "2"}</span>
                  <span className="progress-label">Account Setup</span>
                </div>
              </div>

              <div className="login-header">
                <h1 className="login-title">
                  {step === 1 ? "Apply for Trade Account" : "Create Your Account"}
                </h1>
                <p className="login-subtitle">
                  {step === 1
                    ? "Tell us about your business so we can verify your trade status"
                    : "Set up your login credentials and complete your application"}
                </p>
              </div>

              <form className="login-form" onSubmit={handleSubmit} noValidate>
                {step === 1 && (
                  <>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="businessName" className="form-label">
                          Business Name <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          id="businessName"
                          name="businessName"
                          className={`form-input ${errors.businessName ? "error" : ""}`}
                          value={formData.businessName}
                          onChange={handleChange}
                          placeholder="e.g., The Velvet Sofa Co."
                          autoComplete="organization"
                          required
                          disabled={isLoading}
                          aria-invalid={errors.businessName ? "true" : "false"}
                          aria-describedby={errors.businessName ? "businessName-error" : undefined}
                        />
                        {errors.businessName && (
                          <span id="businessName-error" className="form-error" role="alert">
                            {errors.businessName}
                          </span>
                        )}
                      </div>
                      <div className="form-group">
                        <label htmlFor="contactName" className="form-label">
                          Contact Name <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          id="contactName"
                          name="contactName"
                          className={`form-input ${errors.contactName ? "error" : ""}`}
                          value={formData.contactName}
                          onChange={handleChange}
                          placeholder="e.g., Sarah Mitchell"
                          autoComplete="name"
                          required
                          disabled={isLoading}
                          aria-invalid={errors.contactName ? "true" : "false"}
                          aria-describedby={errors.contactName ? "contactName-error" : undefined}
                        />
                        {errors.contactName && (
                          <span id="contactName-error" className="form-error" role="alert">
                            {errors.contactName}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="email" className="form-label">
                          Email Address <span className="required">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className={`form-input ${errors.email ? "error" : ""}`}
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@business.com"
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
                        <label htmlFor="phone" className="form-label">
                          Phone Number <span className="required">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          className={`form-input ${errors.phone ? "error" : ""}`}
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+44 20 7123 4567"
                          autoComplete="tel"
                          required
                          disabled={isLoading}
                          aria-invalid={errors.phone ? "true" : "false"}
                          aria-describedby={errors.phone ? "phone-error" : undefined}
                        />
                        {errors.phone && (
                          <span id="phone-error" className="form-error" role="alert">
                            {errors.phone}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="businessType" className="form-label">
                        Business Type <span className="required">*</span>
                      </label>
                      <select
                        id="businessType"
                        name="businessType"
                        className={`form-input ${errors.businessType ? "error" : ""}`}
                        value={formData.businessType}
                        onChange={handleChange}
                        required
                        disabled={isLoading}
                        aria-invalid={errors.businessType ? "true" : "false"}
                        aria-describedby={errors.businessType ? "businessType-error" : undefined}
                      >
                        <option value="">Select business type</option>
                        {businessTypes.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                      {errors.businessType && (
                        <span id="businessType-error" className="form-error" role="alert">
                          {errors.businessType}
                        </span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="website" className="form-label">
                        Website / Instagram (Optional)
                      </label>
                      <input
                        type="url"
                        id="website"
                        name="website"
                        className="form-input"
                        value={formData.website}
                        onChange={handleChange}
                        placeholder="https://yourwebsite.com or @instagram"
                        autoComplete="url"
                        disabled={isLoading}
                      />
                    </div>

                    <div className="form-actions">
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={handleBack}
                        disabled={isLoading}
                        style={{ display: "none" }}
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleNext}
                        disabled={isLoading}
                      >
                        Continue <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><polyline points="5 12 12 19 19 12"/></svg>
                      </button>
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div className="form-group">
                      <label htmlFor="address" className="form-label">
                        Business Address <span className="required">*</span>
                      </label>
                      <textarea
                        id="address"
                        name="address"
                        className={`form-input ${errors.address ? "error" : ""}`}
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Full business address including postcode"
                        rows={3}
                        required
                        disabled={isLoading}
                        aria-invalid={errors.address ? "true" : "false"}
                        aria-describedby={errors.address ? "address-error" : undefined}
                      />
                      {errors.address && (
                        <span id="address-error" className="form-error" role="alert">
                          {errors.address}
                        </span>
                      )}
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="country" className="form-label">
                          Country <span className="required">*</span>
                        </label>
                        <select
                          id="country"
                          name="country"
                          className={`form-input ${errors.country ? "error" : ""}`}
                          value={formData.country}
                          onChange={handleChange}
                          required
                          disabled={isLoading}
                          aria-invalid={errors.country ? "true" : "false"}
                          aria-describedby={errors.country ? "country-error" : undefined}
                        >
                          <option value="UK">United Kingdom</option>
                          <option value="US">United States</option>
                          <option value="EU">European Union</option>
                          <option value="OTHER">Other</option>
                        </select>
                        {errors.country && (
                          <span id="country-error" className="form-error" role="alert">
                            {errors.country}
                          </span>
                        )}
                      </div>
                      <div className="form-group">
                        <label htmlFor="password" className="form-label">
                          Password <span className="required">*</span>
                        </label>
                        <div className="password-wrapper">
                          <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            name="password"
                            className={`form-input ${errors.password ? "error" : ""}`}
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Min 8 chars, upper, lower, number"
                            autoComplete="new-password"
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
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                                <line x1="1" y1="1" x2="23" y2="23" />
                              </svg>
                            ) : (
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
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
                    </div>

                    <div className="form-group">
                      <label htmlFor="confirmPassword" className="form-label">
                        Confirm Password <span className="required">*</span>
                      </label>
                      <div className="password-wrapper">
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          id="confirmPassword"
                          name="confirmPassword"
                          className={`form-input ${errors.confirmPassword ? "error" : ""}`}
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          placeholder="Re-enter password"
                          autoComplete="new-password"
                          required
                          disabled={isLoading}
                          aria-invalid={errors.confirmPassword ? "true" : "false"}
                          aria-describedby={errors.confirmPassword ? "confirmPassword-error" : undefined}
                        />
                        <button
                          type="button"
                          className="password-toggle"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                          aria-pressed={showConfirmPassword}
                        >
                          {showConfirmPassword ? (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                              <line x1="1" y1="1" x2="23" y2="23" />
                            </svg>
                          ) : (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                              <circle cx="12" cy="12" r="3" />
                            </svg>
                          )}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <span id="confirmPassword-error" className="form-error" role="alert">
                          {errors.confirmPassword}
                        </span>
                      )}
                    </div>

                    <div className="form-group form-checkbox-group">
                      <label className="checkbox-wrapper">
                        <input
                          type="checkbox"
                          name="agreeTerms"
                          checked={formData.agreeTerms}
                          onChange={handleChange}
                          required
                          disabled={isLoading}
                        />
                        <span className="checkbox-custom" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <span className="checkbox-label">
                          I agree to the <Link to="/terms" className="terms-link">Terms & Conditions</Link> and <Link to="/privacy" className="terms-link">Privacy Policy</Link> <span className="required">*</span>
                        </span>
                      </label>
                      {errors.agreeTerms && (
                        <span className="form-error" role="alert">{errors.agreeTerms}</span>
                      )}
                    </div>

                    <div className="form-group form-checkbox-group">
                      <label className="checkbox-wrapper">
                        <input
                          type="checkbox"
                          name="newsletter"
                          checked={formData.newsletter}
                          onChange={handleChange}
                          disabled={isLoading}
                        />
                        <span className="checkbox-custom" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <span className="checkbox-label">
                          Subscribe to trade newsletter for new collections & offers
                        </span>
                      </label>
                    </div>

                    {errors.form && (
                      <div className="form-error form-error-global" role="alert">
                        {errors.form}
                      </div>
                    )}

                    <div className="form-actions">
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={handleBack}
                        disabled={isLoading}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><polyline points="19 12 12 5 5 12"/></svg> Back
                      </button>
                      <button
                        type="submit"
                        className="btn btn-primary btn-submit"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <span className="spinner" aria-hidden="true"></span>
                            Submitting Application...
                          </>
                        ) : (
                          "Submit Application"
                        )}
                      </button>
                    </div>
                  </>
                )}
              </form>

              <div className="login-footer">
                <p>
                  Already have a trade account?{" "}
                  <Link to="/login" className="register-link">
                    Sign in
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