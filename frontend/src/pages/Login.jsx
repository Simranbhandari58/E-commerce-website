import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

function Login() {
  const { login, register: registerUser, isAuthenticated } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  // Get redirect path from state or default to home
  const from = location.state?.from?.pathname || '/';

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
    defaultValues: {
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      confirmPassword: ''
    }
  });

  const onSubmit = async (data) => {
    try {
      if (isLogin) {
        await login(data.email, data.password);
        success('Welcome back!', 'Login Successful');
      } else {
        if (data.password !== data.confirmPassword) {
          error('Passwords do not match');
          return;
        }
        const userData = {
          email: data.email,
          password: data.password,
          firstName: data.firstName,
          lastName: data.lastName
        };
        await registerUser(userData);
        success('Account created successfully!', 'Welcome to Kesar Kreation Threads');
      }
      navigate(from, { replace: true });
    } catch (err) {
      error(err.response?.data?.message || (isLogin ? 'Invalid email or password' : 'Registration failed. Please try again.'));
    }
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    reset({
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      confirmPassword: ''
    });
  };

  // If already authenticated, redirect
  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Brand Header */}
        <div className="auth-header" style={{textAlign: 'center', marginBottom: '32px'}}>
          <Link to="/" className="brand-link" style={{textDecoration: 'none'}}>
            <span className="brand-icon">✦</span>
            <span className="brand-name">Kesar Kreation Threads</span>
          </Link>
          <p className="auth-tagline" style={{marginTop: '8px', color: 'var(--gray)', fontSize: '14px'}}>
            Handcrafted Embroidered Cushion Covers for UK Wholesale Boutiques
          </p>
        </div>

        {/* Form Card */}
        <div className="auth-card" style={{background: 'var(--cream)', borderRadius: '16px', padding: '40px', boxShadow: 'var(--shadow-lg)'}}>
          {/* Tab Navigation */}
          <div className="auth-tabs" style={{display: 'flex', marginBottom: '24px', borderBottom: '2px solid var(--cream-dark)'}}>
            <button
              type="button"
              className={`auth-tab ${isLogin ? 'active' : ''}`}
              onClick={switchMode}
              style={{
                flex: 1,
                padding: '12px 16px',
                border: 'none',
                background: 'transparent',
                fontFamily: 'var(--font-heading)',
                fontSize: '16px',
                fontWeight: '600',
                color: isLogin ? 'var(--maroon)' : 'var(--gray)',
                borderBottom: isLogin ? '2px solid var(--maroon)' : '2px solid transparent',
                marginBottom: '-2px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              className={`auth-tab ${!isLogin ? 'active' : ''}`}
              onClick={switchMode}
              style={{
                flex: 1,
                padding: '12px 16px',
                border: 'none',
                background: 'transparent',
                fontFamily: 'var(--font-heading)',
                fontSize: '16px',
                fontWeight: '600',
                color: !isLogin ? 'var(--maroon)' : 'var(--gray)',
                borderBottom: !isLogin ? '2px solid var(--maroon)' : '2px solid transparent',
                marginBottom: '-2px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Register
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Email */}
            <div className="form-group" style={{marginBottom: '20px'}}>
              <label htmlFor="email" className="form-label" style={{display: 'block', marginBottom: '8px', fontWeight: '500', color: 'var(--dark)'}}>
                Email Address <span className="required" style={{color: 'var(--maroon)'}}>*</span>
              </label>
              <input
                type="email"
                id="email"
                className="form-input"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  border: '2px solid var(--cream-dark)',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontFamily: 'var(--font-body)',
                  background: 'white',
                  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                  boxSizing: 'border-box'
                }}
                placeholder="you@boutique.co.uk"
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email address' }
                })}
              />
              {errors.email && <p className="form-error" style={{color: 'var(--error)', fontSize: '13px', marginTop: '6px'}}>{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div className="form-group" style={{marginBottom: '20px'}}>
              <label htmlFor="password" className="form-label" style={{display: 'block', marginBottom: '8px', fontWeight: '500', color: 'var(--dark)'}}>
                Password <span className="required" style={{color: 'var(--maroon)'}}>*</span>
              </label>
              <div style={{position: 'relative'}}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  className="form-input"
                  style={{
                    width: '100%',
                    padding: '14px 48px 14px 16px',
                    border: '2px solid var(--cream-dark)',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontFamily: 'var(--font-body)',
                    background: 'white',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                    boxSizing: 'border-box'
                  }}
                  placeholder="••••••••"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 6, message: 'Password must be at least 6 characters' }
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--gray)',
                    fontSize: '18px',
                    padding: '4px'
                  }}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? '🔒' : '🔓'}
                </button>
              </div>
              {errors.password && <p className="form-error" style={{color: 'var(--error)', fontSize: '13px', marginTop: '6px'}}>{errors.password.message}</p>}
            </div>

            {/* Register only fields */}
            {!isLogin && (
              <>
                <div className="form-row" style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px'}}>
                  <div className="form-group">
                    <label htmlFor="firstName" className="form-label" style={{display: 'block', marginBottom: '8px', fontWeight: '500', color: 'var(--dark)'}}>
                      First Name <span className="required" style={{color: 'var(--maroon)'}}>*</span>
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      className="form-input"
                      style={{
                        width: '100%',
                        padding: '14px 16px',
                        border: '2px solid var(--cream-dark)',
                        borderRadius: '8px',
                        fontSize: '16px',
                        fontFamily: 'var(--font-body)',
                        background: 'white',
                        boxSizing: 'border-box'
                      }}
                      placeholder="John"
                      {...register('firstName', { required: 'First name is required' })}
                    />
                    {errors.firstName && <p className="form-error" style={{color: 'var(--error)', fontSize: '13px', marginTop: '6px'}}>{errors.firstName.message}</p>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName" className="form-label" style={{display: 'block', marginBottom: '8px', fontWeight: '500', color: 'var(--dark)'}}>
                      Last Name <span className="required" style={{color: 'var(--maroon)'}}>*</span>
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      className="form-input"
                      style={{
                        width: '100%',
                        padding: '14px 16px',
                        border: '2px solid var(--cream-dark)',
                        borderRadius: '8px',
                        fontSize: '16px',
                        fontFamily: 'var(--font-body)',
                        background: 'white',
                        boxSizing: 'border-box'
                      }}
                      placeholder="Smith"
                      {...register('lastName', { required: 'Last name is required' })}
                    />
                    {errors.lastName && <p className="form-error" style={{color: 'var(--error)', fontSize: '13px', marginTop: '6px'}}>{errors.lastName.message}</p>}
                  </div>
                </div>

                <div className="form-group" style={{marginBottom: '20px'}}>
                  <label htmlFor="confirmPassword" className="form-label" style={{display: 'block', marginBottom: '8px', fontWeight: '500', color: 'var(--dark)'}}>
                    Confirm Password <span className="required" style={{color: 'var(--maroon)'}}>*</span>
                  </label>
                  <div style={{position: 'relative'}}>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="confirmPassword"
                      className="form-input"
                      style={{
                        width: '100%',
                        padding: '14px 48px 14px 16px',
                        border: '2px solid var(--cream-dark)',
                        borderRadius: '8px',
                        fontSize: '16px',
                        fontFamily: 'var(--font-body)',
                        background: 'white',
                        boxSizing: 'border-box'
                      }}
                      placeholder="••••••••"
                      {...register('confirmPassword', { required: 'Please confirm your password' })}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: 'absolute',
                        right: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'var(--gray)',
                        fontSize: '18px',
                        padding: '4px'
                      }}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? '🔒' : '🔓'}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="form-error" style={{color: 'var(--error)', fontSize: '13px', marginTop: '6px'}}>{errors.confirmPassword.message}</p>}
                </div>
              </>
            )}

            {/* Forgot Password (Login only) */}
            {isLogin && (
              <div style={{textAlign: 'right', marginBottom: '24px'}}>
                <a href="#" style={{color: 'var(--gold)', fontSize: '14px', textDecoration: 'none', fontWeight: '500'}}>
                  Forgot password?
                </a>
              </div>
            )}

            {/* Terms (Register only) */}
            {!isLogin && (
              <div className="form-group" style={{marginBottom: '24px'}}>
                <label style={{display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer', fontSize: '14px', color: 'var(--gray)', lineHeight: '1.5'}}>
                  <input
                    type="checkbox"
                    {...register('terms', { required: 'You must accept the terms' })}
                    style={{marginTop: '2px', accentColor: 'var(--maroon)'}}
                  />
                  <span>
                    I agree to the
                    <a href="#" style={{color: 'var(--gold)', textDecoration: 'underline'}}>Terms & Conditions</a>
                    and
                    <a href="#" style={{color: 'var(--gold)', textDecoration: 'underline'}}>Privacy Policy</a>
                  </span>
                </label>
                {errors.terms && <p className="form-error" style={{color: 'var(--error)', fontSize: '13px', marginTop: '6px'}}>{errors.terms.message}</p>}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '16px',
                fontSize: '16px',
                fontWeight: '600',
                fontFamily: 'var(--font-body)',
                background: 'var(--maroon)',
                color: 'var(--cream)',
                border: 'none',
                borderRadius: '8px',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                opacity: isSubmitting ? 0.7 : 1,
                transition: 'background 0.2s ease, transform 0.1s ease'
              }}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner" style={{
                    display: 'inline-block',
                    width: '20px',
                    height: '20px',
                    border: '2px solid var(--cream)',
                    borderTopColor: 'transparent',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                    marginRight: '10px',
                    verticalAlign: 'middle'
                  }} />
                  {isLogin ? 'Signing in...' : 'Creating Account...'}
                </>
              ) : (
                isLogin ? 'Sign In' : 'Create Account'
              )}
            </button>
          </form>

          {/* Switch Mode Link */}
          <div style={{textAlign: 'center', marginTop: '24px', color: 'var(--gray)', fontSize: '14px'}}>
            {isLogin ? (
              <>Don't have an account? <button type="button" onClick={switchMode} style={{background: 'none', border: 'none', color: 'var(--gold)', fontWeight: '600', cursor: 'pointer', padding: 0, fontSize: '14px', fontFamily: 'inherit'}}>Sign up</button></>
            ) : (
              <>Already have an account? <button type="button" onClick={switchMode} style={{background: 'none', border: 'none', color: 'var(--gold)', fontWeight: '600', cursor: 'pointer', padding: 0, fontSize: '14px', fontFamily: 'inherit'}}>Sign in</button></>
            )}
          </div>

          {/* Wholesale Info */}
          <div style={{marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--cream-dark)', textAlign: 'center'}}>
            <p style={{color: 'var(--maroon)', fontWeight: '600', marginBottom: '8px', fontSize: '14px'}}>Wholesale Trade Enquiries</p>
            <p style={{color: 'var(--gray)', fontSize: '13px', marginBottom: '16px', lineHeight: '1.6'}}>
              Looking to stock Kesar Kreation Threads in your boutique? Our wholesale team is here to help.
            </p>
            <Link to="/wholesale" className="btn btn-outline" style={{padding: '10px 24px', fontSize: '14px'}}>
              Wholesale Enquiry
            </Link>
          </div>
        </div>

        {/* Footer Note */}
        <p style={{textAlign: 'center', marginTop: '24px', fontSize: '12px', color: 'var(--gray)'}}>
          By continuing, you agree to our <a href="#" style={{color: 'var(--gold)'}}>Terms of Service</a> and <a href="#" style={{color: 'var(--gold)'}}>Privacy Policy</a>.
        </p>
      </div>

      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default Login;