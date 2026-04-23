import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserRound, 
  Stethoscope, 
  History as HistoryIcon, 
  Info, 
  LogOut,
  Activity,
  Calendar,
  TrendingUp,
  CheckCircle2,
  Heart,
  Shield,
  Menu,
  X,
  FolderOpen,
  Filter,
  ChevronDown,
  ChevronUp,
  FileText
} from 'lucide-react';
import axios from 'axios';

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    // Add responsive styles
    const style = document.createElement("style");
    style.textContent = `
      @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      
      /* Responsive Styles */
      @media (max-width: 1024px) {
        .navbar-container {
          padding: 1rem !important;
        }
        .main-content {
          padding: 1rem !important;
        }
        .hero-section {
          padding: 30px 20px !important;
        }
        .hero-title {
          font-size: clamp(24px, 4vw, 36px) !important;
        }
        .hero-subtitle {
          font-size: 14px !important;
        }
      }
      
      @media (max-width: 768px) {
        .mobile-menu-btn {
          display: block !important;
        }
        .desktop-menu {
          display: none !important;
        }
        .navbar-logo-text h3 {
          font-size: 14px !important;
        }
        .navbar-logo-text p {
          font-size: 9px !important;
        }
        .logo-image {
          width: 40px !important;
          height: 40px !important;
        }
        .filter-container {
          flex-direction: column !important;
          align-items: flex-start !important;
        }
        .history-card {
          padding: 16px !important;
        }
        .history-title {
          font-size: 18px !important;
        }
        .symptoms-container {
          gap: 6px !important;
        }
        .symptom-tag {
          font-size: 11px !important;
          padding: 3px 10px !important;
        }
        .footer-text {
          font-size: 11px !important;
        }
      }
      
      @media (max-width: 480px) {
        .main-content {
          padding: 0.75rem !important;
        }
        .hero-section {
          padding: 20px 15px !important;
          margin-bottom: 20px !important;
        }
        .hero-icon svg {
          width: 32px !important;
          height: 32px !important;
        }
        .hero-title {
          font-size: 20px !important;
        }
        .hero-subtitle {
          font-size: 12px !important;
        }
        .filter-card {
          padding: 15px !important;
        }
        .filter-label {
          font-size: 13px !important;
        }
        .filter-select {
          font-size: 12px !important;
          padding: 6px 12px !important;
        }
        .history-card {
          padding: 12px !important;
        }
        .history-header {
          flex-direction: column !important;
          gap: 10px !important;
        }
        .confidence-badge {
          font-size: 11px !important;
          padding: 3px 10px !important;
        }
        .diagnose-btn {
          padding: 6px 16px !important;
          font-size: 12px !important;
        }
        .footer {
          padding: 15px !important;
        }
      }
    `;
    document.head.appendChild(style);
    
    fetchHistory();
    
    return () => document.head.removeChild(style);
  }, []);

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/history', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setHistory(response.data.history || []);
    } catch (error) {
      console.error('Error fetching history:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return '#10b981';
    if (confidence >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getConfidenceBadgeStyle = (confidence) => ({
    background: getConfidenceColor(confidence),
    color: 'white',
    padding: '4px 12px',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '12px'
  });

  const toggleExpand = (index) => {
    setExpandedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const navItems = [
    { name: 'New Diagnosis', icon: Stethoscope, path: '/diagnosis' },
    { name: 'History', icon: HistoryIcon, path: '/history' },
    { name: 'Profile', icon: UserRound, path: '/profile' },
    { name: 'About', icon: Info, path: '/about' },
    { name: 'Blog', icon: FileText, path: '/blog' },
  ];

  const filteredHistory = history.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'high') return item.prediction?.confidence >= 80;
    if (filter === 'medium') return item.prediction?.confidence >= 60 && item.prediction?.confidence < 80;
    if (filter === 'low') return item.prediction?.confidence < 60;
    return true;
  });

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative',
      overflowX: 'hidden',
    }}>
      {/* Animated Background Elements */}
      <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <motion.div
          style={{
            position: 'absolute',
            top: '-20%',
            right: '-10%',
            width: 'min(500px, 80vw)',
            height: 'min(500px, 80vw)',
            background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)',
            borderRadius: '50%',
          }}
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          style={{
            position: 'absolute',
            bottom: '-20%',
            left: '-10%',
            width: 'min(400px, 70vw)',
            height: 'min(400px, 70vw)',
            background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)',
            borderRadius: '50%',
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", damping: 20 }}
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        }}
      >
        <div
          className="navbar-container"
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '1rem 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
          }}
        >
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
            }}
            onClick={() => navigate('/diagnosis')}
          >
            <img 
              className="logo-image"
              src="/logo.png" 
              alt="Swasthya Rakshak" 
              style={{
                width: '40px',
                height: '40px',
                objectFit: 'contain',
              }}
            />
            <div className="navbar-logo-text">
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#1e1b4b' }}>
                Swasthya Rakshak
              </h3>
              <p style={{ margin: 0, fontSize: '11px', color: '#6b7280' }}>AI Medical Diagnosis</p>
            </div>
          </motion.div>

          {/* Desktop Menu */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
          }}>
            <div
              className="desktop-menu"
              style={{
                display: 'flex',
                gap: '10px',
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = window.location.pathname === item.path;
                return (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate(item.path)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 16px',
                      background: isActive ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                      color: isActive ? 'white' : '#4b5563',
                      border: 'none',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                      fontWeight: 500,
                    }}
                  >
                    <Icon size={18} />
                    <span>{item.name}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* User Profile */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '5px 12px',
                background: '#f3f4f6',
                borderRadius: '50px',
                cursor: 'pointer',
              }}
              onClick={() => navigate('/profile')}
            >
              <div style={{
                width: '36px',
                height: '36px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <UserRound size={18} color="white" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '12px', fontWeight: 500, color: '#1e1b4b' }}>
                  {localStorage.getItem('username') || 'User'}
                </span>
                <span style={{ fontSize: '10px', color: '#6b7280' }}>Patient</span>
              </div>
            </motion.div>

            {/* Logout Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                background: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                fontWeight: 500,
              }}
            >
              <LogOut size={18} />
              <span>Logout</span>
            </motion.button>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px',
              }}
              className="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{
                background: 'white',
                borderTop: '1px solid #e5e7eb',
                overflow: 'hidden',
              }}
            >
              <div style={{ padding: '1rem' }}>
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={index}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        navigate(item.path);
                        setMobileMenuOpen(false);
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        width: '100%',
                        padding: '12px',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        borderRadius: '8px',
                        marginBottom: '5px',
                      }}
                    >
                      <Icon size={20} color="#667eea" />
                      <span>{item.name}</span>
                    </motion.button>
                  );
                })}
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={handleLogout}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    width: '100%',
                    padding: '12px',
                    background: '#fee2e2',
                    border: 'none',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    color: '#dc2626',
                    marginTop: '5px',
                  }}
                >
                  <LogOut size={20} />
                  <span>Logout</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Main Content */}
      <div
        className="main-content"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '2rem',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hero-section"
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '24px',
            padding: '40px',
            marginBottom: '30px',
            textAlign: 'center',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        >
          <motion.div
            className="hero-icon"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ display: 'inline-block', marginBottom: '15px' }}
          >
            <HistoryIcon size={48} color="white" />
          </motion.div>
          <h1
            className="hero-title"
            style={{
              fontSize: 'clamp(28px, 5vw, 48px)',
              fontWeight: 'bold',
              marginBottom: '10px',
            }}
          >
            Diagnosis History
          </h1>
          <p className="hero-subtitle" style={{ fontSize: '18px', opacity: 0.9 }}>
            View all your past medical diagnoses and predictions
          </p>
        </motion.section>

        {/* Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="filter-card"
          style={{
            background: 'white',
            borderRadius: '20px',
            padding: '20px 25px',
            marginBottom: '30px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
          }}
        >
          <div className="filter-container" style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            flexWrap: 'wrap', 
            gap: '15px' 
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
              <Filter size={20} color="#667eea" />
              <strong className="filter-label" style={{ color: '#374151' }}>Filter by Confidence:</strong>
              <select
                className="filter-select"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                  background: 'white',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: 500,
                  outline: 'none',
                }}
              >
                <option value="all">All Diagnoses</option>
                <option value="high">High Confidence (80%+)</option>
                <option value="medium">Medium Confidence (60-79%)</option>
                <option value="low">Low Confidence (&lt;60%)</option>
              </select>
            </div>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              color: '#6b7280',
              fontSize: '14px'
            }}>
              <TrendingUp size={16} />
              <span>Total: <strong style={{ color: '#667eea' }}>{filteredHistory.length}</strong> diagnoses</span>
            </div>
          </div>
        </motion.div>

        {/* History List */}
        {loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              textAlign: 'center',
              padding: '80px',
              background: 'white',
              borderRadius: '24px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
            }}
          >
            <div style={{ 
              display: 'inline-block',
              animation: 'spin 1s linear infinite',
            }}>
              <Activity size={48} color="#667eea" />
            </div>
            <p style={{ marginTop: '20px', color: '#6b7280' }}>Loading your history...</p>
          </motion.div>
        ) : filteredHistory.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              textAlign: 'center',
              padding: '80px',
              background: 'white',
              borderRadius: '24px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
            }}
          >
            <FolderOpen size={64} color="#cbd5e1" />
            <h3 style={{ marginTop: '20px', color: '#4b5563' }}>No History Found</h3>
            <p style={{ color: '#9ca3af', marginBottom: '20px' }}>You haven't made any diagnoses yet.</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/diagnosis')}
              style={{
                padding: '12px 32px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '40px',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              Start New Diagnosis
            </motion.button>
          </motion.div>
        ) : (
          <div>
            {filteredHistory.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -2 }}
                className="history-card"
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '24px',
                  marginBottom: '20px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
                  transition: 'all 0.3s ease',
                }}
              >
                <div className="history-header" style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'start',
                  flexWrap: 'wrap',
                  marginBottom: '16px',
                }}>
                  <div>
                    <h3 className="history-title" style={{ 
                      fontSize: '22px', 
                      fontWeight: 'bold',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      marginBottom: '8px',
                    }}>
                      {item.prediction?.top_disease || 'Unknown Disease'}
                    </h3>
                    <div style={{ color: '#6b7280', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <Calendar size={14} />
                      {formatDate(item.timestamp)}
                    </div>
                  </div>
                  <div className="confidence-badge" style={getConfidenceBadgeStyle(item.prediction?.confidence)}>
                    {item.prediction?.confidence}% Confidence
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <strong style={{ color: '#374151', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                    <Activity size={14} />
                    Symptoms:
                  </strong>
                  <div className="symptoms-container" style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                  }}>
                    {item.symptoms?.map((symptom, idx) => (
                      <span
                        key={idx}
                        className="symptom-tag"
                        style={{
                          background: 'linear-gradient(135deg, #e0e7ff 0%, #ede9fe 100%)',
                          color: '#5b21b6',
                          padding: '4px 14px',
                          borderRadius: '20px',
                          fontSize: '13px',
                          fontWeight: 500,
                        }}
                      >
                        {symptom}
                      </span>
                    ))}
                  </div>
                </div>

                {item.prediction?.all_predictions && item.prediction.all_predictions.length > 1 && (
                  <div>
                    <motion.button
                      onClick={() => toggleExpand(index)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#667eea',
                        fontSize: '13px',
                        fontWeight: 500,
                        padding: '8px 0',
                      }}
                    >
                      {expandedItems[index] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      {expandedItems[index] ? 'Hide' : 'View'} other possibilities
                    </motion.button>
                    
                    <AnimatePresence>
                      {expandedItems[index] && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          style={{ overflow: 'hidden', marginTop: '12px' }}
                        >
                          <div style={{
                            background: '#f9fafb',
                            borderRadius: '16px',
                            padding: '12px',
                          }}>
                            {item.prediction.all_predictions.slice(1).map((p, idx) => (
                              <div key={idx} style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                padding: '10px',
                                borderBottom: idx < item.prediction.all_predictions.length - 2 ? '1px solid #e5e7eb' : 'none',
                                flexWrap: 'wrap',
                                gap: '8px',
                              }}>
                                <span style={{ color: '#4b5563' }}>{p.disease}</span>
                                <span style={{ 
                                  fontWeight: 600,
                                  color: getConfidenceColor(parseFloat(p.confidence))
                                }}>
                                  {p.confidence}%
                                </span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                <div style={{
                  marginTop: '20px',
                  paddingTop: '16px',
                  borderTop: '1px solid #f0f0f0',
                }}>
                  <motion.button
                    className="diagnose-btn"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      navigate('/diagnosis', { state: { symptoms: item.symptoms } });
                    }}
                    style={{
                      padding: '8px 20px',
                      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '40px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: 500,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <CheckCircle2 size={14} />
                    Diagnose Again
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{
          textAlign: 'center',
          marginTop: '40px',
          padding: '20px',
          color: 'rgba(255,255,255,0.8)',
          fontSize: '14px',
        }}
      >
        <div className="footer-text" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <Heart size={14} />
          <span>© 2026 Swasthya Rakshak - AI Medical Diagnosis System</span>
          <Shield size={14} />
        </div>
      </motion.footer>
    </div>
  );
}

export default History;