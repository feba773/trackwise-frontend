// src/components/tracking/CollectorMap.js
import React, { useState, useEffect } from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import { useWebSocket } from '../../hooks/useWebSocket';
import './TrackingMap.css';

const CollectorMap = ({ pickupId }) => {
  const [currentLocation, setCurrentLocation] = useState(null);
  const { sendMessage, isConnected } = useWebSocket();

  const mapContainerStyle = {
    width: '100%',
    height: '100%',
  };

  // This effect watches the collector's GPS location
  useEffect(() => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const newLocation = { lat: latitude, lng: longitude };
        
        setCurrentLocation(newLocation);

        // Send location to WebSocket server
        if (isConnected) {
          sendMessage({
            type: 'UPDATE_LOCATION',
            pickupId: pickupId,
            location: newLocation,
          });
        }
      },
      (error) => {
        console.error('Error getting location:', error);
      },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
    );

    // Cleanup function to stop watching
    return () => navigator.geolocation.clearWatch(watchId);
  }, [isConnected, pickupId, sendMessage]); // Re-run if connection status changes

  return (
    <LoadScript googleMapsApiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY}>
      <div className="tracking-info">
        <h3>You are Live</h3>
        <p>Broadcasting your location for Pickup ID: {pickupId}</p>
        <p>Status: 
          <span className={isConnected ? 'status-connected' : 'status-disconnected'}>
            {isConnected ? ' Connected' : ' Disconnected'}
          </span>
        </p>
      </div>
      <div className="map-container">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={currentLocation || { lat: -34.397, lng: 150.644 }} // Default center
          zoom={currentLocation ? 17 : 10} // Zoom in when location is found
        >
          {currentLocation && <Marker position={currentLocation} />}
        </GoogleMap>
      </div>
    </LoadScript>
  );
};

export default CollectorMap;