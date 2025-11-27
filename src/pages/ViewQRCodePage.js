// src/pages/ViewQRCodePage.js
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

// We'll use inline styles for this simple page
const styles = {
  container: {
    maxWidth: '500px',
    margin: '20px auto',
    padding: '30px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
    textAlign: 'center',
  },
  qrImage: {
    width: '300px',
    height: '300px',
    margin: '20px auto',
    display: 'block',
    border: '5px solid #3498db',
    borderRadius: '5px',
  },
  instructions: {
    fontSize: '1.1rem',
    color: '#555',
  },
  errorMessage: {
    color: '#e74c3c',
  }
};

const ViewQRCodePage = () => {
  const { pickupId } = useParams();
  const [pickup, setPickup] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPickup = async () => {
      try {
        // We need to get the single pickup details.
        // Let's assume we need to modify 'my-requests' to get a single ID
        // For now, let's just get all and find it.
        // A better API would be '/api/pickups/:id'
        const response = await api.get('/pickups/my-requests');
        const foundPickup = response.data.find(p => p._id === pickupId);

        if (foundPickup) {
          setPickup(foundPickup);
        } else {
          setError('Pickup not found.');
        }
      } catch (err) {
        setError('Failed to fetch pickup details.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPickup();
  }, [pickupId]);

  if (isLoading) {
    return <div style={styles.container}><p>Loading QR Code...</p></div>;
  }

  if (error) {
    return <div style={styles.container}><p style={styles.errorMessage}>{error}</p></div>;
  }

  return (
    <div style={styles.container}>
      <h2>Pickup Verification Code</h2>
      <p style={styles.instructions}>
        Show this QR code to the collector upon their arrival.
      </p>
      {pickup && pickup.qrCodeData ? (
        <img 
          src={pickup.qrCodeData} 
          alt="Pickup QR Code" 
          style={styles.qrImage} 
        />
      ) : (
        <p style={styles.errorMessage}>QR Code not available for this pickup.</p>
      )}
      <p>Pickup ID: {pickup._id}</p>
      <p>Status: {pickup.status}</p>
    </div>
  );
};

export default ViewQRCodePage;