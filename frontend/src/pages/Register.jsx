import { Link } from 'react-router-dom';

function Register() {
  return (
    <div className="register-page">
      <div className="container" style={{ maxWidth: '500px', margin: '0 auto', padding: '80px 20px' }}>
        <div className="text-center" style={{ marginBottom: '48px' }}>
          <h1 style={{ color: 'var(--maroon)', fontSize: '32px', marginBottom: '12px' }}>Create Account</h1>
          <p style={{ color: 'var(--gray)' }}>Join Kesar Kreation Threads to manage your wholesale orders</p>
        </div>
        <div className="form-card" style={{ background: 'var(--white)', padding: '40px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          <p style={{ color: 'var(--gray)', textAlign: 'center', marginBottom: '24px' }}>
            Registration is coming soon. Please contact us to create an account.
          </p>
          <Link to="/login" className="btn btn-primary btn-block" style={{ display: 'block', textAlign: 'center', padding: '14px' }}>
            Go to Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
