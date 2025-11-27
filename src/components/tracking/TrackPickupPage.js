// src/pages/TrackPickupPage.js
import React from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import CollectorMap from '../components/tracking/CollectorMap';
import UserTrackingMap from '../components/tracking/UserTrackingMap';

const TrackPickupPage = () => {
  const { pickupId } = useParams(); // Get the pickupId from the URL
  const { userRole } = useAuth();

  return (
    <div className="container">
      {userRole === 'Collector' ? (
        <CollectorMap pickupId={pickupId} />
      ) : (
        <UserTrackingMap pickupId={pickupId} />
      )}
    </div>
  );
};

export default TrackPickupPage;