import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { diagnosisService } from '../services/api';

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await diagnosisService.getHistory();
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

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div>
      <nav className="navbar">
        <h1>Medical Diagnosis System</h1>
        <div>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/diagnosis">New Diagnosis</Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="history-container">
        <h2>Your Diagnosis History</h2>
        
        {history.length === 0 ? (
          <p>No history yet. <Link to="/diagnosis">Start a diagnosis</Link></p>
        ) : (
          <div className="history-list">
            {history.map((item, index) => (
              <div key={index} className="history-card">
                <div className="history-date">
                  {new Date(item.timestamp).toLocaleString()}
                </div>
                <div className="history-symptoms">
                  <strong>Symptoms:</strong> {item.symptoms?.join(', ')}
                </div>
                <div className="history-disease">
                  <strong>Predicted Disease:</strong> {item.prediction?.top_disease}
                </div>
                <div className="history-confidence">
                  <strong>Confidence:</strong> {item.prediction?.confidence}%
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