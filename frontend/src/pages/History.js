import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function History() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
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
    if (confidence >= 80) return '#28a745';
    if (confidence >= 60) return '#ffc107';
    return '#dc3545';
  };

  const menuItems = [
    { name: 'Dashboard', icon: 'fas fa-tachometer-alt', path: '/diagnosis' },
    { name: 'New Diagnosis', icon: 'fas fa-stethoscope', path: '/diagnosis' },
    { name: 'History', icon: 'fas fa-history', path: '/history' },
    { name: 'Profile', icon: 'fas fa-user-circle', path: '/profile' },
    { name: 'About', icon: 'fas fa-info-circle', path: '/about' },
    { name: 'Logout', icon: 'fas fa-sign-out-alt', action: handleLogout }
  ];

  const filteredHistory = history.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'high') return item.prediction?.confidence >= 80;
    if (filter === 'medium') return item.prediction?.confidence >= 60 && item.prediction?.confidence < 80;
    if (filter === 'low') return item.prediction?.confidence < 60;
    return true;
  });

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f4f6f9' }}>
      {/* Sidebar */}
      <div style={{
        width: sidebarOpen ? '280px' : '80px',
        background: 'linear-gradient(180deg, #0d6efd 0%, #0a58ca 100%)',
        color: 'white',
        transition: 'width 0.3s ease',
        position: 'fixed',
        height: '100vh',
        overflowX: 'hidden',
        zIndex: 1000,
        boxShadow: '2px 0 10px rgba(0,0,0,0.1)'
      }}>
        {/* Logo */}
        <div style={{
          padding: '20px',
          textAlign: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.2)',
          marginBottom: '20px'
        }}>
          {sidebarOpen ? (
            <>
              <i className="fas fa-microscope" style={{ fontSize: '40px', marginBottom: '10px' }}></i>
              <h3 style={{ margin: 0, fontSize: '18px' }}>Swasthya Rakshak</h3>
              <small style={{ fontSize: '11px', opacity: 0.8 }}>AI Medical Diagnosis</small>
            </>
          ) : (
            <i className="fas fa-microscope" style={{ fontSize: '30px' }}></i>
          )}
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{
            position: 'absolute',
            right: '-12px',
            top: '20px',
            background: 'white',
            border: 'none',
            borderRadius: '50%',
            width: '24px',
            height: '24px',
            cursor: 'pointer',
            color: '#0d6efd',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
          }}
        >
          <i className={`fas fa-chevron-${sidebarOpen ? 'left' : 'right'}`} style={{ fontSize: '12px' }}></i>
        </button>

        {/* Menu Items */}
        <div style={{ padding: '0 15px' }}>
          {menuItems.map((item, index) => (
            <div
              key={index}
              onClick={item.action || (() => navigate(item.path))}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px 15px',
                marginBottom: '5px',
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                backgroundColor: window.location.pathname === item.path ? 'rgba(255,255,255,0.2)' : 'transparent'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 
                window.location.pathname === item.path ? 'rgba(255,255,255,0.2)' : 'transparent'
              }
            >
              <i className={item.icon} style={{ width: '24px', fontSize: '18px' }}></i>
              {sidebarOpen && <span style={{ marginLeft: '10px' }}>{item.name}</span>}
            </div>
          ))}
        </div>

        {/* User Info */}
        {sidebarOpen && (
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '20px',
            borderTop: '1px solid rgba(255,255,255,0.2)',
            fontSize: '12px',
            textAlign: 'center'
          }}>
            <i className="fas fa-user-circle" style={{ fontSize: '30px', marginBottom: '5px' }}></i>
            <div>{localStorage.getItem('username')}</div>
            <small style={{ opacity: 0.7 }}>Patient Portal</small>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div style={{
        marginLeft: sidebarOpen ? '280px' : '80px',
        transition: 'margin-left 0.3s ease',
        width: '100%',
        padding: '20px'
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #0d6efd 0%, #4285f4 100%)',
          borderRadius: '15px',
          padding: '30px',
          marginBottom: '30px',
          color: 'white'
        }}>
          <h1 style={{ marginBottom: '10px' }}>
            <i className="fas fa-history me-3"></i>
            Diagnosis History
          </h1>
          <p className="lead mb-0">View all your past medical diagnoses and predictions</p>
        </div>

        {/* Filter Section */}
        <div style={{
          background: 'white',
          borderRadius: '15px',
          padding: '20px',
          marginBottom: '30px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
            <div>
              <strong>Filter by Confidence:</strong>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                style={{
                  marginLeft: '15px',
                  padding: '8px 15px',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  cursor: 'pointer'
                }}
              >
                <option value="all">All Diagnoses</option>
                <option value="high">High Confidence (80%+)</option>
                <option value="medium">Medium Confidence (60-79%)</option>
                <option value="low">Low Confidence (&lt;60%)</option>
              </select>
            </div>
            <div>
              <span style={{ color: '#666' }}>
                <i className="fas fa-chart-line me-2"></i>
                Total: {filteredHistory.length} diagnoses
              </span>
            </div>
          </div>
        </div>

        {/* History List */}
        {loading ? (
          <div style={{
            textAlign: 'center',
            padding: '60px',
            background: 'white',
            borderRadius: '15px'
          }}>
            <i className="fas fa-spinner fa-spin" style={{ fontSize: '48px', color: '#0d6efd' }}></i>
            <p style={{ marginTop: '20px', color: '#666' }}>Loading your history...</p>
          </div>
        ) : filteredHistory.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px',
            background: 'white',
            borderRadius: '15px'
          }}>
            <i className="fas fa-folder-open" style={{ fontSize: '64px', color: '#ccc' }}></i>
            <h3 style={{ marginTop: '20px', color: '#666' }}>No History Found</h3>
            <p style={{ color: '#999' }}>You haven't made any diagnoses yet.</p>
            <button
              onClick={() => navigate('/diagnosis')}
              style={{
                marginTop: '20px',
                padding: '10px 30px',
                background: '#0d6efd',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Start New Diagnosis
            </button>
          </div>
        ) : (
          <div>
            {filteredHistory.map((item, index) => (
              <div
                key={index}
                style={{
                  background: 'white',
                  borderRadius: '15px',
                  padding: '20px',
                  marginBottom: '20px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                  transition: 'transform 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'start',
                  flexWrap: 'wrap',
                  marginBottom: '15px'
                }}>
                  <div>
                    <h3 style={{ color: '#0d6efd', marginBottom: '5px' }}>
                      {item.prediction?.top_disease || 'Unknown Disease'}
                    </h3>
                    <div style={{ color: '#666', fontSize: '14px' }}>
                      <i className="fas fa-calendar-alt me-2"></i>
                      {formatDate(item.timestamp)}
                    </div>
                  </div>
                  <div style={{
                    background: getConfidenceColor(item.prediction?.confidence),
                    color: 'white',
                    padding: '5px 15px',
                    borderRadius: '20px',
                    fontWeight: 'bold'
                  }}>
                    {item.prediction?.confidence}% Confidence
                  </div>
                </div>

                <div style={{ marginBottom: '15px' }}>
                  <strong style={{ color: '#555' }}>
                    <i className="fas fa-notes-medical me-2"></i>Symptoms:
                  </strong>
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginTop: '8px'
                  }}>
                    {item.symptoms?.map((symptom, idx) => (
                      <span
                        key={idx}
                        style={{
                          background: '#e7f1ff',
                          color: '#0d6efd',
                          padding: '5px 12px',
                          borderRadius: '20px',
                          fontSize: '13px'
                        }}
                      >
                        {symptom}
                      </span>
                    ))}
                  </div>
                </div>

                {item.prediction?.all_predictions && item.prediction.all_predictions.length > 1 && (
                  <details style={{ marginTop: '10px' }}>
                    <summary style={{ cursor: 'pointer', color: '#666', fontSize: '14px' }}>
                      <i className="fas fa-chart-simple me-2"></i>
                      View other possibilities
                    </summary>
                    <div style={{ marginTop: '10px', paddingLeft: '20px' }}>
                      {item.prediction.all_predictions.slice(1).map((p, idx) => (
                        <div key={idx} style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          padding: '8px',
                          borderBottom: '1px solid #eee'
                        }}>
                          <span>{p.disease}</span>
                          <span style={{ color: '#0d6efd' }}>{p.confidence}%</span>
                        </div>
                      ))}
                    </div>
                  </details>
                )}

                <div style={{
                  marginTop: '15px',
                  paddingTop: '15px',
                  borderTop: '1px solid #eee',
                  display: 'flex',
                  gap: '10px'
                }}>
                  <button
                    onClick={() => {
                      // Re-run diagnosis with same symptoms
                      navigate('/diagnosis', { state: { symptoms: item.symptoms } });
                    }}
                    style={{
                      padding: '6px 15px',
                      background: '#28a745',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '13px'
                    }}
                  >
                    <i className="fas fa-redo-alt me-1"></i> Diagnose Again
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default History;