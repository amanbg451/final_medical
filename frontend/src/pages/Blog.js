import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserRound, 
  Stethoscope, 
  History, 
  Info, 
  LogOut,
  Heart,
  Shield,
  Menu,
  X,
  Mail,
  AlertTriangle,
  Lightbulb,
  Star,
  HeartPulse,
  Flag,
  Utensils,
  Bed,
  Brain,
  UserCheck,
  Keyboard,
  Search,
  ClipboardList,
  GraduationCap,
  Target
} from 'lucide-react';

function Blog() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
          padding: 40px 20px !important;
        }
        .hero-title {
          font-size: clamp(28px, 4vw, 42px) !important;
        }
        .hero-subtitle {
          font-size: 16px !important;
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
        .hero-section {
          padding: 30px 20px !important;
          margin-bottom: 30px !important;
        }
        .hero-icon svg {
          width: 48px !important;
          height: 48px !important;
        }
        .hero-title {
          font-size: 24px !important;
        }
        .hero-subtitle {
          font-size: 14px !important;
        }
        .hero-description {
          font-size: 13px !important;
        }
        .section-header {
          padding: 12px 20px !important;
        }
        .section-header h3 {
          font-size: 18px !important;
        }
        .section-header svg {
          width: 20px !important;
          height: 20px !important;
        }
        .section-content {
          padding: 20px !important;
        }
        .section-content p {
          font-size: 14px !important;
        }
        .solution-grid {
          grid-template-columns: 1fr !important;
        }
        .features-grid {
          grid-template-columns: 1fr !important;
        }
        .advice-grid {
          grid-template-columns: 1fr !important;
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
          width: 36px !important;
          height: 36px !important;
        }
        .hero-title {
          font-size: 20px !important;
        }
        .hero-subtitle {
          font-size: 12px !important;
        }
        .hero-description {
          font-size: 12px !important;
        }
        .section-header {
          padding: 10px 15px !important;
        }
        .section-header h3 {
          font-size: 16px !important;
        }
        .section-content {
          padding: 15px !important;
        }
        .section-content p {
          font-size: 13px !important;
        }
        .solution-card {
          padding: 15px !important;
        }
        .solution-card h5 {
          font-size: 15px !important;
        }
        .solution-card p {
          font-size: 12px !important;
        }
        .feature-card {
          padding: 15px !important;
        }
        .feature-icon {
          width: 50px !important;
          height: 50px !important;
        }
        .feature-icon svg {
          width: 24px !important;
          height: 24px !important;
        }
        .feature-card h5 {
          font-size: 15px !important;
        }
        .feature-card p {
          font-size: 12px !important;
        }
        .advice-card {
          padding: 15px !important;
        }
        .advice-card h6 {
          font-size: 14px !important;
        }
        .advice-card p {
          font-size: 12px !important;
        }
        .important-note {
          padding: 12px 15px !important;
          font-size: 12px !important;
        }
        .footer {
          padding: 15px !important;
        }
      }
    `;
    document.head.appendChild(style);
    
    return () => document.head.removeChild(style);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  const navItems = [
    { name: 'New Diagnosis', icon: Stethoscope, path: '/diagnosis' },
    { name: 'History', icon: History, path: '/history' },
    { name: 'Profile', icon: UserRound, path: '/profile' },
    { name: 'About', icon: Info, path: '/about' },
    { name: 'Blog', icon: ClipboardList, path: '/blog' },
  ];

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
            padding: '60px 40px',
            marginBottom: '40px',
            textAlign: 'center',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        >
          <motion.div
            className="hero-icon"
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ display: 'inline-block', marginBottom: '20px' }}
          >
            <ClipboardList size={64} color="white" />
          </motion.div>
          <h1
            className="hero-title"
            style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              fontWeight: 'bold',
              marginBottom: '15px',
            }}
          >
            Building a Symptom-Based Disease Diagnosis Web App
          </h1>
          <p className="hero-subtitle" style={{ fontSize: '20px', opacity: 0.95, maxWidth: '800px', margin: '0 auto' }}>
            Leveraging Flask and Machine Learning for Intelligent Healthcare Solutions
          </p>
          <p className="hero-description" style={{ fontSize: '16px', opacity: 0.8, maxWidth: '700px', margin: '20px auto 0' }}>
            In the age of technology and information, access to accurate and timely healthcare is more critical than ever. 
            With the increasing importance of remote healthcare solutions, we embarked on a journey to develop a symptom-based 
            disease diagnosis web application.
          </p>
        </motion.section>

        {/* The Problem Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '20px',
            marginBottom: '30px',
            overflow: 'hidden',
          }}
        >
          <div className="section-header" style={{
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            padding: '15px 25px',
            color: 'white',
          }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <AlertTriangle size={24} />
              The Problem
            </h3>
          </div>
          <div className="section-content" style={{ padding: '25px' }}>
            <p style={{ color: '#4b5563', lineHeight: '1.6', margin: 0 }}>
              The project began with recognizing a common issue: people often experience symptoms and want quick answers 
              about their health concerns. It can be challenging to differentiate between various diseases, especially when 
              symptoms overlap. Our goal was to provide a convenient solution for users to input their symptoms and receive 
              potential diagnoses.
            </p>
          </div>
        </motion.div>

        {/* The Solution Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '20px',
            marginBottom: '30px',
            overflow: 'hidden',
          }}
        >
          <div className="section-header" style={{
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            padding: '15px 25px',
            color: 'white',
          }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <Lightbulb size={24} />
              The Solution
            </h3>
          </div>
          <div className="section-content" style={{ padding: '25px' }}>
            <p style={{ color: '#4b5563', lineHeight: '1.6', marginBottom: '20px' }}>
              We developed a web app that allows users to enter a list of symptoms they are experiencing. The app then uses 
              a pre-trained Support Vector Classifier (SVM) model to predict the most likely disease based on the provided symptoms.
            </p>
            <div className="solution-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
            }}>
              <div className="solution-card" style={{
                background: '#f9fafb',
                padding: '20px',
                borderRadius: '16px',
                borderLeft: '4px solid #667eea',
              }}>
                <Keyboard size={24} color="#667eea" style={{ marginBottom: '10px' }} />
                <h5 style={{ margin: '0 0 10px 0', color: '#1f2937' }}>Symptom Input</h5>
                <p style={{ color: '#6b7280', margin: 0, fontSize: '14px' }}>
                  Users enter their symptoms through a user-friendly interface. The web app supports a wide range of symptoms, 
                  making it versatile for different scenarios.
                </p>
              </div>
              <div className="solution-card" style={{
                background: '#f9fafb',
                padding: '20px',
                borderRadius: '16px',
                borderLeft: '4px solid #10b981',
              }}>
                <Brain size={24} color="#10b981" style={{ marginBottom: '10px' }} />
                <h5 style={{ margin: '0 0 10px 0', color: '#1f2937' }}>Machine Learning Model</h5>
                <p style={{ color: '#6b7280', margin: 0, fontSize: '14px' }}>
                  We trained a Support Vector Classifier (SVM) using a dataset containing symptoms and corresponding diseases. 
                  The model is capable of predicting diseases based on input symptoms.
                </p>
              </div>
              <div className="solution-card" style={{
                background: '#f9fafb',
                padding: '20px',
                borderRadius: '16px',
                borderLeft: '4px solid #3b82f6',
              }}>
                <Search size={24} color="#3b82f6" style={{ marginBottom: '10px' }} />
                <h5 style={{ margin: '0 0 10px 0', color: '#1f2937' }}>Prediction</h5>
                <p style={{ color: '#6b7280', margin: 0, fontSize: '14px' }}>
                  The app uses the model to predict the most likely disease, providing users with instant information about 
                  potential health concerns.
                </p>
              </div>
              <div className="solution-card" style={{
                background: '#f9fafb',
                padding: '20px',
                borderRadius: '16px',
                borderLeft: '4px solid #8b5cf6',
              }}>
                <Info size={24} color="#8b5cf6" style={{ marginBottom: '10px' }} />
                <h5 style={{ margin: '0 0 10px 0', color: '#1f2937' }}>Additional Information</h5>
                <p style={{ color: '#6b7280', margin: 0, fontSize: '14px' }}>
                  To enhance user experience, the app also provides additional information about the predicted disease. 
                  This includes a description of the disease, recommended precautions, medications, dietary advice, and workout tips.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Key Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '20px',
            marginBottom: '30px',
            overflow: 'hidden',
          }}
        >
          <div className="section-header" style={{
            background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            padding: '15px 25px',
            color: 'white',
          }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <Star size={24} />
              Key Features
            </h3>
          </div>
          <div className="section-content" style={{ padding: '25px' }}>
            <div className="features-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '25px',
            }}>
              <div className="feature-card" style={{ textAlign: 'center' }}>
                <div className="feature-icon" style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 15px',
                }}>
                  <UserRound size={28} color="white" />
                </div>
                <h5 style={{ color: '#1f2937', marginBottom: '10px' }}>User-Friendly Interface</h5>
                <p style={{ color: '#6b7280', fontSize: '14px' }}>
                  The web app boasts an intuitive and easy-to-navigate interface, ensuring that users can input their symptoms without any hassle.
                </p>
              </div>
              <div className="feature-card" style={{ textAlign: 'center' }}>
                <div className="feature-icon" style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 15px',
                }}>
                  <Target size={28} color="white" />
                </div>
                <h5 style={{ color: '#1f2937', marginBottom: '10px' }}>Accurate Predictions</h5>
                <p style={{ color: '#6b7280', fontSize: '14px' }}>
                  Leveraging machine learning, our model provides accurate disease predictions based on the symptoms provided by the user.
                </p>
              </div>
              <div className="feature-card" style={{ textAlign: 'center' }}>
                <div className="feature-icon" style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 15px',
                }}>
                  <ClipboardList size={28} color="white" />
                </div>
                <h5 style={{ color: '#1f2937', marginBottom: '10px' }}>Comprehensive Information</h5>
                <p style={{ color: '#6b7280', fontSize: '14px' }}>
                  In addition to predictions, the app offers comprehensive information about the predicted disease, including descriptions, 
                  precautions, medications, diet recommendations, and workout tips.
                </p>
              </div>
              <div className="feature-card" style={{ textAlign: 'center' }}>
                <div className="feature-icon" style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 15px',
                }}>
                  <GraduationCap size={28} color="white" />
                </div>
                <h5 style={{ color: '#1f2937', marginBottom: '10px' }}>Educational Content</h5>
                <p style={{ color: '#6b7280', fontSize: '14px' }}>
                  To empower users with knowledge, the app includes informative blog posts about various health topics.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* General Health Advice Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '20px',
            marginBottom: '30px',
            overflow: 'hidden',
          }}
        >
          <div className="section-header" style={{
            background: 'linear-gradient(135deg, #ec489a 0%, #be185d 100%)',
            padding: '15px 25px',
            color: 'white',
          }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <HeartPulse size={24} />
              General Health Advice
            </h3>
          </div>
          <div className="section-content" style={{ padding: '25px' }}>
            <p style={{ color: '#4b5563', marginBottom: '25px' }}>
              Maintaining good health is essential for preventing diseases and living a fulfilling life. Here are some general health tips to keep you well:
            </p>
            <div className="advice-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
            }}>
              <div className="advice-card" style={{
                background: '#f9fafb',
                padding: '20px',
                borderRadius: '16px',
              }}>
                <Utensils size={24} color="#667eea" style={{ marginBottom: '10px' }} />
                <h6 style={{ margin: '0 0 10px 0', color: '#1f2937' }}>Balanced Diet</h6>
                <p style={{ color: '#6b7280', margin: 0, fontSize: '14px' }}>
                  Eat a variety of fruits, vegetables, whole grains, and lean proteins. Maintain proper portion control and stay hydrated throughout the day.
                </p>
              </div>
              <div className="advice-card" style={{
                background: '#f9fafb',
                padding: '20px',
                borderRadius: '16px',
              }}>
                <Bed size={24} color="#10b981" style={{ marginBottom: '10px' }} />
                <h6 style={{ margin: '0 0 10px 0', color: '#1f2937' }}>Adequate Sleep</h6>
                <p style={{ color: '#6b7280', margin: 0, fontSize: '14px' }}>
                  Aim for 7-9 hours of quality sleep per night. Establish a regular sleep schedule and create a comfortable sleep environment.
                </p>
              </div>
              <div className="advice-card" style={{
                background: '#f9fafb',
                padding: '20px',
                borderRadius: '16px',
              }}>
                <Brain size={24} color="#f59e0b" style={{ marginBottom: '10px' }} />
                <h6 style={{ margin: '0 0 10px 0', color: '#1f2937' }}>Mental Health</h6>
                <p style={{ color: '#6b7280', margin: 0, fontSize: '14px' }}>
                  Practice stress management techniques like meditation, deep breathing, or hobbies. Seek professional help when needed for mental health concerns.
                </p>
              </div>
              <div className="advice-card" style={{
                background: '#f9fafb',
                padding: '20px',
                borderRadius: '16px',
              }}>
                <UserCheck size={24} color="#ef4444" style={{ marginBottom: '10px' }} />
                <h6 style={{ margin: '0 0 10px 0', color: '#1f2937' }}>Regular Check-ups</h6>
                <p style={{ color: '#6b7280', margin: 0, fontSize: '14px' }}>
                  Schedule regular health screenings and visits with healthcare providers. Early detection and prevention are key to maintaining good health.
                </p>
              </div>
            </div>
            <div className="important-note" style={{
              marginTop: '25px',
              padding: '15px 20px',
              background: '#e0e7ff',
              borderRadius: '12px',
              borderLeft: '4px solid #667eea',
            }}>
              <Info size={18} color="#667eea" style={{ display: 'inline', marginRight: '10px' }} />
              <strong style={{ color: '#1e1b4b' }}>Important:</strong>
              <span style={{ color: '#4b5563' }}> This is general health information and not a substitute for professional medical advice. Always consult with qualified healthcare providers for personalized recommendations.</span>
            </div>
          </div>
        </motion.div>

        {/* Conclusion Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '20px',
            marginBottom: '30px',
            overflow: 'hidden',
          }}
        >
          <div className="section-header" style={{
            background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
            padding: '15px 25px',
            color: 'white',
          }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <Flag size={24} />
              Conclusion
            </h3>
          </div>
          <div className="section-content" style={{ padding: '25px' }}>
            <p style={{ color: '#4b5563', lineHeight: '1.6', marginBottom: '15px' }}>
              Our Symptom-Based Disease Diagnosis Web App brings the power of machine learning and healthcare information to the fingertips of users. 
              It serves as a valuable resource for individuals looking to gain insights into their health conditions quickly and conveniently. 
              By combining technology and healthcare, we aim to make healthcare more accessible and user-centric.
            </p>
            <p style={{ color: '#4b5563', lineHeight: '1.6', marginBottom: 0 }}>
              In an era where remote healthcare solutions are gaining prominence, this project represents a significant step forward in providing 
              accessible and reliable healthcare information to the masses. We hope that this project will contribute to better health awareness 
              and ultimately improve the well-being of individuals worldwide.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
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

export default Blog;