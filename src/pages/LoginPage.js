// src/pages/LoginPage.js
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext'; // <-- 1. ADDED IMPORT
import { Link } from 'react-router-dom';     // <-- 2. ADDED IMPORT

const LoginPage = () => {
  const [activeTab, setActiveTab] = useState('User');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  // --- 3. ADDED AUTH LOGIC ---
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault(); // Added 'e'
    setError('');
    try {
      // This is our working login logic with the role check
      await login(email, password, activeTab);
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    }
  };
  // ---------------------------

  return (
    <div style={styles.pageContainer}>
      {/* ... (all your awesome background elements are untouched) ... */}
      <div style={styles.backgroundElements}>
        <div style={{...styles.floatingBin, ...styles.bin1}}>
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <rect x="15" y="20" width="30" height="35" rx="3" fill="#4CAF50"/>
            <rect x="15" y="15" width="30" height="5" rx="2" fill="#2E7D32"/>
            <circle cx="25" cy="35" r="3" fill="white"/>
            <circle cx="35" cy="35" r="3" fill="white"/>
            <path d="M22 40 L28 35 L34 40" stroke="white" strokeWidth="2" fill="none"/>
          </svg>
        </div>
        <div style={{...styles.floatingBin, ...styles.bin2}}>
          <svg width="50" height="50" viewBox="0 0 60 60" fill="none">
            <rect x="15" y="20" width="30" height="35" rx="3" fill="#2196F3"/>
            <rect x="15" y="15" width="30" height="5" rx="2" fill="#1565C0"/>
            <rect x="22" y="28" width="16" height="20" rx="2" fill="white"/>
          </svg>
        </div>
        <div style={{...styles.floatingBin, ...styles.bin3}}>
          <svg width="55" height="55" viewBox="0 0 60 60" fill="none">
            <rect x="15" y="20" width="30" height="35" rx="3" fill="#FF9800"/>
            <rect x="15" y="15" width="30" height="5" rx="2" fill="#E65100"/>
            <circle cx="30" cy="37" r="8" fill="white"/>
            <path d="M26 37 L29 40 L34 33" stroke="#FF9800" strokeWidth="2" fill="none"/>
          </svg>
        </div>
        <div style={{...styles.leaf, ...styles.leaf1}}>🍃</div>
        <div style={{...styles.leaf, ...styles.leaf2}}>🍃</div>
        <div style={{...styles.leaf, ...styles.leaf3}}>♻️</div>
        <div style={{...styles.leaf, ...styles.leaf4}}>🌱</div>
      </div>

      <div style={styles.loginBox}>
        {/* ... (your mascot container is untouched) ... */}
        <div style={styles.mascotContainer}>
          <div style={styles.mascot}>
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
              <ellipse cx="60" cy="95" rx="25" ry="8" fill="#2c3e50" opacity="0.2"/>
              <rect x="40" y="50" width="40" height="45" rx="5" fill="#3498db"/>
              <rect x="40" y="45" width="40" height="6" rx="3" fill="#2980b9"/>
              <path d="M50 70 L55 65 L60 70 M60 70 L65 65 L70 70 M60 70 L60 78" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              <circle cx="50" cy="60" r="4" fill="white"/>
              <circle cx="70" cy="60" r="4" fill="white"/>
              <circle cx="51" cy="60" r="2" fill="#2c3e50"/>
              <circle cx="71" cy="60" r="2" fill="#2c3e50"/>
              <path d="M48 68 Q60 75 72 68" stroke="#2c3e50" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              <rect x="30" y="58" width="10" height="4" rx="2" fill="#3498db" transform="rotate(-20 35 60)"/>
              <rect x="80" y="58" width="10" height="4" rx="2" fill="#3498db" transform="rotate(20 85 60)"/>
              <circle cx="88" cy="58" r="5" fill="#3498db"/>
            </svg>
          </div>
          <h2 style={styles.welcomeText}>Welcome Back!</h2>
          <p style={styles.subtitle}>Let's make waste management easier together</p>
        </div>

        {/* ... (your tab container is untouched) ... */}
        <div style={styles.tabContainer}>
          <button
            style={{
              ...styles.tabButton,
              ...(activeTab === 'User' ? styles.tabButtonActive : styles.tabButtonInactive)
            }}
            onClick={() => setActiveTab('User')}
          >
            <span style={styles.tabIcon}>👤</span>
            User
          </button>
          <button
            style={{
              ...styles.tabButton,
              ...(activeTab === 'Collector' ? styles.tabButtonActive : styles.tabButtonInactive)
            }}
            onClick={() => setActiveTab('Collector')}
          >
            <span style={styles.tabIcon}>🚛</span>
            Collector
          </button>
          <button
            style={{
              ...styles.tabButton,
              ...(activeTab === 'Admin' ? styles.tabButtonActive : styles.tabButtonInactive)
            }}
            onClick={() => setActiveTab('Admin')}
          >
            <span style={styles.tabIcon}>⚙️</span>
            Admin
          </button>
        </div>

        {/* --- 4. CHANGED DIV TO FORM & ADDED onSubmit --- */}
        <form style={styles.formWrapper} onSubmit={handleSubmit}>
          {error && (
            <div style={styles.errorMessage}>
              <span style={styles.errorIcon}>⚠️</span>
              {error}
            </div>
          )}
          
          <div style={styles.formGroup}>
            <label htmlFor="email" style={styles.label}>
              <span style={styles.labelIcon}>📧</span>
              Email Address
            </label>
            <input
              type="email"
              id="email"
              style={styles.input}
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="password" style={styles.label}>
              <span style={styles.labelIcon}>🔒</span>
              Password
            </label>
            <input
              type="password"
              id="password"
              style={styles.input}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          {/* --- 5. CHANGED BUTTON TYPE TO "submit" --- */}
          <button 
            type="submit" 
            style={styles.submitButton}
          >
            <span style={styles.buttonText}>Login as {activeTab}</span>
            <span style={styles.buttonIcon}>→</span>
          </button>

          <div style={styles.linksContainer}>
            {/* --- 6. CHANGED <a> TO <Link> --- */}
            <Link to="/forgot-password" style={styles.link}>
              <span style={styles.linkIcon}>🔑</span>
              Forgot Password?
            </Link>
            <Link to="/register" style={styles.link}>
              <span style={styles.linkIcon}>✨</span>
              Create Account
            </Link>
          </div>
        </form>

        <div style={styles.footer}>
          <p style={styles.footerText}>♻️ TrackWise 2.0 - Sustainable Future Starts Here 🌍</p>
        </div>
      </div>

      {/* ... (all your keyframes and styles are untouched) ... */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-30px) translateX(10px); }
        }
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(15deg); }
          75% { transform: rotate(-15deg); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        input:focus {
          border-color: #667eea !important;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1) !important;
        }
        button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4) !important;
        }
        a:hover {
          color: #764ba2 !important;
        }
      `}</style>
    </div>
  );
};

// --- (All your new styles are here, untouched) ---
const styles = {
  pageContainer: {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
    overflow: 'hidden',
  },
  backgroundElements: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
    overflow: 'hidden',
  },
  floatingBin: {
    position: 'absolute',
    animation: 'float 6s ease-in-out infinite',
    opacity: 0.6,
  },
  bin1: {
    top: '10%',
    left: '10%',
    animationDelay: '0s',
  },
  bin2: {
    top: '20%',
    right: '15%',
    animationDelay: '2s',
  },
  bin3: {
    bottom: '15%',
    left: '8%',
    animationDelay: '4s',
  },
  leaf: {
    position: 'absolute',
    fontSize: '2rem',
    animation: 'floatSlow 8s ease-in-out infinite',
    opacity: 0.5,
  },
  leaf1: {
    top: '30%',
    left: '5%',
    animationDelay: '1s',
  },
  leaf2: {
    top: '60%',
    right: '10%',
    animationDelay: '3s',
  },
  leaf3: {
    bottom: '25%',
    right: '20%',
    animationDelay: '2s',
    animation: 'spin 10s linear infinite',
  },
  leaf4: {
    top: '70%',
    left: '15%',
    animationDelay: '4s',
  },
  loginBox: {
    position: 'relative',
    width: '100%',
    maxWidth: '480px',
    backgroundColor: '#ffffff',
    borderRadius: '24px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
    overflow: 'hidden',
    animation: 'slideIn 0.6s ease-out',
  },
  mascotContainer: {
    textAlign: 'center',
    padding: '40px 20px 20px',
    background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)',
  },
  mascot: {
    display: 'inline-block',
    animation: 'bounce 2s ease-in-out infinite',
  },
  welcomeText: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#2c3e50',
    margin: '15px 0 5px',
    fontFamily: "'Poppins', sans-serif",
  },
  subtitle: {
    fontSize: '0.95rem',
    color: '#7f8c8d',
    margin: 0,
  },
  tabContainer: {
    display: 'flex',
    backgroundColor: '#f0f3f7',
    padding: '8px',
    gap: '8px',
  },
  tabButton: {
    flex: 1,
    padding: '14px 8px',
    fontSize: '0.95rem',
    fontWeight: '600',
    textAlign: 'center',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
  },
  tabButtonInactive: {
    backgroundColor: 'transparent',
    color: '#7f8c8d',
  },
  tabButtonActive: {
    backgroundColor: '#ffffff',
    color: '#667eea',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.15)',
  },
  tabIcon: {
    fontSize: '1.2rem',
  },
  formWrapper: {
    padding: '30px',
  },
  formGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#34495e',
    fontSize: '0.95rem',
  },
  labelIcon: {
    fontSize: '1.1rem',
  },
  input: {
    width: '100%',
    padding: '14px 16px',
    fontSize: '1rem',
    border: '2px solid #e0e6ed',
    borderRadius: '12px',
    boxSizing: 'border-box',
    transition: 'all 0.3s ease',
    outline: 'none',
  },
  submitButton: {
    width: '100%',
    padding: '16px',
    fontSize: '1.1rem',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
  },
  buttonText: {
    flex: 1,
    textAlign: 'center',
  },
  buttonIcon: {
    fontSize: '1.3rem',
    transition: 'transform 0.3s ease',
  },
  linksContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '24px',
    gap: '10px',
  },
  link: {
    color: '#667eea',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    transition: 'color 0.2s',
  },
  linkIcon: {
    fontSize: '1rem',
  },
  errorMessage: {
    color: '#e74c3c',
    backgroundColor: '#fde7e7',
    border: '2px solid #e74c3c',
    padding: '14px',
    borderRadius: '12px',
    textAlign: 'center',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontWeight: '500',
  },
  errorIcon: {
    fontSize: '1.2rem',
  },
  footer: {
    padding: '20px',
    backgroundColor: '#f8f9fa',
    textAlign: 'center',
    borderTop: '1px solid #e0e6ed',
  },
  footerText: {
    margin: 0,
    fontSize: '0.9rem',
    color: '#7f8c8d',
    fontWeight: '500',
  },
};

export default LoginPage;