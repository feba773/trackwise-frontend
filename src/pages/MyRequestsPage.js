// src/pages/MyRequestsPage.js
import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

// ----------------------------------------------------------------------
// 1. DEFINE JAVASCRIPT STYLE OBJECTS
// ----------------------------------------------------------------------

const styles = {
    container: {
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '20px',
    },
    dashboardHeader: {
        fontSize: '2rem',
        color: '#2c3e50',
        marginBottom: '25px',
        borderBottom: '2px solid #3498db',
        paddingBottom: '10px',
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
    loadingText: {
        color: '#7f8c8d',
        marginTop: '15px',
        fontSize: '1.1rem',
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
        backgroundColor: '#3498db',
        color: '#ffffff',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        border: '1px solid #ddd',
        padding: '15px',
        textAlign: 'left',
    },
    // --- UPDATED tableTd ---
    tableTd: {
        border: '1px solid #ddd',
        padding: '15px',
        textAlign: 'left',
        verticalAlign: 'top', // Changed from 'middle' for location field
        color: '#34495e',
    },
    // --- NEW STYLE FOR LOCATION ---
    locationText: {
        fontSize: '0.9rem',
        color: '#555',
        whiteSpace: 'pre-wrap', // Allows the text to wrap
        maxWidth: '200px', // Prevents it from getting too wide
    },
    // Status Badge Base Style
    statusBadgeBase: {
        padding: '6px 14px',
        borderRadius: '20px',
        fontSize: '0.8rem',
        fontWeight: '700',
        color: '#fff',
        display: 'inline-block',
        minWidth: '80px',
        textAlign: 'center',
    },
    // Status Color Map
    statusColors: {
        pending: '#f39c12',
        assigned: '#3498db',
        completed: '#2ecc71',
        cancelled: '#e74c3c',
    },
    btnTrack: {
      backgroundColor: '#16a085',
      color: '#ffffff',
      padding: '6px 12px',
      textDecoration: 'none',
      borderRadius: '4px',
      fontSize: '0.9rem',
      fontWeight: '500',
      display: 'inline-block',
      transition: 'background-color 0.2s',
      marginRight: '5px',
    },
    btnQR: {
      backgroundColor: '#2c3e50',
      color: '#ffffff',
      padding: '6px 12px',
      textDecoration: 'none',
      borderRadius: '4px',
      fontSize: '0.9rem',
      fontWeight: '500',
      display: 'inline-block',
      transition: 'background-color 0.2s',
    }
};

// ----------------------------------------------------------------------
// 2. REACT COMPONENT
// ----------------------------------------------------------------------

const MyRequestsPage = () => {
    const [requests, setRequests] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const response = await api.get('/pickups/my-requests');
                setRequests(response.data);
                setIsLoading(false);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to fetch requests.');
                setIsLoading(false);
            }
        };

        fetchRequests();
    }, []);

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDate-String('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getStatusStyle = (status) => {
        const statusKey = status ? status.toLowerCase() : 'pending';
        const backgroundColor = styles.statusColors[statusKey] || styles.statusColors.pending;

        return {
            ...styles.statusBadgeBase,
            backgroundColor: backgroundColor,
        };
    };

    const getRowStyle = (index) => {
        const baseStyle = { color: styles.tableTd.color };
        if (index % 2 !== 0) {
             return { ...baseStyle, backgroundColor: '#f1f6f8' };
        }
        return baseStyle;
    };


    return (
        <div style={styles.container}>
            <h2 style={styles.dashboardHeader}>My Pickup Requests</h2>
            {isLoading && <p style={styles.loadingText}>Loading requests...</p>}
            {error && <p style={styles.errorMessage}>{error}</p>}
            
            {!isLoading && requests.length === 0 && (
                <p style={styles.loadingText}>You have not made any pickup requests yet.</p>
            )}

            {requests.length > 0 && (
                <table style={styles.requestsTable}>
                    <thead>
                        <tr>
                            <th style={styles.tableTh}>Date Requested</th>
                            {/* --- FIX 1 --- */}
                            <th style={styles.tableTh}>Waste Type</th>
                            
                            {/* --- ADDED NEW HEADERS --- */}
                            <th style={styles.tableTh}>Qty (kg)</th>
                            <th style={styles.tableTh}>Location</th>
                            {/* ------------------------- */}
                            
                            <th style={styles.tableTh}>Scheduled Date</th>
                            <th style={styles.tableTh}>Time Slot</th>
                            <th style={styles.tableTh}>Status</th>
                            <th style={styles.tableTh}>Action</th> 
                        </tr>
                    </thead>
                    <tbody>
                        {requests.map((req, index) => (
                            <tr key={req._id} style={getRowStyle(index)}>
                                <td style={styles.tableTd}>{formatDate(req.createdAt)}</td>
                                <td style={styles.tableTd}>{req.wasteType}</td>

                                {/* --- ADDED NEW CELLS --- */}
                                <td style={styles.tableTd}>{req.quantity}</td>
                                {/* --- FIX 2 --- */}
                                <td style={{...styles.tableTd, ...styles.locationText}}>
                                    {req.location}
                                </td>
                                {/* --------------------- */}

                                <td style={styles.tableTd}>{formatDate(req.scheduledDate)}</td>
                                <td style={styles.tableTd}>{req.scheduledTime}</td>
                                <td style={styles.tableTd}>
                                    <span style={getStatusStyle(req.status)}>
                                        {req.status}
                                    </span>
                                </td>
                                <td style={styles.tableTd}>
                                    {req.status === 'Assigned' ? (
                                        <>
                                            <Link to={`/track/${req._id}`} style={styles.btnTrack}>
                                                Track
                                            </Link>
                                            <Link to={`/pickup/qr/${req._id}`} style={styles.btnQR}>
                                                View QR
                                            </Link>
                                        </>
                                    ) : (
                                        'N/A'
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

export default MyRequestsPage;