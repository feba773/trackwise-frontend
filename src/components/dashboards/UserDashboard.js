// src/components/dashboards/UserDashboard.js
import React, { useState, useEffect } from 'react';
import { getUserDashboard } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom'; // <-- We must import Link

// --- 1. STYLES OBJECT (CSS-in-JS) ---
const styles = {
  container: {
    maxWidth: '1000px',
    margin: '20px auto',
    padding: '20px',
  },
  header: {
    fontSize: '2rem',
    color: '#2c3e50',
    marginBottom: '25px',
    borderBottom: '2px solid #eee',
    paddingBottom: '10px',
  },
  errorMessage: {
    color: '#e74c3c',
    textAlign: 'center',
    margin: '15px 0',
  },
  
  // --- New Profile Section (Combines Rewards + Details) ---
  profileSection: {
    display: 'flex',
    flexWrap: 'wrap', // Allow wrapping on small screens
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
    overflow: 'hidden',
    marginBottom: '30px',
  },
  rewardBox: {
    flex: 1, // Takes 1/3 of the space
    minWidth: '250px',
    padding: '30px',
    backgroundColor: '#2c3e50',
    color: 'white',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  rewardTitle: {
    margin: '0',
    fontSize: '1.2rem',
    color: '#bdc3c7',
  },
  pointsDisplay: {
    fontSize: '4.5rem',
    fontWeight: '700',
    color: '#2ecc71',
    margin: '10px 0',
  },
  detailsBox: {
    flex: 2, // Takes 2/3 of the space
    minWidth: '300px',
    padding: '30px',
  },
  detailsHeader: {
    marginTop: 0,
    color: '#3498db',
  },
  detailItem: {
    fontSize: '1.1rem',
    color: '#34495e',
    marginBottom: '15px',
    lineHeight: 1.6,
  },

  // --- New Quick Actions Section ---
  quickActionsSection: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
  },
  actionCard: {
    display: 'block', // Make the whole Link clickable
    padding: '30px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
    textDecoration: 'none',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  actionCardTitle: {
    fontSize: '1.5rem',
    color: '#3498db',
    margin: '0 0 10px 0',
  },
  actionCardText: {
    fontSize: '1rem',
    color: '#555',
  },
};
// ------------------------------------


// --- 2. REACT COMPONENT ---
const UserDashboard = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const { userRole } = useAuth(); // We're not using userRole here, but it's good to keep

  useEffect(() => {
    getUserDashboard()
      .then((response) => {
        setData(response.data);
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Failed to fetch user data.');
      });
  }, []);

  // --- Style for hover effect (can't be done in inline styles) ---
  const handleMouseOver = (e) => {
    e.currentTarget.style.transform = 'translateY(-5px)';
    e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.1)';
  };
  const handleMouseOut = (e) => {
    e.currentTarget.style.transform = 'none';
    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.05)';
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>My Dashboard</h2>
      {error && <p style={styles.errorMessage}>{error}</p>}
      
      {data ? (
        <>
          {/* --- NEW COMBINED PROFILE SECTION --- */}
          <div style={styles.profileSection}>
            <div style={styles.rewardBox}>
              <h3 style={styles.rewardTitle}>Reward Points</h3>
              <p style={styles.pointsDisplay}>
                {data.user.rewardPoints}
              </p>
            </div>
            <div style={styles.detailsBox}>
              <h3 style={styles.detailsHeader}>Profile Details</h3>
              <p style={styles.detailItem}>
                <strong>Email:</strong> {data.user.email}
              </p>
              <p style={styles.detailItem}>
                <strong>User ID:</strong> {data.user.uid}
              </p>
              <p style={styles.detailItem}>
                <strong>Member Since:</strong> {new Date(data.user.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* --- NEW QUICK ACTIONS SECTION --- */}
          <div style={styles.quickActionsSection}>
            <Link 
              to="/request-pickup" 
              style={styles.actionCard} 
              onMouseOver={handleMouseOver} 
              onMouseOut={handleMouseOut}
            >
              <h4 style={styles.actionCardTitle}>Request a Pickup</h4>
              <p style={styles.actionCardText}>Schedule a new waste pickup.</p>
            </Link>
            
            <Link 
              to="/my-requests" 
              style={styles.actionCard} 
              onMouseOver={handleMouseOver} 
              onMouseOut={handleMouseOut}
            >
              <h4 style={styles.actionCardTitle}>My Requests</h4>
              <p style={styles.actionCardText}>View, track, and manage your requests.</p>
            </Link>
            
            <Link 
              to="/classify" 
              style={styles.actionCard} 
              onMouseOver={handleMouseOver} 
              onMouseOut={handleMouseOut}
            >
              <h4 style={styles.actionCardTitle}>Classify Waste</h4>
              <p style={styles.actionCardText}>Use our AI to identify your waste type.</p>
            </Link>
          </div>
          
          {/* --- RAW DATA IS NOW DELETED --- */}
          
        </>
      ) : (
        <p>Loading dashboard...</p>
      )}
    </div>
  );
};

export default UserDashboard;