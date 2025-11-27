// src/components/dashboards/CollectorDashboard.js
import React, { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// --- 1. STYLES OBJECT ---
const styles = {
  container: {
    maxWidth: '1200px',
    margin: '20px auto',
    padding: '20px',
  },
  header: {
    fontSize: '2rem',
    color: '#2c3e50',
    marginBottom: '10px',
  },
  subHeader: {
    fontSize: '1.5rem',
    color: '#3498db',
    borderBottom: '2px solid #eee',
    paddingBottom: '10px',
    marginTop: '30px',
  },
  loadingText: {
    color: '#7f8c8d',
    marginTop: '15px',
    fontSize: '1.1rem',
  },
  errorMessage: {
    color: '#e74c3c',
    backgroundColor: '#fde7e7',
    border: '1px solid #e74c3c',
    padding: '15px',
    borderRadius: '5px',
    marginTop: '20px',
    fontWeight: '500',
  },
  successMessage: {
    color: '#27ae60',
    backgroundColor: '#eaf8f1',
    border: '1px solid #27ae60',
    padding: '15px',
    borderRadius: '5px',
    marginTop: '20px',
    fontWeight: '500',
  },
  // Table Styles
  requestsTable: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '20px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    backgroundColor: '#fff',
  },
  tableTh: {
    backgroundColor: '#34495e',
    color: '#ffffff',
    fontWeight: '600',
    border: '1px solid #ddd',
    padding: '12px 15px',
    textAlign: 'left',
  },
  tableTd: {
    border: '1px solid #ddd',
    padding: '12px 15px',
    textAlign: 'left',
    verticalAlign: 'top',
    color: '#34495e',
  },
  locationText: {
    fontSize: '0.9rem',
    color: '#555',
    whiteSpace: 'pre-wrap',
    maxWidth: '250px',
  },
  // Button Styles
  btnBase: {
    color: '#ffffff',
    padding: '8px 14px',
    textDecoration: 'none',
    borderRadius: '4px',
    fontSize: '0.9rem',
    fontWeight: '500',
    display: 'inline-block',
    transition: 'background-color 0.2s',
    border: 'none',
    cursor: 'pointer',
    marginRight: '5px',
  },
  btnClaim: {
    backgroundColor: '#2ecc71', // Green
  },
  btnClaimHover: {
    backgroundColor: '#27ae60',
  },
  btnTrack: {
    backgroundColor: '#16a085', // Teal
  },
  btnScan: {
    backgroundColor: '#2c3e50', // Dark Blue
  },
};
// -------------------------

const CollectorDashboard = () => {
  const [pendingJobs, setPendingJobs] = useState([]);
  const [myJobs, setMyJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { userRole } = useAuth(); // For the header

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  // --- Function to fetch all data ---
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      // 1. Fetch available jobs
      const pendingRes = await api.get('/pickups/pending');
      setPendingJobs(pendingRes.data);
      
      // 2. Fetch jobs already claimed by this collector
      const myJobsRes = await api.get('/pickups/my-requests');
      setMyJobs(myJobsRes.data);
      
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch jobs.');
    } finally {
      setIsLoading(false);
    }
  }, []); // Empty dependency array, this function is stable

  // Fetch data on component mount
  useEffect(() => {
    fetchData();
  }, [fetchData]); // Include fetchData in dependency array

  // --- Function to handle claiming a job ---
  const handleClaim = async (pickupId) => {
    setError('');
    setSuccess('');
    try {
      const response = await api.put(`/pickups/claim/${pickupId}`);
      setSuccess(response.data.message);
      
      // Refresh both tables to show the job move
      fetchData(); 
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);

    } catch (err) {
      setError(err.response?.data?.message || 'Failed to claim job.');
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Collector Dashboard (Role: {userRole})</h2>
      
      {isLoading && <p style={styles.loadingText}>Loading jobs...</p>}
      {error && <p style={styles.errorMessage}>{error}</p>}
      {success && <p style={styles.successMessage}>{success}</p>}

      {/* --- 1. AVAILABLE JOBS TABLE --- */}
      <h3 style={styles.subHeader}>Available Jobs (Pending)</h3>
      {!isLoading && pendingJobs.length === 0 && (
        <p style={styles.loadingText}>No pending jobs available. Check back soon!</p>
      )}
      
      {pendingJobs.length > 0 && (
        <table style={styles.requestsTable}>
          <thead>
            <tr>
              <th style={styles.tableTh}>Scheduled Date</th>
              <th style={styles.tableTh}>Time Slot</th>
              <th style={styles.tableTh}>Waste Type</th>
              <th style={styles.tableTh}>Qty (kg)</th>
              <th style={styles.tableTh}>Location</th>
              <th style={styles.tableTh}>User Email</th>
              <th style={styles.tableTh}>Action</th>
            </tr>
          </thead>
          <tbody>
            {pendingJobs.map((job) => (
              <tr key={job._id}>
                <td style={styles.tableTd}>{formatDate(job.scheduledDate)}</td>
                <td style={styles.tableTd}>{job.scheduledTime}</td>
                <td style={styles.tableTd}>{job.wasteType}</td>
                <td style={styles.tableTd}>{job.quantity}</td>
                <td style={{...styles.tableTd, ...styles.locationText}}>{job.location}</td>
                <td style={styles.tableTd}>{job.user.email}</td>
                <td style={styles.tableTd}>
                  <button 
                    style={{...styles.btnBase, ...styles.btnClaim}}
                    onClick={() => handleClaim(job._id)}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = styles.btnClaimHover.backgroundColor}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = styles.btnClaim.backgroundColor}
                  >
                    Claim Job
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* --- 2. MY ASSIGNED JOBS TABLE --- */}
      <h3 style={styles.subHeader}>My Assigned Jobs</h3>
      {!isLoading && myJobs.length === 0 && (
        <p style={styles.loadingText}>You have no assigned jobs.</p>
      )}
      
      {myJobs.length > 0 && (
        <table style={styles.requestsTable}>
          <thead>
            <tr>
              <th style={styles.tableTh}>Scheduled Date</th>
              <th style={styles.tableTh}>User Email</th>
              <th style={styles.tableTh}>Location</th>
              <th style={styles.tableTh}>Status</th>
              <th style={styles.tableTh}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {myJobs.map((job) => (
              <tr key={job._id}>
                <td style={styles.tableTd}>{formatDate(job.scheduledDate)}</td>
                <td style={styles.tableTd}>{job.user.email}</td>
                <td style={{...styles.tableTd, ...styles.locationText}}>{job.location}</td>
                <td style={styles.tableTd}>{job.status}</td>
                <td style={styles.tableTd}>
                  {job.status === 'Assigned' ? (
                    <>
                      <Link to={`/track/${job._id}`} style={{...styles.btnBase, ...styles.btnTrack}}>
                        Track
                      </Link>
                      <Link to="/collector/scan" style={{...styles.btnBase, ...styles.btnScan}}>
                        Scan QR
                      </Link>
                    </>
                  ) : (
                    job.status // Show 'Completed' or 'Cancelled'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CollectorDashboard;