import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { enquiriesApi } from '../services/api';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

const CUSTOMIZATION_OPTIONS = [
  { id: 'colorway', label: 'Custom Colorway Development', description: 'Pantone matching for exclusive collections' },
  { id: 'monogram', label: 'Monogram/Logo Embroidery', description: 'Boutique branding on cushion covers' },
  { id: 'size', label: 'Bespoke Sizes', description: 'Custom dimensions beyond standard 16x16, 18x18, 20x20' },
  { id: 'fabric', label: 'Alternative Fabric Options', description: 'Linen, velvet, or organic cotton blends' },
  { id: 'packaging', label: 'Custom Packaging', description: 'Branded boxes, tags, and care cards' },
  { id: 'design', label: 'Exclusive Design Development', description: 'Co-create unique patterns for your boutique' },
];

function Wholesale() {
  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm();
  const { success, error } = useToast();
  const { isAuthenticated, user } = useAuth();

  const selectedCustomizations = watch('customizations') || [];

  const onSubmit = async (data) => {
    try {
      const enquiryData = {
        ...data,
        customizations: selectedCustomizations,
        userId: isAuthenticated ? (user?._id || user?.id || null) : null
      };

      await enquiriesApi.create(enquiryData);
      success('Your wholesale enquiry has been submitted. Our team will contact you within 24-48 hours.', 'Enquiry Submitted');
      // Reset form
      Object.keys(data).forEach(key => {
        if (key !== 'customizations') setValue(key, '');
      });
      setValue('customizations', []);
    } catch (err) {
      error(err.response?.data?.message || 'Failed to submit enquiry. Please try again.');
    }
  };

  const toggleCustomization = (id) => {
    const current = selectedCustomizations;
    if (current.includes(id)) {
      setValue('customizations', current.filter(c => c !== id));
    } else {
      setValue('customizations', [...current, id]);
    }
  };

  return (
    <div className="wholesale-page">
      <section className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1>Wholesale Partnership</h1>
            <p>Join our network of distinguished UK boutiques showcasing handcrafted Indian textiles</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="wholesale-grid">
            {/* Info Panel */}
            <div className="wholesale-info">
              <h2>Why Partner with Kesar Kreation Threads?</h2>
              <p>
                We understand what boutique retailers need: exclusive designs, reliable supply chains,
                and margins that work. Our wholesale program is built on transparency, quality, and
                long-term partnerships.
              </p>

              <ul className="benefits-list">
                <li>
                  <div className="benefit-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Flexible MOQs</h4>
                    <p>Minimum 10 units per design - mix and match across our collection</p>
                  </div>
                </li>
                <li>
                  <div className="benefit-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Competitive Wholesale Pricing</h4>
                    <p>50-60% off RRP with volume discounts available</p>
                  </div>
                </li>
                <li>
                  <div className="benefit-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Custom Colorways</h4>
                    <p>Pantone-matched exclusive palettes for your boutique</p>
                  </div>
                </li>
                <li>
                  <div className="benefit-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Dedicated Account Manager</h4>
                    <p>Single point of contact for orders, reorders, and support</p>
                  </div>
                </li>
                <li>
                  <div className="benefit-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Marketing Support</h4>
                    <p>Professional product photography, lookbooks, and display materials</p>
                  </div>
                </li>
                <li>
                  <div className="benefit-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Reliable Lead Times</h4>
                    <p>6-8 weeks for production, 7-14 days shipping to UK</p>
                  </div>
                </li>
                <li>
                  <div className="benefit-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Reorder Priority</h4>
                    <p>Bestsellers kept in production for consistent availability</p>
                  </div>
                </li>
                <li>
                  <div className="benefit-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Sustainable & Ethical</h4>
                    <p>Fair wages, natural materials, eco-friendly packaging</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Enquiry Form */}
            <div className="wholesale-form-card">
              <h3>Submit Wholesale Enquiry</h3>
              <p>Fill in your details and our wholesale team will reach out within 24-48 hours.</p>

              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">First Name <span className="required">*</span></label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="John"
                      {...register('firstName', { required: 'First name is required' })}
                      defaultValue={isAuthenticated ? user?.firstName : ''}
                    />
                    {errors.firstName && <p className="form-error">{errors.firstName.message}</p>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name <span className="required">*</span></label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Smith"
                      {...register('lastName', { required: 'Last name is required' })}
                      defaultValue={isAuthenticated ? user?.lastName : ''}
                    />
                    {errors.lastName && <p className="form-error">{errors.lastName.message}</p>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Email Address <span className="required">*</span></label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="john@boutique.co.uk"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email address' }
                      })}
                      defaultValue={isAuthenticated ? user?.email : ''}
                    />
                    {errors.email && <p className="form-error">{errors.email.message}</p>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="+44 20 7123 4567"
                      {...register('phone')}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Boutique/Company Name <span className="required">*</span></label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="The Cotton Corner"
                    {...register('companyName', { required: 'Company name is required' })}
                  />
                  {errors.companyName && <p className="form-error">{errors.companyName.message}</p>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Website / Instagram</label>
                    <input
                      type="url"
                      className="form-input"
                      placeholder="https://instagram.com/yourboutique"
                      {...register('website')}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Location (City, Country) <span className="required">*</span></label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="London, UK"
                      {...register('location', { required: 'Location is required' })}
                    />
                    {errors.location && <p className="form-error">{errors.location.message}</p>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Annual Buying Budget (GBP)</label>
                  <select className="form-select" {...register('budget')}>
                    <option value="">Select range</option>
                    <option value="under-5k">Under £5,000</option>
                    <option value="5k-15k">£5,000 - £15,000</option>
                    <option value="15k-30k">£15,000 - £30,000</option>
                    <option value="30k-50k">£30,000 - £50,000</option>
                    <option value="50k-plus">£50,000+</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Preferred Product Categories</label>
                  <div className="checkbox-group">
                    <label className="checkbox-item">
                      <input type="checkbox" {...register('categories')} value="Floral" /> Floral & Botanical
                    </label>
                    <label className="checkbox-item">
                      <input type="checkbox" {...register('categories')} value="Geometric" /> Geometric & Modern
                    </label>
                    <label className="checkbox-item">
                      <input type="checkbox" {...register('categories')} value="Heritage" /> Heritage & Traditional
                    </label>
                    <label className="checkbox-item">
                      <input type="checkbox" {...register('categories')} value="Animal" /> Animal Motifs
                    </label>
                    <label className="checkbox-item">
                      <input type="checkbox" {...register('categories')} value="Seasonal" /> Seasonal Collections
                    </label>
                    <label className="checkbox-item">
                      <input type="checkbox" {...register('categories')} value="Custom" /> Custom Exclusive Designs
                    </label>
                  </div>
                </div>

                {/* Customization Options */}
                <div className="customization-options">
                  <h4>Customization Interests</h4>
                  <p style={{fontSize: '13px', color: 'var(--gray)', marginBottom: '16px'}}>
                    Select any customization services you'd like to discuss:
                  </p>
                  <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                    {CUSTOMIZATION_OPTIONS.map(option => (
                      <label
                        key={option.id}
                        className="checkbox-item"
                        style={{
                          padding: '12px 16px',
                          background: 'var(--white)',
                          borderRadius: '8px',
                          border: `2px solid ${selectedCustomizations.includes(option.id) ? 'var(--gold)' : 'var(--cream-dark)'}`,
                          cursor: 'pointer',
                          transition: 'all var(--transition)'
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={selectedCustomizations.includes(option.id)}
                          onChange={() => toggleCustomization(option.id)}
                          style={{width: '18px', height: '18px', accentColor: 'var(--gold)'}}
                        />
                        <div>
                          <div style={{fontWeight: '500', color: 'var(--maroon)'}}>{option.label}</div>
                          <div style={{fontSize: '13px', color: 'var(--gray)'}}>{option.description}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Message / Specific Requirements</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Tell us about your boutique, specific designs you're interested in, timeline, or any other requirements..."
                    {...register('message')}
                    rows={4}
                  />
                </div>

                <div className="form-group">
                  <label className="checkbox-item">
                    <input
                      type="checkbox"
                      {...register('terms', { required: 'You must accept the terms' })}
                    />
                    <span>
                      I agree to be contacted by Kesar Kreation Threads regarding wholesale opportunities.
                      <a href="#" style={{color: 'var(--gold)', textDecoration: 'underline'}}>Privacy Policy</a>
                    </span>
                  </label>
                  {errors.terms && <p className="form-error">{errors.terms.message}</p>}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{width: '100%', marginTop: '8px'}}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner" style={{width: '18px', height: '18px', borderWidth: '2px', borderColor: 'var(--cream) transparent var(--cream) transparent'}} />&nbsp;Submitting...
                    </>
                  ) : (
                    'Submit Enquiry'
                  )}
                </button>
              </form>

              {/* Quick Contact */}
              <div style={{marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--cream-dark)'}}>
                <h4 style={{marginBottom: '16px', color: 'var(--maroon)'}}>Prefer Direct Contact?</h4>
                <p style={{color: 'var(--gray)', fontSize: '14px', marginBottom: '16px'}}>
                  Email our wholesale team directly:
                </p>
                <a href="mailto:wholesale@kesarkreationthreads.com" className="btn btn-outline" style={{width: '100%'}}>
                  wholesale@kesarkreationthreads.com
                </a>
                <p style={{color: 'var(--gray)', fontSize: '13px', marginTop: '12px'}}>
                  Or call: +91 98765 43210 (Mon-Fri, 9AM-6PM IST)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Wholesale;