import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function About() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  const menuItems = [
    { name: 'Dashboard', icon: 'fas fa-tachometer-alt', path: '/diagnosis' },
    { name: 'New Diagnosis', icon: 'fas fa-stethoscope', path: '/diagnosis' },
    { name: 'History', icon: 'fas fa-history', path: '/history' },
    { name: 'Profile', icon: 'fas fa-user-circle', path: '/profile' },
    { name: 'About', icon: 'fas fa-info-circle', path: '/about' },
    { name: 'Logout', icon: 'fas fa-sign-out-alt', action: handleLogout }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)' }}>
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
        {/* Hero Section */}
        <section style={{
          background: 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)',
          padding: '80px 0',
          textAlign: 'center',
          borderRadius: '15px',
          marginBottom: '40px'
        }}>
          <div className="container">
            <h1 style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              color: '#ecf0f1'
            }}>About Swasthya Rakshak</h1>
            <p style={{
              fontSize: '1.5rem',
              margin: '20px 0',
              color: '#ecf0f1'
            }}>Empowering Health Through AI: Your Intelligent Health Companion</p>
            <button 
              onClick={() => navigate('/diagnosis')}
              style={{
                background: 'linear-gradient(90deg, #3498db 0%, #2980b9 100%)',
                border: 'none',
                borderRadius: '25px',
                padding: '15px 30px',
                fontSize: '1.2rem',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              Get Started
            </button>
          </div>
        </section>

        {/* Features Section */}
        <div style={{ marginBottom: '60px' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '40px', color: '#ecf0f1' }}>Our Key Features</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)',
              border: '1px solid #5dade2',
              borderRadius: '15px',
              padding: '30px',
              textAlign: 'center',
              color: '#ecf0f1'
            }}>
              <i className="fas fa-brain" style={{ fontSize: '3rem', color: '#3498db', marginBottom: '20px' }}></i>
              <h5>AI-Powered Diagnosis</h5>
              <p>Utilizing advanced machine learning models trained on extensive medical datasets to predict diseases based on symptoms.</p>
            </div>
            <div style={{
              background: 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)',
              border: '1px solid #5dade2',
              borderRadius: '15px',
              padding: '30px',
              textAlign: 'center',
              color: '#ecf0f1'
            }}>
              <i className="fas fa-microphone" style={{ fontSize: '3rem', color: '#3498db', marginBottom: '20px' }}></i>
              <h5>Voice Recognition</h5>
              <p>Seamlessly input symptoms using speech recognition technology for a hands-free experience.</p>
            </div>
            <div style={{
              background: 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)',
              border: '1px solid #5dade2',
              borderRadius: '15px',
              padding: '30px',
              textAlign: 'center',
              color: '#ecf0f1'
            }}>
              <i className="fas fa-database" style={{ fontSize: '3rem', color: '#3498db', marginBottom: '20px' }}></i>
              <h5>Comprehensive Datasets</h5>
              <p>Backed by rich datasets including symptoms, medications, diets, and general advices for holistic health advice.</p>
            </div>
          </div>
        </div>

        {/* How It Works Section */}
        <div style={{ marginBottom: '60px' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '40px', color: '#ecf0f1' }}>How It Works</h2>
          <div style={{ borderRadius: '10px', overflow: 'hidden' }}>
            <div style={{ background: '#34495e', border: '1px solid #5dade2', marginBottom: '10px', borderRadius: '8px' }}>
              <button style={{
                width: '100%',
                padding: '15px 20px',
                textAlign: 'left',
                background: 'linear-gradient(90deg, #34495e 0%, #2c3e50 100%)',
                color: '#ecf0f1',
                border: 'none',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                borderRadius: '8px'
              }}>
                <i className="fas fa-user-md me-2"></i> Step 1: Input Your Symptoms
              </button>
              <div style={{ padding: '20px', color: '#ecf0f1' }}>
                Describe your symptoms through text input or voice recognition. Our intelligent system provides real-time suggestions to help you articulate accurately.
              </div>
            </div>
            <div style={{ background: '#34495e', border: '1px solid #5dade2', marginBottom: '10px', borderRadius: '8px' }}>
              <button style={{
                width: '100%',
                padding: '15px 20px',
                textAlign: 'left',
                background: 'linear-gradient(90deg, #34495e 0%, #2c3e50 100%)',
                color: '#ecf0f1',
                border: 'none',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                borderRadius: '8px'
              }}>
                <i className="fas fa-cogs me-2"></i> Step 2: AI Analysis
              </button>
              <div style={{ padding: '20px', color: '#ecf0f1' }}>
                Our machine learning model processes your input against a vast database of medical knowledge to generate potential diagnoses.
              </div>
            </div>
            <div style={{ background: '#34495e', border: '1px solid #5dade2', borderRadius: '8px' }}>
              <button style={{
                width: '100%',
                padding: '15px 20px',
                textAlign: 'left',
                background: 'linear-gradient(90deg, #34495e 0%, #2c3e50 100%)',
                color: '#ecf0f1',
                border: 'none',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                borderRadius: '8px'
              }}>
                <i className="fas fa-clipboard-list me-2"></i> Step 3: Receive Comprehensive Advice
              </button>
              <div style={{ padding: '20px', color: '#ecf0f1' }}>
                Get detailed information including disease descriptions, precautions, medications, dietary recommendations, and workout tips tailored to your health needs.
              </div>
            </div>
          </div>
        </div>

        {/* Our Story Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '60px' }}>
          <div>
            <h2 style={{ color: '#ecf0f1' }}>Our Vision</h2>
            <p style={{ color: '#ecf0f1' }}>We envision a world where access to healthcare information is not just a luxury but a fundamental right. Our journey began with a simple yet powerful idea: to empower individuals with the knowledge and tools they need to take control of their health.</p>
          </div>
          <div>
            <h2 style={{ color: '#ecf0f1' }}>Our Mission</h2>
            <p style={{ color: '#ecf0f1' }}>At Swasthya Rakshak, our mission is to provide you with a seamless and intuitive platform that leverages the power of artificial intelligence and machine learning. We want to assist you in identifying potential health concerns based on your reported symptoms, all while offering a wealth of educational resources to enhance your health literacy.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;