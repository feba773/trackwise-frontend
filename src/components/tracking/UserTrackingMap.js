// src/components/tracking/UserTrackingMap.js
import React, { useState, useEffect } from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import { useWebSocket } from '../../hooks/useWebSocket';
import './TrackingMap.css';

const UserTrackingMap = ({ pickupId }) => {
  const [collectorLocation, setCollectorLocation] = useState(null);
  const { lastMessage, isConnected } = useWebSocket();

  const mapContainerStyle = {
    width: '100%',
    height: '100%',
  };
  
  // This effect listens for new WebSocket messages
  useEffect(() => {
    if (lastMessage) {
      // Check if the message is for this pickup
      if (lastMessage.type === 'LOCATION_UPDATED' && lastMessage.pickupId === pickupId) {
        setCollectorLocation(lastMessage.location);
      }
    }
  }, [lastMessage, pickupId]);

  return (
    <LoadScript googleMapsApiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY}>
      <div className="tracking-info">
        <h3>Track Your Pickup</h3>
        <p>Watching location for Pickup ID: {pickupId}</p>
        <p>Status: 
          <span className={isConnected ? 'status-connected' : 'status-disconnected'}>
            {isConnected ? ' Connected' : ' Disconnected'}
          </span>
        </p>
        {!collectorLocation && isConnected && (
          <p>Waiting for collector to start broadcasting location...</p>
        )}
      </div>
      <div className="map-container">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={collectorLocation || { lat: -34.397, lng: 150.644 }} // Default center
          zoom={collectorLocation ? 17 : 10} // Zoom in when location is found
        >
          {collectorLocation && (
            <Marker 
              position={collectorLocation} 
              // We can add a custom icon for the truck later
            />
          )}
        </GoogleMap>
      </div>
    </LoadScript>
  );
};

export default UserTrackingMap;