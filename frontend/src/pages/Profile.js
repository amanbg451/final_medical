import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserRound, 
  Stethoscope, 
  History, 
  Info, 
  LogOut,
  Calendar,
  Lock,
  Key,
  Save,
  X,
  Edit,
  User,
  Mail,
  ChartLine,
  Shield,
  Heart,
  Menu,
  CheckCircle2,
  AlertCircle,
  FileText
} from 'lucide-react';
import axios from 'axios';

function Profile() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showPasswordForm, setShowPasswordForm] = useState(false);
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
        .profile-card {
          padding: 20px !important;
        }
        .stats-grid {
          grid-template-columns: 1fr !important;
        }
        .info-grid {
          grid-template-columns: 1fr !important;
          gap: 15px !important;
        }
        .form-buttons {
          flex-direction: column !important;
        }
        .form-buttons button {
          width: 100% !important;
          justify-content: center !important;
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
        .profile-card {
          padding: 15px !important;
        }
        .card-title {
          font-size: 18px !important;
        }
        .info-label {
          font-size: 12px !important;
        }
        .info-value {
          font-size: 16px !important;
        }
        .stat-number {
          font-size: 28px !important;
        }
        .footer {
          padding: 15px !important;
        }
      }
    `;
    document.head.appendChild(style);
    
    fetchUserProfile();
    
    return () => document.head.removeChild(style);
  }, []);

  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUser(response.data.user);
      setFormData({
        name: response.data.user.username || '',
        email: response.data.user.email || ''
      });
      setStats({
        totalDiagnoses: response.data.user.diagnosis_count || 0,
        memberSince: response.data.user.created_at
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        'http://localhost:5000/api/profile',
        { username: formData.name, email: formData.email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUser(response.data.user);
      localStorage.setItem('username', response.data.user.username);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      setEditing(false);
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.error || 'Update failed' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: 'error', text: 'New passwords do not match' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      return;
    }
    
    if (passwordData.newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.post(
        'http://localhost:5000/api/change-password',
        {
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage({ type: 'success', text: 'Password changed successfully!' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setShowPasswordForm(false);
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.error || 'Password change failed' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const navItems = [
    { name: 'New Diagnosis', icon: Stethoscope, path: '/diagnosis' },
    { name: 'History', icon: History, path: '/history' },
    { name: 'Profile', icon: UserRound, path: '/profile' },
    { name: 'About', icon: Info, path: '/about' },
    { name: 'Blog', icon: FileText, path: '/blog' },
  ];

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <div style={{ 
          display: 'inline-block',
          animation: 'spin 1s linear infinite',
        }}>
          <UserRound size={48} color="white" />
        </div>
      </div>
    );
  }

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
          maxWidth: '1000px',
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
            <UserRound size={48} color="white" />
          </motion.div>
          <h1
            className="hero-title"
            style={{
              fontSize: 'clamp(28px, 5vw, 48px)',
              fontWeight: 'bold',
              marginBottom: '10px',
            }}
          >
            My Profile
          </h1>
          <p className="hero-subtitle" style={{ fontSize: '18px', opacity: 0.9 }}>
            Manage your account information and preferences
          </p>
        </motion.section>

        {/* Message */}
        <AnimatePresence>
          {message.text && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{
                background: message.type === 'success' ? '#10b981' : '#ef4444',
                color: 'white',
                padding: '14px 20px',
                borderRadius: '16px',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                flexWrap: 'wrap',
              }}
            >
              {message.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
              {message.text}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Profile Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="profile-card"
          style={{
            background: 'white',
            borderRadius: '24px',
            padding: '30px',
            marginBottom: '30px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          }}
        >
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '25px',
            flexWrap: 'wrap',
            gap: '15px'
          }}>
            <h2 className="card-title" style={{ 
              fontSize: '22px', 
              fontWeight: 'bold', 
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#1f2937'
            }}>
              <User size={24} color="#667eea" />
              Personal Information
            </h2>
            {!editing && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setEditing(true)}
                style={{
                  padding: '8px 20px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '40px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: 500,
                }}
              >
                <Edit size={16} />
                Edit Profile
              </motion.button>
            )}
          </div>

          {editing ? (
            <motion.form
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleUpdateProfile}
            >
              <div style={{ marginBottom: '20px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  fontWeight: 500, 
                  color: '#4b5563',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <User size={16} />
                  Username
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '16px',
                    transition: 'all 0.3s',
                    outline: 'none',
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                  required
                />
              </div>
              <div style={{ marginBottom: '25px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  fontWeight: 500, 
                  color: '#4b5563',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <Mail size={16} />
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '16px',
                    transition: 'all 0.3s',
                    outline: 'none',
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                  required
                />
              </div>
              <div className="form-buttons" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    padding: '10px 28px',
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '40px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontWeight: 500,
                  }}
                >
                  <Save size={16} />
                  Save Changes
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setEditing(false);
                    setFormData({
                      name: user?.username || '',
                      email: user?.email || ''
                    });
                  }}
                  style={{
                    padding: '10px 28px',
                    background: '#6b7280',
                    color: 'white',
                    border: 'none',
                    borderRadius: '40px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontWeight: 500,
                  }}
                >
                  <X size={16} />
                  Cancel
                </motion.button>
              </div>
            </motion.form>
          ) : (
            <div>
              <div className="info-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '25px',
              }}>
                <div>
                  <label className="info-label" style={{ color: '#9ca3af', fontSize: '13px', fontWeight: 500, marginBottom: '5px', display: 'block' }}>
                    Username
                  </label>
                  <div className="info-value" style={{ 
                    fontSize: '18px', 
                    fontWeight: 600, 
                    color: '#1f2937',
                    padding: '8px 0',
                    borderBottom: '2px solid #e5e7eb'
                  }}>
                    {user?.username}
                  </div>
                </div>
                <div>
                  <label className="info-label" style={{ color: '#9ca3af', fontSize: '13px', fontWeight: 500, marginBottom: '5px', display: 'block' }}>
                    Email
                  </label>
                  <div className="info-value" style={{ 
                    fontSize: '18px', 
                    fontWeight: 600, 
                    color: '#1f2937',
                    padding: '8px 0',
                    borderBottom: '2px solid #e5e7eb'
                  }}>
                    {user?.email}
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="stats-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
            marginBottom: '30px',
          }}
        >
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '25px',
            textAlign: 'center',
            boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 15px',
            }}>
              <ChartLine size={28} color="white" />
            </div>
            <h3 className="stat-number" style={{ margin: 0, fontSize: '36px', fontWeight: 'bold', color: '#1f2937' }}>
              {stats.totalDiagnoses || 0}
            </h3>
            <p style={{ color: '#6b7280', marginTop: '8px' }}>Total Diagnoses</p>
          </div>
          
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '25px',
            textAlign: 'center',
            boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 15px',
            }}>
              <Calendar size={28} color="white" />
            </div>
            <h3 className="stat-number" style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>
              {formatDate(stats.memberSince)}
            </h3>
            <p style={{ color: '#6b7280', marginTop: '8px' }}>Member Since</p>
          </div>
        </motion.div>

        {/* Security Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="profile-card"
          style={{
            background: 'white',
            borderRadius: '24px',
            padding: '30px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          }}
        >
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '25px',
            flexWrap: 'wrap',
            gap: '15px'
          }}>
            <h2 className="card-title" style={{ 
              fontSize: '22px', 
              fontWeight: 'bold', 
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#1f2937'
            }}>
              <Lock size={24} color="#ef4444" />
              Security
            </h2>
            {!showPasswordForm && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowPasswordForm(true)}
                style={{
                  padding: '8px 20px',
                  background: '#ef4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '40px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: 500,
                }}
              >
                <Key size={16} />
                Change Password
              </motion.button>
            )}
          </div>

          <AnimatePresence>
            {showPasswordForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleChangePassword}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    fontWeight: 500, 
                    color: '#4b5563' 
                  }}>
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '12px',
                      fontSize: '16px',
                      transition: 'all 0.3s',
                      outline: 'none',
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#667eea'}
                    onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                    required
                  />
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    fontWeight: 500, 
                    color: '#4b5563' 
                  }}>
                    New Password
                  </label>
                  <input
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '12px',
                      fontSize: '16px',
                      transition: 'all 0.3s',
                      outline: 'none',
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#667eea'}
                    onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                    required
                  />
                </div>
                <div style={{ marginBottom: '25px' }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    fontWeight: 500, 
                    color: '#4b5563' 
                  }}>
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '12px',
                      fontSize: '16px',
                      transition: 'all 0.3s',
                      outline: 'none',
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#667eea'}
                    onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                    required
                  />
                </div>
                <div className="form-buttons" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      padding: '10px 28px',
                      background: '#ef4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '40px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontWeight: 500,
                    }}
                  >
                    <Lock size={16} />
                    Update Password
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowPasswordForm(false);
                      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                    }}
                    style={{
                      padding: '10px 28px',
                      background: '#6b7280',
                      color: 'white',
                      border: 'none',
                      borderRadius: '40px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontWeight: 500,
                    }}
                  >
                    <X size={16} />
                    Cancel
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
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

export default Profile;