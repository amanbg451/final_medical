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
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch symptoms from your Flask backend or use static list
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
    // Reset form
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
    
    // Parse symptoms from text format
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

  return (
    <div>
      {/* Navigation Bar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold text-primary" href="#">
            <i className="fas fa-microscope me-2"></i>
            Swasthya Rakshak
          </a>
          <div className="ms-auto">
            <span className="me-3 text-muted">Welcome, {localStorage.getItem('username')}</span>
            <button onClick={handleLogout} className="btn btn-outline-danger btn-sm">
              <i className="fas fa-sign-out-alt me-1"></i> Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-5 mb-5" style={{ background: 'rgba(13,110,253,0.08)' }}>
        <div className="container">
          <i className="fas fa-microscope fa-4x mb-4 text-primary opacity-75"></i>
          <h1 className="hero-title mb-4" style={{ 
            fontSize: 'clamp(2.5rem, 6vw, 4rem)', 
            fontWeight: 800,
            background: 'linear-gradient(135deg, #0d6efd 0%, #4285f4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>AI Medical Diagnosis</h1>
          <p className="lead fs-4 text-muted mb-0">Enter symptoms for instant professional analysis powered by machine learning</p>
        </div>
      </section>

      {/* Main Form */}
      <div className="container mb-5">
        <div className="row justify-content-center">
          <div className="col-xl-10 col-lg-11 col-md-12">
            <div className="card" style={{ borderRadius: 20, boxShadow: '0 20px 40px rgba(0,0,0,0.1)', border: 'none', overflow: 'hidden' }}>
              <div className="card-header text-white text-center" style={{ 
                background: 'linear-gradient(135deg, #0d6efd 0%, #4285f4 100%)', 
                padding: '2.5rem 2rem' 
              }}>
                <h2 className="mb-1">
                  <i className="fas fa-user-md me-3"></i>Patient Assessment
                </h2>
                <p className="mb-0 opacity-90">Complete the form below for comprehensive analysis</p>
              </div>
              <div className="card-body p-5">
                <form onSubmit={handleSubmit}>
                  {/* Patient Info Row */}
                  <div className="row g-4 mb-5">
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
                          style={{ borderRadius: 15, border: '2px solid rgba(0,0,0,0.1)', padding: '1.5rem 1rem', fontSize: '1.1rem' }}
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
                          style={{ borderRadius: 15, border: '2px solid rgba(0,0,0,0.1)', padding: '1.5rem 1rem', fontSize: '1.1rem' }}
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
                  <div className="symptom-input-group">
                    <h4 className="fw-bold mb-4 pb-2 border-bottom border-primary border-2">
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
                      <div className="col-xl-2 col-lg-2 col-md-3 d-flex align-items-end">
                        <button 
                          type="button" 
                          className="btn btn-success w-100 rounded-3 px-4 py-3 shadow-sm"
                          onClick={addCurrentSymptom}
                        >
                          <i className="fas fa-plus me-2"></i>Add Symptom
                        </button>
                      </div>
                      <div className="col-xl-2 col-lg-2 col-md-3 d-flex align-items-end">
                        <button 
                          type="button" 
                          className="btn btn-outline-danger w-100 rounded-3 px-4 py-3 shadow-sm"
                          onClick={clearAllSymptoms}
                        >
                          <i className="fas fa-trash-alt me-2"></i>Clear List
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Large Symptom Summary */}
                  <div className="form-floating mb-5">
                    <textarea 
                      className="form-control pt-5 shadow-lg" 
                      name="symptoms"
                      id="symptomsList"
                      value={symptomText}
                      readOnly
                      rows="8"
                      placeholder="Your symptoms will appear here automatically in the required format&#10;&#10;The format is: symptom_name:severity_level:duration_days&#10;&#10;Example:&#10;headache:2:3&#10;fever:3:2"
                      style={{ 
                        minHeight: 220, 
                        background: 'rgba(255,255,255,0.9)', 
                        border: '3px dashed #adb5bd', 
                        borderRadius: 20, 
                        padding: '2rem',
                        fontFamily: 'monospace',
                        fontSize: '1.1rem',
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
                      className="btn btn-primary btn-xl px-7 py-4 shadow-lg mb-3"
                      disabled={loading}
                      style={{ 
                        background: 'linear-gradient(135deg, #0d6efd 0%, #4285f4 100%)',
                        border: 'none',
                        borderRadius: 25,
                        padding: '1.2rem 3.5rem',
                        fontSize: '1.2rem',
                        fontWeight: 600
                      }}
                    >
                      <i className="fas fa-brain-circuit me-3 fs-4"></i>
                      <span className="fs-5 fw-bold">
                        {loading ? 'Analyzing...' : 'Generate Professional Diagnosis'}
                      </span>
                    </button>
                    <div className="text-muted small">
                      <i className="fas fa-circle-info me-1"></i>
                      AI analysis takes 2-3 seconds | Shows top 3 most likely conditions
                    </div>
                  </div>
                </form>

                {/* Prediction Results - Exactly like your original */}
                {showResults && prediction && (
                  <div className="mt-5">
                    <div className="alert alert-success rounded-4 shadow-sm" role="alert" style={{ borderRadius: 20 }}>
                      <h4 className="alert-heading text-center mb-3">
                        <i className="fas fa-stethoscope me-2"></i>
                        Diagnosis Results
                      </h4>
                      <div className="text-center mb-4">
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
  );
}

export default DiagnosisPage;