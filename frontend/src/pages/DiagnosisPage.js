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
  const [showResults, setShowResults] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const symptomsList = [
      'fever', 'cough', 'headache', 'fatigue', 'nausea', 
      'chest pain', 'shortness of breath', 'dizziness', 
      'sore throat', 'body ache', 'runny nose', 'vomiting',
      'abdominal pain', 'diarrhea', 'rash', 'joint pain'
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
    setShowResults(false);
    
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
      setShowResults(true);
    } catch (error) {
      console.error('Prediction error:', error);
      alert('Error making prediction. Please make sure Flask backend is running on port 5000');
    } finally {
      setLoading(false);
    }
  };

  // Sidebar menu items
  const menuItems = [
    { name: 'Dashboard', icon: 'fas fa-tachometer-alt', path: '/diagnosis' },
    { name: 'New Diagnosis', icon: 'fas fa-stethoscope', path: '/diagnosis' },
    { name: 'History', icon: 'fas fa-history', path: '/history' },
    { name: 'Profile', icon: 'fas fa-user-circle', path: '/profile' },
    { name: 'About', icon: 'fas fa-info-circle', path: '/about' },
    { name: 'Logout', icon: 'fas fa-sign-out-alt', action: handleLogout }
  ];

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
        {/* Hero Section */}
        <section className="text-center py-4 mb-4" style={{ background: 'rgba(13,110,253,0.08)', borderRadius: '15px' }}>
          <div className="container">
            <i className="fas fa-microscope fa-3x mb-3 text-primary opacity-75"></i>
            <h1 style={{ 
              fontSize: 'clamp(2rem, 5vw, 3rem)', 
              fontWeight: 800,
              background: 'linear-gradient(135deg, #0d6efd 0%, #4285f4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>AI Medical Diagnosis</h1>
            <p className="lead fs-5 text-muted">Enter symptoms for instant professional analysis powered by machine learning</p>
          </div>
        </section>

        {/* Main Form */}
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-10 col-lg-11 col-md-12">
              <div className="card" style={{ borderRadius: 20, boxShadow: '0 20px 40px rgba(0,0,0,0.1)', border: 'none', overflow: 'hidden' }}>
                <div className="card-header text-white text-center" style={{ 
                  background: 'linear-gradient(135deg, #0d6efd 0%, #4285f4 100%)', 
                  padding: '2rem' 
                }}>
                  <h2 className="mb-1">
                    <i className="fas fa-user-md me-3"></i>Patient Assessment
                  </h2>
                  <p className="mb-0 opacity-90">Complete the form below for comprehensive analysis</p>
                </div>
                <div className="card-body p-4">
                  <form onSubmit={handleSubmit}>
                    {/* Patient Info Row */}
                    <div className="row g-4 mb-4">
                      <div className="col-lg-6 col-md-6">
                        <div className="form-floating">
                          <input 
                            type="number" 
                            className="form-control" 
                            id="ageInput" 
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            min="0" 
                            max="120" 
                            required
                            style={{ borderRadius: 15, border: '2px solid rgba(0,0,0,0.1)' }}
                          />
                          <label htmlFor="ageInput">
                            <i className="fas fa-calendar-days me-2 text-primary"></i>Patient Age
                          </label>
                        </div>
                      </div>
                      <div className="col-lg-6 col-md-6">
                        <div className="form-floating">
                          <select 
                            className="form-select" 
                            id="genderInput" 
                            value={gender}
                            onChange={(e) => setGender(e.target.value)}
                            required
                            style={{ borderRadius: 15, border: '2px solid rgba(0,0,0,0.1)' }}
                          >
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                          </select>
                          <label htmlFor="genderInput">
                            <i className="fas fa-venus-mars me-2 text-danger"></i>Gender
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Symptom Selector Section */}
                    <div className="symptom-input-group mb-4">
                      <h4 className="fw-bold mb-3 pb-2 border-bottom border-primary border-2">
                        <i className="fas fa-notes-medical me-2 text-success"></i>Symptom Assessment Tool
                      </h4>
                      <div className="row g-3 mb-4 align-items-end">
                        <div className="col-xl-4 col-lg-4 col-md-4">
                          <div className="form-floating">
                            <select 
                              className="form-select" 
                              id="symptomDropdown"
                              value={selectedSymptom}
                              onChange={(e) => setSelectedSymptom(e.target.value)}
                              style={{ borderRadius: 15 }}
                            >
                              {allSymptoms.map((s, idx) => (
                                <option key={idx} value={s}>{s}</option>
                              ))}
                            </select>
                            <label htmlFor="symptomDropdown">
                              <i className="fas fa-search me-2"></i>Select Symptom
                            </label>
                          </div>
                        </div>
                        <div className="col-xl-2 col-lg-2 col-md-3">
                          <div className="form-floating">
                            <select 
                              className="form-select" 
                              id="severityDropdown"
                              value={severity}
                              onChange={(e) => setSeverity(e.target.value)}
                            >
                              <option value="1">Mild (1)</option>
                              <option value="2" selected>Moderate (2)</option>
                              <option value="3">Severe (3)</option>
                            </select>
                            <label htmlFor="severityDropdown">
                              <i className="fas fa-fire me-2"></i>Severity
                            </label>
                          </div>
                        </div>
                        <div className="col-xl-2 col-lg-2 col-md-3">
                          <div className="form-floating">
                            <input 
                              type="number" 
                              className="form-control" 
                              id="durationInput"
                              value={duration}
                              onChange={(e) => setDuration(e.target.value)}
                              min="1" 
                              max="30"
                            />
                            <label htmlFor="durationInput">
                              <i className="fas fa-clock me-2"></i>Duration (Days)
                            </label>
                          </div>
                        </div>
                        <div className="col-xl-2 col-lg-2 col-md-3">
                          <button 
                            type="button" 
                            className="btn btn-success w-100 rounded-3 py-3 shadow-sm"
                            onClick={addCurrentSymptom}
                          >
                            <i className="fas fa-plus me-2"></i>Add
                          </button>
                        </div>
                        <div className="col-xl-2 col-lg-2 col-md-3">
                          <button 
                            type="button" 
                            className="btn btn-outline-danger w-100 rounded-3 py-3 shadow-sm"
                            onClick={clearAllSymptoms}
                          >
                            <i className="fas fa-trash-alt me-2"></i>Clear
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Large Symptom Summary */}
                    <div className="form-floating mb-4">
                      <textarea 
                        className="form-control pt-4 shadow-sm" 
                        name="symptoms"
                        id="symptomsList"
                        value={symptomText}
                        readOnly
                        rows="6"
                        placeholder="Your symptoms will appear here automatically"
                        style={{ 
                          minHeight: 180, 
                          background: 'rgba(255,255,255,0.9)', 
                          border: '3px dashed #adb5bd', 
                          borderRadius: 15, 
                          padding: '1.5rem',
                          fontFamily: 'monospace',
                          fontSize: '0.95rem',
                          resize: 'vertical'
                        }}
                      ></textarea>
                      <label htmlFor="symptomsList">
                        <i className="fas fa-list-check me-2 text-info"></i>
                        Symptoms Summary ({allSymptoms.length} available)
                      </label>
                    </div>

                    {/* Submit Section */}
                    <div className="text-center">
                      <button 
                        type="submit" 
                        className="btn btn-primary btn-lg px-5 py-3 shadow-lg mb-3"
                        disabled={loading}
                        style={{ 
                          background: 'linear-gradient(135deg, #0d6efd 0%, #4285f4 100%)',
                          border: 'none',
                          borderRadius: 25,
                          fontSize: '1.1rem',
                          fontWeight: 600
                        }}
                      >
                        <i className="fas fa-brain-circuit me-2"></i>
                        {loading ? 'Analyzing...' : 'Generate Professional Diagnosis'}
                      </button>
                      <div className="text-muted small">
                        <i className="fas fa-circle-info me-1"></i>
                        AI analysis takes 2-3 seconds | Shows top 3 most likely conditions
                      </div>
                    </div>
                  </form>

                  {/* Prediction Results */}
                  {showResults && prediction && (
                    <div className="mt-4">
                      <div className="alert alert-success rounded-4 shadow-sm" role="alert" style={{ borderRadius: 15 }}>
                        <h4 className="alert-heading text-center mb-3">
                          <i className="fas fa-stethoscope me-2"></i>
                          Diagnosis Results
                        </h4>
                        <div className="text-center mb-3">
                          <h2 className="display-5 fw-bold text-primary">{prediction.top_disease}</h2>
                          <p className="fs-4">Confidence: <strong>{prediction.confidence}%</strong></p>
                        </div>
                        {prediction.all_predictions && prediction.all_predictions.length > 1 && (
                          <>
                            <hr />
                            <h5 className="mb-3">Other Possibilities:</h5>
                            <div className="row">
                              {prediction.all_predictions.slice(1).map((p, idx) => (
                                <div className="col-md-6 mb-2" key={idx}>
                                  <div className="d-flex justify-content-between align-items-center bg-light p-2 rounded">
                                    <span>{p.disease}</span>
                                    <span className="badge bg-primary rounded-pill">{p.confidence}%</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DiagnosisPage;