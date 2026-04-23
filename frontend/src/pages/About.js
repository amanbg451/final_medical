import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserRound, 
  Stethoscope, 
  History, 
  Info, 
  LogOut,
  Brain,
  Mic,
  Database,
  User,
  Settings,
  ClipboardList,
  Eye,
  Target,
  Heart,
  Shield,
  Menu,
  X,
  ChevronRight,
  FileText
} from 'lucide-react';

function About() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedSteps, setExpandedSteps] = useState({});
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
        .features-grid {
          gap: 20px !important;
        }
        .feature-card {
          padding: 25px !important;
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
        .section-title {
          font-size: 24px !important;
          margin-bottom: 30px !important;
        }
        .features-grid {
          grid-template-columns: 1fr !important;
          gap: 20px !important;
        }
        .feature-card {
          padding: 20px !important;
        }
        .feature-icon {
          width: 60px !important;
          height: 60px !important;
        }
        .feature-icon svg {
          width: 28px !important;
          height: 28px !important;
        }
        .feature-title {
          font-size: 18px !important;
        }
        .steps-container {
          gap: 12px !important;
        }
        .step-header {
          padding: 15px 20px !important;
        }
        .step-icon {
          width: 40px !important;
          height: 40px !important;
        }
        .step-icon svg {
          width: 20px !important;
          height: 20px !important;
        }
        .step-title {
          font-size: 16px !important;
        }
        .step-number {
          font-size: 12px !important;
        }
        .step-content {
          padding: 0 20px 20px 70px !important;
        }
        .vision-mission-grid {
          grid-template-columns: 1fr !important;
          gap: 20px !important;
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
        .get-started-btn {
          padding: 10px 24px !important;
          font-size: 14px !important;
        }
        .section-title {
          font-size: 20px !important;
          margin-bottom: 20px !important;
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
        .feature-title {
          font-size: 16px !important;
        }
        .feature-description {
          font-size: 13px !important;
        }
        .step-header {
          padding: 12px 15px !important;
        }
        .step-icon {
          width: 36px !important;
          height: 36px !important;
        }
        .step-title {
          font-size: 14px !important;
        }
        .step-number {
          font-size: 10px !important;
        }
        .step-content {
          padding: 0 15px 15px 55px !important;
          font-size: 13px !important;
        }
        .vision-card {
          padding: 20px !important;
        }
        .vision-icon {
          width: 50px !important;
          height: 50px !important;
        }
        .vision-title {
          font-size: 20px !important;
        }
        .vision-text {
          font-size: 13px !important;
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

  const toggleStep = (step) => {
    setExpandedSteps(prev => ({
      ...prev,
      [step]: !prev[step]
    }));
  };

  const navItems = [
    { name: 'New Diagnosis', icon: Stethoscope, path: '/diagnosis' },
    { name: 'History', icon: History, path: '/history' },
    { name: 'Profile', icon: UserRound, path: '/profile' },
    { name: 'About', icon: Info, path: '/about' },
    { name: 'Blog', icon: FileText, path: '/blog' },
  ];

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Diagnosis',
      description: 'Utilizing advanced machine learning models trained on extensive medical datasets to predict diseases based on symptoms.',
      color: '#667eea'
    },
    {
      icon: Mic,
      title: 'Voice Recognition',
      description: 'Seamlessly input symptoms using speech recognition technology for a hands-free experience.',
      color: '#10b981'
    },
    {
      icon: Database,
      title: 'Comprehensive Datasets',
      description: 'Backed by rich datasets including symptoms, medications, diets, and general advices for holistic health advice.',
      color: '#f59e0b'
    }
  ];

 const steps = [
  {
    icon: User,
    title: 'Input Your Symptoms',
    description: 'Describe your symptoms through text input or voice recognition. Our intelligent system provides real-time suggestions to help you articulate accurately.',
    color: '#667eea'
  },
  {
    icon: Settings,
    title: 'AI Analysis',
    description: 'Our machine learning model processes your input against a vast database of medical knowledge to generate potential diagnoses.',
    color: '#10b981'
  },
  {
    icon: ClipboardList,
    title: 'Receive Comprehensive Advice',
    description: 'Get detailed information including disease descriptions, precautions, medications, dietary recommendations, and workout tips tailored to your health needs.',
    color: '#f59e0b'
  }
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
            marginBottom: '50px',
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
            <Brain size={64} color="white" />
          </motion.div>
          <h1
            className="hero-title"
            style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              fontWeight: 'bold',
              marginBottom: '15px',
            }}
          >
            About Swasthya Rakshak
          </h1>
          <p className="hero-subtitle" style={{ fontSize: '20px', opacity: 0.95, maxWidth: '700px', margin: '0 auto' }}>
            Empowering Health Through AI: Your Intelligent Health Companion
          </p>
          <motion.button
            className="get-started-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/diagnosis')}
            style={{
              marginTop: '30px',
              padding: '14px 32px',
              background: 'white',
              color: '#667eea',
              border: 'none',
              borderRadius: '50px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            }}
          >
            Get Started
          </motion.button>
        </motion.section>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ marginBottom: '60px' }}
        >
          <h2 className="section-title" style={{ 
            textAlign: 'center', 
            marginBottom: '40px', 
            color: 'white',
            fontSize: '32px',
            fontWeight: 'bold'
          }}>
            Our Key Features
          </h2>
          <div className="features-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '30px' 
          }}>
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="feature-card"
                  style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    borderRadius: '20px',
                    padding: '30px',
                    textAlign: 'center',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  }}
                >
                  <div
                    className="feature-icon"
                    style={{
                      width: '70px',
                      height: '70px',
                      background: `linear-gradient(135deg, ${feature.color} 0%, ${feature.color}cc 100%)`,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 20px',
                    }}
                  >
                    <Icon size={32} color="white" />
                  </div>
                  <h3 className="feature-title" style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '15px', color: '#1f2937' }}>
                    {feature.title}
                  </h3>
                  <p className="feature-description" style={{ color: '#6b7280', lineHeight: '1.6' }}>
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* How It Works Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{ marginBottom: '60px' }}
        >
          <h2 className="section-title" style={{ 
            textAlign: 'center', 
            marginBottom: '40px', 
            color: 'white',
            fontSize: '32px',
            fontWeight: 'bold'
          }}>
            How It Works
          </h2>
          <div className="steps-container" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isExpanded = expandedSteps[index];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    borderRadius: '16px',
                    overflow: 'hidden',
                  }}
                >
                  <motion.button
                    onClick={() => toggleStep(index)}
                    whileHover={{ backgroundColor: '#f9fafb' }}
                    className="step-header"
                    style={{
                      width: '100%',
                      padding: '20px 25px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '15px',
                      background: 'white',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div
                      className="step-icon"
                      style={{
                        width: '48px',
                        height: '48px',
                        background: `linear-gradient(135deg, ${step.color} 0%, ${step.color}cc 100%)`,
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={24} color="white" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                        <span className="step-number" style={{ 
                          fontSize: '14px', 
                          fontWeight: 'bold', 
                          color: step.color 
                        }}>
                          Step {index + 1}
                        </span>
                        <h3 className="step-title" style={{ 
                          fontSize: '18px', 
                          fontWeight: 'bold', 
                          margin: 0,
                          color: '#1f2937'
                        }}>
                          {step.title}
                        </h3>
                      </div>
                    </div>
                    <ChevronRight 
                      size={20} 
                      style={{ 
                        transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s',
                        color: '#9ca3af'
                      }} 
                    />
                  </motion.button>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="step-content"
                        style={{
                          padding: '0 25px 25px 88px',
                          color: '#6b7280',
                          lineHeight: '1.6',
                          borderTop: '1px solid #f0f0f0',
                        }}
                      >
                        {step.description}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Vision & Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="vision-mission-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '30px',
            marginBottom: '60px',
          }}
        >
          <motion.div
            whileHover={{ y: -5 }}
            className="vision-card"
            style={{
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '20px',
              padding: '30px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            }}
          >
            <div
              className="vision-icon"
              style={{
                width: '60px',
                height: '60px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
              }}
            >
              <Eye size={28} color="white" />
            </div>
            <h3 className="vision-title" style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '15px', color: '#1f2937' }}>
              Our Vision
            </h3>
            <p className="vision-text" style={{ color: '#6b7280', lineHeight: '1.6' }}>
              We envision a world where access to healthcare information is not just a luxury but a fundamental right. 
              Our journey began with a simple yet powerful idea: to empower individuals with the knowledge and tools 
              they need to take control of their health.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="vision-card"
            style={{
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '20px',
              padding: '30px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            }}
          >
            <div
              className="vision-icon"
              style={{
                width: '60px',
                height: '60px',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
              }}
            >
              <Target size={28} color="white" />
            </div>
            <h3 className="vision-title" style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '15px', color: '#1f2937' }}>
              Our Mission
            </h3>
            <p className="vision-text" style={{ color: '#6b7280', lineHeight: '1.6' }}>
              At Swasthya Rakshak, our mission is to provide you with a seamless and intuitive platform that leverages 
              the power of artificial intelligence and machine learning. We want to assist you in identifying potential 
              health concerns based on your reported symptoms.
            </p>
          </motion.div>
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

export default About;