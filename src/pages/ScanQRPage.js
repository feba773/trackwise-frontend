// src/pages/ScanQRPage.js
import React, { useState, useEffect, useRef } from 'react';
import { Html5Qrcode, Html5QrcodeScannerState } from 'html5-qrcode';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const styles = {
  container: {
    maxWidth: '600px',
    margin: '20px auto',
    padding: '20px',
    textAlign: 'center',
  },
  qrCodeRegion: {
    width: '100%',
    maxWidth: '500px',
    minHeight: '250px',
    margin: '20px auto',
    border: '2px solid #ddd',
    borderRadius: '8px',
  },
  resultBox: {
    padding: '15px',
    borderRadius: '5px',
    marginTop: '20px',
    fontSize: '1.1rem',
    fontWeight: '600',
  },
  success: {
    backgroundColor: '#eaf8f1',
    color: '#2ecc71',
    border: '1px solid #2ecc71',
  },
  error: {
    backgroundColor: '#fde7e7',
    color: '#e74c3c',
    border: '1px solid #e74c3c',
  }
};

const ScanQRPage = () => {
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const scannerRef = useRef(null);

  const stopScanner = () => {
    if (scannerRef.current) {
      try {
        const state = scannerRef.current.getState();
        if (state === Html5QrcodeScannerState.SCANNING || state === Html5QrcodeScannerState.PAUSED) {
          scannerRef.current.stop();
        }
      } catch (err) {
        console.error("Failed to stop scanner cleanly:", err);
      }
      scannerRef.current = null;
    }
  };

  const handleScan = async (pickupId) => {
    if (!isLoading) {
      setIsLoading(true);
      stopScanner(); 

      try {
        const response = await api.put(`/pickups/verify/${pickupId}`);
        setResult(response.data.message);
        setError(null);
        setTimeout(() => navigate('/dashboard/collector'), 3000);
      } catch (err) {
        setError(err.response?.data?.message || 'Verification failed.');
        setIsLoading(false); 
      }
    }
  };

  // --- THIS IS THE FIX ---
  const handleError = (errorMessage) => {
    // This is the noisy, normal error from the library that we want to ignore.
    const ignoreError = "NotFoundException: No MultiFormat Readers were able to detect the code.";
    
    if (errorMessage.includes(ignoreError)) {
      // It's just looking, so clear any real errors.
      setError(null);
    } else {
      // This is a real error (like camera permission)
      setError(errorMessage);
    }
  };
  // -------------------------

  useEffect(() => {
    const html5QrCode = new Html5Qrcode("qr-reader");
    scannerRef.current = html5QrCode;

const qrConfig = { 
      fps: 5,  // <--- CHANGE THIS from 10 to 5 (or even 2)
      qrbox: { width: 250, height: 250 }
    };
    

    html5QrCode.start(
      { facingMode: "environment" },
      qrConfig,
      handleScan,
      handleError 
    ).catch((err) => {
      setError("Could not start camera. Please grant permission.");
    });

    return () => {
      stopScanner();
    };
    
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={styles.container}>
      <h2>Scan Pickup QR Code</h2>
      
      {!result && <div id="qr-reader" style={styles.qrCodeRegion}></div>}

      {isLoading && !result && <p>Verifying...</p>}
      
      {result && (
        <div style={{...styles.resultBox, ...styles.success}}>
          {result}
        </div>
      )}
      
      {/* This red box will no longer show the "NotFoundException" */}
      {error && (
        <div style={{...styles.resultBox, ...styles.error}}>
          {error}
        </div>
      )}
    </div>
  );
};

export default ScanQRPage;