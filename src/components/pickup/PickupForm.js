// src/components/pickup/PickupForm.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

// --- 1. STYLES OBJECT ---
const styles = {
  formContainer: {
    maxWidth: '500px',
    margin: '20px auto',
  },
  form: {
    padding: '30px',
    background: '#fff',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
  },
  title: {
    textAlign: 'center',
    margin: '0 0 25px 0',
  },
  formGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontWeight: '600',
  },
  input: {
    width: '100%',
    padding: '10px',
    fontSize: '1rem',
    border: '1px solid #ccc',
    borderRadius: '4px',
    boxSizing: 'border-box',
  },
  textarea: {
    width: '100%',
    padding: '10px',
    fontSize: '1rem',
    border: '1px solid #ccc',
    borderRadius: '4px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    minHeight: '80px',
  },
  submitButton: {
    width: '100%',
    padding: '12px',
    fontSize: '1.1rem',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  errorMessage: {
    color: '#e74c3c',
    textAlign: 'center',
    marginBottom: '15px',
  },
  successMessage: {
    color: '#27ae60',
    textAlign: 'center',
    padding: '10px',
    backgroundColor: '#eaf8f1',
    borderRadius: '4px',
    marginBottom: '15px',
  }
};
// -------------------------

const PickupForm = () => {
  // 2. Add new fields to state
  const [formData, setFormData] = useState({
    wasteType: '',
    quantity: '',
    location: '',
    scheduledDate: '',
    scheduledTime: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // 3. Destructure new fields
  const { wasteType, quantity, location, scheduledDate, scheduledTime } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      await api.post('/pickups/request', formData);
      setSuccess('Pickup requested successfully! Redirecting to your requests...');
      setIsLoading(false);
      
      // 4. Clear all fields from form
      setFormData({
        wasteType: '',
        quantity: '',
        location: '',
        scheduledDate: '',
        scheduledTime: '',
      });
      
      setTimeout(() => {
        navigate('/my-requests');
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit request.');
      setIsLoading(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div style={styles.formContainer}>
      <form style={styles.form} onSubmit={onSubmit}>
        <h2 style={styles.title}>Request a Waste Pickup</h2>
        {error && <p style={styles.errorMessage}>{error}</p>}
        {success && <p style={styles.successMessage}>{success}</p>}
        
        {/* --- 5. ADD NEW FORM GROUPS --- */}
        <div style={styles.formGroup}>
          <label htmlFor="wasteType" style={styles.label}>Waste Type</label>
          <input
            style={styles.input}
            type="text"
            id="wasteType"
            name="wasteType"
            value={wasteType}
            onChange={onChange}
            placeholder="e.g., Organic, Recyclable"
            required
          />
        </div>
        
        <div style={styles.formGroup}>
          <label htmlFor="quantity" style={styles.label}>Quantity (in KG)</label>
          <input
            style={styles.input}
            type="number"
            id="quantity"
            name="quantity"
            value={quantity}
            onChange={onChange}
            min="1"
            placeholder="e.g., 5"
            required
          />
        </div>
        
        <div style={styles.formGroup}>
          <label htmlFor="location" style={styles.label}>Pickup Location</label>
          <textarea
            style={styles.textarea}
            id="location"
            name="location"
            value={location}
            onChange={onChange}
            placeholder="e.g., Your full address"
            rows="3"
            required
          />
        </div>
        {/* ----------------------------- */}
        
        <div style={styles.formGroup}>
          <label htmlFor="scheduledDate" style={styles.label}>Preferred Date</label>
          <input
            style={styles.input}
            type="date"
            id="scheduledDate"
            name="scheduledDate"
            value={scheduledDate}
            onChange={onChange}
            min={today}
            required
          />
        </div>
        
        <div style={styles.formGroup}>
          <label htmlFor="scheduledTime" style={styles.label}>Preferred Time Slot</label>
          <select
            style={styles.input}
            id="scheduledTime"
            name="scheduledTime"
            value={scheduledTime}
            onChange={onChange}
            required
          >
            <option value="">Select a time slot</option>
            <option value="9:00 AM - 12:00 PM">9:00 AM - 12:00 PM</option>
            <option value="12:00 PM - 3:00 PM">12:00 PM - 3:00 PM</option>
            <option value="3:00 PM - 6:00 PM">3:00 PM - 6:00 PM</option>
          </select>
        </div>
        
        <button type="submit" style={styles.submitButton} disabled={isLoading}>
          {isLoading ? 'Submitting...' : 'Submit Request'}
        </button>
      </form>
    </div>
  );
};

export default PickupForm;