import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function DiagnosisPage() {
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [symptomText, setSymptomText] = useState('');
  const [selectedSymptom, setSelectedSymptom] = useState('');
  const [severity, setSeverity] = useState('2');
  const [duration, setDuration] = useState('1');
  const [allSymptoms, setAllSymptoms] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const symptomsList = [
      'fever', 'cough', 'headache', 'fatigue', 'nausea', 
      'chest pain', 'shortness of breath', 'dizziness', 
      'sore throat', 'body ache', 'runny nose', 'vomiting'
    ];
    setAllSymptoms(symptomsList);
    if (symptomsList.length > 0) setSelectedSymptom(symptomsList[0]);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  const addCurrentSymptom = () => {
    if (!selectedSymptom) {
      alert('Please select a symptom first');
      return;
    }

    const newEntry = `${selectedSymptom}:${severity}:${duration}`;
    const newText = symptomText ? symptomText + '\n' + newEntry : newEntry;
    setSymptomText(newText);
    setSeverity('2');
    setDuration('1');
  };

  const clearAllSymptoms = () => {
    if (window.confirm('Clear all symptoms?')) {
      setSymptomText('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!symptomText.trim()) {
      alert('Please add at least one symptom');
      return;
    }
    if (!age) {
      alert('Please enter age');
      return;
    }
    if (!gender) {
      alert('Please select gender');
      return;
    }

    setLoading(true);
    
    const symptomLines = symptomText.split('\n');
    const symptomList = symptomLines.map(line => {
      const parts = line.split(':');
      return parts[0];
    });

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        'http://localhost:5000/api/predict',
        {
          symptoms: symptomList,
          age: parseInt(age),
          gender: gender
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      setPrediction(response.data.prediction);
    } catch (error) {
      console.error('Prediction error:', error);
      alert('Error making prediction. Please make sure Flask backend is running on port 5000');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Navigation Bar */}
      <nav style={{
        background: 'white',
        padding: '15px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ color: '#0d6efd', margin: 0 }}>
          <i className="fas fa-microscope" style={{ marginRight: '10px' }}></i>
          Swasthya Rakshak
        </h1>
        <div>
          <span style={{ marginRight: '15px', color: '#666' }}>
            Welcome, {localStorage.getItem('username')}
          </span>
          <button 
            onClick={handleLogout}
            style={{
              padding: '8px 20px',
              background: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div style={{
        textAlign: 'center',
        padding: '60px 20px',
        background: 'rgba(13,110,253,0.08)'
      }}>
        <i className="fas fa-microscope" style={{ fontSize: '60px', color: '#0d6efd', marginBottom: '20px' }}></i>
        <h1 style={{
          fontSize: 'clamp(2.5rem, 6vw, 4rem)',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #0d6efd 0%, #4285f4 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '15px'
        }}>AI Medical Diagnosis</h1>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>Enter symptoms for instant professional analysis powered by machine learning</p>
      </div>

      {/* Main Form */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', marginBottom: '50px' }}>
        <div style={{
          background: 'white',
          borderRadius: '20px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          overflow: 'hidden'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #0d6efd 0%, #4285f4 100%)',
            color: 'white',
            padding: '2.5rem',
            textAlign: 'center'
          }}>
            <h2 style={{ marginBottom: '10px' }}>
              <i className="fas fa-user-md" style={{ marginRight: '15px' }}></i>
              Patient Assessment
            </h2>
            <p>Complete the form below for comprehensive analysis</p>
          </div>
          
          <div style={{ padding: '40px' }}>
            <form onSubmit={handleSubmit}>
              {/* Patient Info */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
                    <i className="fas fa-calendar-days" style={{ marginRight: '8px', color: '#0d6efd' }}></i>
                    Patient Age
                  </label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Enter age"
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid #e0e0e0',
                      borderRadius: '10px',
                      fontSize: '16px'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
                    <i className="fas fa-venus-mars" style={{ marginRight: '8px', color: '#dc3545' }}></i>
                    Gender
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid #e0e0e0',
                      borderRadius: '10px',
                      fontSize: '16px'
                    }}
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              {/* Symptom Selector */}
              <div style={{ marginBottom: '30px' }}>
                <h4 style={{ marginBottom: '20px', paddingBottom: '10px', borderBottom: '2px solid #0d6efd' }}>
                  <i className="fas fa-notes-medical" style={{ marginRight: '8px', color: '#28a745' }}></i>
                  Symptom Assessment Tool
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: '15px', alignItems: 'end' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px' }}>Select Symptom</label>
                    <select
                      value={selectedSymptom}
                      onChange={(e) => setSelectedSymptom(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px',
                        border: '2px solid #e0e0e0',
                        borderRadius: '10px'
                      }}
                    >
                      {allSymptoms.map((s, idx) => (
                        <option key={idx} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px' }}>Severity</label>
                    <select
                      value={severity}
                      onChange={(e) => setSeverity(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px',
                        border: '2px solid #e0e0e0',
                        borderRadius: '10px'
                      }}
                    >
                      <option value="1">Mild (1)</option>
                      <option value="2">Moderate (2)</option>
                      <option value="3">Severe (3)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px' }}>Duration (Days)</label>
                    <input
                      type="number"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      min="1"
                      max="30"
                      style={{
                        width: '100%',
                        padding: '10px',
                        border: '2px solid #e0e0e0',
                        borderRadius: '10px'
                      }}
                    />
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={addCurrentSymptom}
                      style={{
                        width: '100%',
                        padding: '10px',
                        background: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '10px',
                        cursor: 'pointer'
                      }}
                    >
                      <i className="fas fa-plus"></i> Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Symptoms Summary */}
              <div style={{ marginBottom: '30px' }}>
                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
                  <i className="fas fa-list-check" style={{ marginRight: '8px', color: '#17a2b8' }}></i>
                  Symptoms Summary
                </label>
                <textarea
                  value={symptomText}
                  readOnly
                  rows="6"
                  placeholder="Your symptoms will appear here automatically"
                  style={{
                    width: '100%',
                    padding: '15px',
                    border: '3px dashed #adb5bd',
                    borderRadius: '15px',
                    fontFamily: 'monospace',
                    fontSize: '14px',
                    background: '#f8f9fa'
                  }}
                />
                {symptomText && (
                  <button
                    type="button"
                    onClick={clearAllSymptoms}
                    style={{
                      marginTop: '10px',
                      padding: '8px 20px',
                      background: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    <i className="fas fa-trash"></i> Clear All Symptoms
                  </button>
                )}
              </div>

              {/* Submit Button */}
              <div style={{ textAlign: 'center' }}>
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    padding: '15px 50px',
                    background: 'linear-gradient(135deg, #0d6efd 0%, #4285f4 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '30px',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    opacity: loading ? 0.7 : 1
                  }}
                >
                  <i className="fas fa-brain-circuit" style={{ marginRight: '10px' }}></i>
                  {loading ? 'Analyzing...' : 'Generate Professional Diagnosis'}
                </button>
                <p style={{ marginTop: '15px', color: '#666', fontSize: '12px' }}>
                  <i className="fas fa-circle-info"></i> AI analysis takes 2-3 seconds | Shows top 3 most likely conditions
                </p>
              </div>
            </form>

            {/* Results */}
            {prediction && (
              <div style={{
                marginTop: '40px',
                padding: '25px',
                background: '#f0fff4',
                borderRadius: '15px',
                textAlign: 'center'
              }}>
                <h3 style={{ color: '#28a745', marginBottom: '20px' }}>
                  <i className="fas fa-stethoscope"></i> Diagnosis Results
                </h3>
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#0d6efd', marginBottom: '10px' }}>
                  {prediction.top_disease}
                </div>
                <div style={{ fontSize: '18px', marginBottom: '20px' }}>
                  Confidence: {prediction.confidence}%
                </div>
                <h4>Other Possibilities:</h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {prediction.all_predictions?.slice(1).map((p, idx) => (
                    <li key={idx} style={{
                      padding: '10px',
                      margin: '5px 0',
                      background: 'white',
                      borderRadius: '8px',
                      display: 'flex',
                      justifyContent: 'space-between'
                    }}>
                      <span>{p.disease}</span>
                      <span style={{ background: '#0d6efd', color: 'white', padding: '2px 10px', borderRadius: '20px' }}>
                        {p.confidence}%
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DiagnosisPage;