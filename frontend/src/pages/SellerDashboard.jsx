import { Link } from 'react-router-dom';

function SellerDashboard() {
  return (
    <div className="seller-dashboard-page">
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ color: 'var(--maroon)', fontSize: '32px', marginBottom: '8px' }}>Seller Dashboard</h1>
          <p style={{ color: 'var(--gray)' }}>Manage your products and orders from this dashboard.</p>
        </div>

        <div className="text-center" style={{ padding: '60px 20px', background: 'var(--white)', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>📦</div>
          <h2 style={{ color: 'var(--maroon)', marginBottom: '12px' }}>Seller Portal Coming Soon</h2>
          <p style={{ color: 'var(--gray)', marginBottom: '24px', maxWidth: '500px', margin: '0 auto 24px' }}>
            The seller portal is under construction. You will be able to manage products,
            process orders, and handle inventory from this dashboard once it's ready.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
            <Link to="/wholesale" className="btn btn-secondary">Wholesale Enquiry</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SellerDashboard;
