import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { diagnosisService, authService } from '../services/api';

function Dashboard() {
  const [username, setUsername] = useState('');
  const [stats, setStats] = useState({ totalDiagnoses: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('username');
    setUsername(user || '');
    fetchProfile();
    fetchHistory();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await authService.getProfile();
      setStats({ totalDiagnoses: response.data.user?.diagnosis_count || 0 });
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await diagnosisService.getHistory();
      setStats(prev => ({ ...prev, recentCount: response.data.history?.length || 0 }));
    } catch (error) {
      console.error('Error fetching history:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <h1>Medical Diagnosis System</h1>
        <div>
          <span>Welcome, {username}!</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="dashboard-content">
        <h2>Dashboard</h2>
        
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Diagnoses</h3>
            <div className="stat-number">{stats.totalDiagnoses || 0}</div>
          </div>
          <div className="stat-card">
            <h3>Recent Diagnoses</h3>
            <div className="stat-number">{stats.recentCount || 0}</div>
          </div>
        </div>

        <div className="action-buttons">
          <Link to="/diagnosis" className="btn-primary">New Diagnosis</Link>
          <Link to="/history" className="btn-secondary">View History</Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;