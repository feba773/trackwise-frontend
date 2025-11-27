// src/components/classification/ImageUploader.js
import React, { useState } from 'react';
import api from '../../services/api'; // We'll use this
import './ImageUploader.css';

const ImageUploader = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setResult(null); // Clear previous result
      setError('');
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setSelectedFile(null);
      setPreview(null);
      setError('Please select a valid image file (jpeg, png, etc.).');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setError('Please select an image to classify.');
      return;
    }

    setIsLoading(true);
    setResult(null);
    setError('');

    /* // --- REMOVED SIMULATION ---
    setTimeout(() => {
      setIsLoading(false);
      setResult({
        category: 'Simulated: Recyclable',
        confidence: 0.95
      });
    }, 2000);
    */

    // --- THIS IS THE REAL API CALL ---
    const formData = new FormData();
    // 'wasteImage' must match upload.single('wasteImage') in the backend
    formData.append('wasteImage', selectedFile); 

    try {
      const response = await api.post('/classify', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setResult(response.data); // Set the result from the backend
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Classification failed.');
    } finally {
      setIsLoading(false);
    }
    // ---------------------------------
  };

  return (
    <div className="uploader-container">
      <h2>AI Waste Classification</h2>
      <p>Upload an image of your waste to get it classified.</p>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="waste-image">Upload Image</label>
          <input 
            type="file" 
            id="waste-image" 
            accept="image/*" 
            onChange={handleFileChange} 
          />
        </div>
        
        <button type="submit" className="btn-submit" disabled={!selectedFile || isLoading}>
          {isLoading ? 'Classifying...' : 'Classify Waste'}
        </button>
      </form>

      {error && <p className="error-message" style={{marginTop: '15px'}}>{error}</p>}

      <div className="upload-results">
        {preview && (
          <div className="preview-section">
            <h3>Image Preview:</h3>
            <img src={preview} alt="Waste preview" className="image-preview" />
          </div>
        )}

        {result && (
          <div className="result-section">
            <h3>Classification Result:</h3>
            <p className="result-category">Category: {result.category}</p>
            <p className="result-confidence">Confidence: {(result.confidence * 100).toFixed(2)}%</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;