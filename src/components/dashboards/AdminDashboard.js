// src/components/dashboards/AdminDashboard.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  getAdminStats,
  getAllUsers,
  getAllPickups,
  getAvailableCollectors,
  assignCollectorToPickup
} from '../../services/api';
import { useAuth } from '../../context/AuthContext';

// --- 1. STYLES OBJECT ---
const styles = {
  container: {
    maxWidth: '1400px',
    margin: '20px auto',
    padding: '20px',
  },
  header: {
    fontSize: '2rem',
    color: '#2c3e50',
    marginBottom: '20px',
  },
  subHeader: {
    fontSize: '1.5rem',
    color: '#3498db',
    borderBottom: '2px solid #eee',
    paddingBottom: '10px',
    marginTop: '30px',
  },
  // --- Stat Cards ---
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '30px',
  },
  statCard: {
    backgroundColor: '#fff',
    padding: '25px',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
  },
  statTitle: {
    fontSize: '1rem',
    color: '#7f8c8d',
    margin: '0 0 10px 0',
  },
  statValue: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#2c3e50',
    margin: '0',
  },
  // --- Tables ---
  tableWrapper: {
    overflowX: 'auto',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    minWidth: '1000px', // Ensures table is wide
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
    verticalAlign: 'middle',
    color: '#34495e',
  },
  locationText: {
    fontSize: '0.9rem',
    whiteSpace: 'pre-wrap',
    maxWidth: '200px',
  },
  // --- Form Elements for Assigning ---
  assignContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  collectorSelect: {
    padding: '8px',
    fontSize: '0.9rem',
    border: '1px solid #ccc',
    borderRadius: '4px',
  },
  btnAssign: {
    backgroundColor: '#2ecc71',
    color: '#ffffff',
    padding: '8px 12px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  // --- Messages ---
  loadingText: { color: '#7f8c8d', fontSize: '1.1rem' },
  errorMessage: { color: '#e74c3c', backgroundColor: '#fde7e7', padding: '15px' },
  successMessage: { color: '#27ae60', backgroundColor: '#eaf8f1', padding: '15px' },
};
// -------------------------


// --- 2. HELPER COMPONENTS (for readability) ---

// Stat Card Component
const StatCard = ({ title, value, color }) => (
  <div style={styles.statCard}>
    <h3 style={styles.statTitle}>{title}</h3>
    <p style={{ ...styles.statValue, color: color || '#2c3e50' }}>{value}</p>
  </div>
);

// --- 3. MAIN ADMIN DASHBOARD COMPONENT ---
const AdminDashboard = () => {
  const { userRole } = useAuth();

  // --- State ---
  const [stats, setStats] = useState({ totalUsers: 0, totalPickups: 0, pendingPickups: 0, completedPickups: 0 });
  const [pickups, setPickups] = useState([]);
  const [users, setUsers] = useState([]);
  const [collectors, setCollectors] = useState([]);
  const [selectedCollectors, setSelectedCollectors] = useState({}); // { [pickupId]: collectorId, ... }
  
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // --- Data Fetching ---
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      // Run all fetches in parallel
      const [statsRes, pickupsRes, usersRes, collectorsRes] = await Promise.all([
        getAdminStats(),
        getAllPickups(),
        getAllUsers(),
        getAvailableCollectors()
      ]);
      
      setStats(statsRes.data);
      setPickups(pickupsRes.data);
      setUsers(usersRes.data);
      setCollectors(collectorsRes.data);

    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch dashboard data.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // --- Handlers ---
  const handleCollectorChange = (pickupId, collectorId) => {
    setSelectedCollectors(prev => ({
      ...prev,
      [pickupId]: collectorId
    }));
  };

  const handleAssign = async (pickupId) => {
    const collectorId = selectedCollectors[pickupId];
    if (!collectorId) {
      setError('Please select a collector first.');
      return;
    }
    setError('');
    setSuccess('');
    
    try {
      const res = await assignCollectorToPickup(pickupId, collectorId);
      setSuccess(res.data.message);
      fetchData(); // Refresh all data
      
      // Clear success message
      setTimeout(() => setSuccess(''), 3000);

    } catch (err) {
      setError(err.response?.data?.message || 'Failed to assign collector.');
    }
  };

  const formatDate = (dateString) => new Date(dateString).toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' });

  // --- Render ---
  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Admin Dashboard (Role: {userRole})</h2>

      {isLoading && <p style={styles.loadingText}>Loading dashboard data...</p>}
      {error && <p style={styles.errorMessage}>{error}</p>}
      {success && <p style={styles.successMessage}>{success}</p>}

      {/* --- 1. STATS GRID --- */}
      <div style={styles.statsGrid}>
        <StatCard title="Total Users" value={stats.totalUsers} color="#3498db" />
        <StatCard title="Total Pickups" value={stats.totalPickups} color="#1abc9c" />
        <StatCard title="Pending Pickups" value={stats.pendingPickups} color="#f39c12" />
        <StatCard title="Completed Pickups" value={stats.completedPickups} color="#2ecc71" />
      </div>

      {/* --- 2. PICKUP MANAGEMENT TABLE --- */}
      <h3 style={styles.subHeader}>Pickup Management</h3>
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableTh}>User</th>
              <th style={styles.tableTh}>Status</th>
              <th style={styles.tableTh}>Scheduled For</th>
              <th style={styles.tableTh}>Type / Qty</th>
              <th style={styles.tableTh}>Location</th>
              <th style={styles.tableTh}>Collector / Assign</th>
            </tr>
          </thead>
          <tbody>
            {pickups.map((pickup) => (
              <tr key={pickup._id}>
                <td style={styles.tableTd}>{pickup.user?.email || 'N/A'}</td>
                <td style={styles.tableTd}>{pickup.status}</td>
                <td style={styles.tableTd}>{formatDate(pickup.scheduledDate)}</td>
                <td style={styles.tableTd}>{`${pickup.wasteType} (${pickup.quantity} kg)`}</td>
                <td style={{...styles.tableTd, ...styles.locationText}}>{pickup.location}</td>
                
                {/* --- Assign Logic Cell --- */}
                <td style={styles.tableTd}>
                  {pickup.status === 'Pending' ? (
                    <div style={styles.assignContainer}>
                      <select
                        style={styles.collectorSelect}
                        value={selectedCollectors[pickup._id] || ''}
                        onChange={(e) => handleCollectorChange(pickup._id, e.target.value)}
                      >
                        <option value="">Select Collector...</option>
                        {collectors.map((c) => (
                          <option key={c._id} value={c._id}>{c.email}</option>
                        ))}
                      </select>
                      <button
                        style={styles.btnAssign}
                        onClick={() => handleAssign(pickup._id)}
                      >
                        Assign
                      </button>
                    </div>
                  ) : (
                    pickup.collector?.email || 'N/A' // Show assigned collector's email
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- 3. USER MANAGEMENT TABLE --- */}
      <h3 style={styles.subHeader}>User Management</h3>
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableTh}>User Email</th>
              <th style={styles.tableTh}>Role</th>
              
              {/* --- THIS IS THE CORRECTED LINE --- */}
              <th style={{...styles.tableTh, textAlign: 'center'}}>Reward Points</th>
              
              <th style={styles.tableTh}>Member Since</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td style={styles.tableTd}>{user.email}</td>
                <td style={styles.tableTd}>{user.role}</td>
                <td style={{...styles.tableTd, textAlign: 'center'}}>{user.rewardPoints}</td>
                <td style={styles.tableTd}>{formatDate(user.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;