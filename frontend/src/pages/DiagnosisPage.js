import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Microscope,
  UserRound,
  Calendar,
  User,
  Stethoscope,
  History,
  Info,
  LogOut,
  Plus,
  Trash2,
  Sparkles,
  Activity,
  Clock,
  Flame,
  Search,
  ListChecks,
  Brain,
  AlertCircle,
  TrendingUp,
  CheckCircle2,
  Heart,
  Shield,
  Menu,
  X,
  Home,
  FileText,
  Settings,
} from "lucide-react";
import axios from "axios";

function DiagnosisPage() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [symptomText, setSymptomText] = useState("");
  const [selectedSymptom, setSelectedSymptom] = useState("");
  const [severity, setSeverity] = useState("2");
  const [duration, setDuration] = useState("1");
  const [allSymptoms, setAllSymptoms] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notification, setNotification] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
      }
      @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes fadeInUp {
        from { transform: translateY(30px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }
      @keyframes glow {
        0%, 100% { box-shadow: 0 0 5px rgba(102, 126, 234, 0.5); }
        50% { box-shadow: 0 0 20px rgba(102, 126, 234, 0.8); }
      }
      .custom-scrollbar::-webkit-scrollbar {
        width: 8px;
      }
      .custom-scrollbar::-webkit-scrollbar-track {
        background: #f1f1f1;
        border-radius: 10px;
      }
      .custom-scrollbar::-webkit-scrollbar-thumb {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 10px;
      }
    `;
    document.head.appendChild(style);

    const symptomsList = [
      "fever",
      "cough",
      "headache",
      "fatigue",
      "nausea",
      "chest pain",
      "shortness of breath",
      "dizziness",
      "sore throat",
      "body ache",
      "runny nose",
      "vomiting",
      "abdominal pain",
      "diarrhea",
      "rash",
      "joint pain",
    ];
    setAllSymptoms(symptomsList);
    if (symptomsList.length > 0) setSelectedSymptom(symptomsList[0]);

    return () => document.head.removeChild(style);
  }, []);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

  const addCurrentSymptom = () => {
    if (!selectedSymptom) {
      showNotification("Please select a symptom first", "error");
      return;
    }

    const newEntry = `${selectedSymptom}:${severity}:${duration}`;
    const newText = symptomText ? symptomText + "\n" + newEntry : newEntry;
    setSymptomText(newText);
    setSeverity("2");
    setDuration("1");
    showNotification(`Added ${selectedSymptom} to symptoms list`, "success");
  };

  const clearAllSymptoms = () => {
    if (symptomText) {
      setSymptomText("");
      showNotification("All symptoms cleared", "info");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!symptomText.trim()) {
      showNotification("Please add at least one symptom", "error");
      return;
    }
    if (!age) {
      showNotification("Please enter age", "error");
      return;
    }
    if (!gender) {
      showNotification("Please select gender", "error");
      return;
    }

    setLoading(true);
    setShowResults(false);

    const symptomLines = symptomText.split("\n");
    const symptomList = symptomLines.map((line) => {
      const parts = line.split(":");
      return parts[0];
    });

    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "http://localhost:5000/api/predict",
        {
          symptoms: symptomList,
          age: parseInt(age),
          gender: gender,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setPrediction(response.data.prediction);
      setShowResults(true);
      showNotification("Diagnosis completed successfully!", "success");
    } catch (error) {
      console.error("Prediction error:", error);
      showNotification(
        "Error making prediction. Please make sure Flask backend is running on port 5000",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const navItems = [
    // { name: 'Dashboard', icon: Home, path: '/dashboard' },
    { name: "New Diagnosis", icon: Stethoscope, path: "/diagnosis" },
    { name: "History", icon: History, path: "/history" },
    { name: "Profile", icon: User, path: "/profile" },
    { name: "About", icon: Info, path: "/about" },
    { name: 'Blog', icon: FileText, path: '/blog' },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      {/* Animated Background Elements */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            top: "-20%",
            right: "-10%",
            width: "500px",
            height: "500px",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)",
            borderRadius: "50%",
          }}
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          style={{
            position: "absolute",
            bottom: "-20%",
            left: "-10%",
            width: "400px",
            height: "400px",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)",
            borderRadius: "50%",
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            style={{
              position: "fixed",
              top: "80px",
              right: "20px",
              zIndex: 9999,
              background:
                notification.type === "success"
                  ? "#10b981"
                  : notification.type === "error"
                    ? "#ef4444"
                    : "#3b82f6",
              color: "white",
              padding: "12px 24px",
              borderRadius: "12px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "14px",
              fontWeight: "500",
            }}
          >
            {notification.type === "success" && <CheckCircle2 size={18} />}
            {notification.type === "error" && <AlertCircle size={18} />}
            {notification.type === "info" && <Info size={18} />}
            {notification.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", damping: 20 }}
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "1rem 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
          }}
        >
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              cursor: "pointer",
            }}
            onClick={() => navigate("/diagnosis")}
          >
            <img
              src="/logo.png"
              alt="Swasthya Rakshak"
              style={{
                width: "60px",
                height: "60px",
                objectFit: "contain",
              }}
            />
            <div>
              <h3
                style={{
                  margin: 0,
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#1e1b4b",
                }}
              >
                Swasthya Rakshak
              </h3>
              <p style={{ margin: 0, fontSize: "11px", color: "#6b7280" }}>
                AI Medical Diagnosis
              </p>
            </div>
          </motion.div>

          {/* Desktop Menu */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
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
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "8px 16px",
                      background: isActive
                        ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                        : "transparent",
                      color: isActive ? "white" : "#4b5563",
                      border: "none",
                      borderRadius: "12px",
                      cursor: "pointer",
                      transition: "all 0.3s",
                      fontWeight: 500,
                    }}
                  >
                    <Icon size={18} />
                    <span style={{ display: "flex", alignItems: "center" }}>
                      {item.name}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* User Profile */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "5px 12px",
                background: "#f3f4f6",
                borderRadius: "50px",
                cursor: "pointer",
              }}
              onClick={() => navigate("/profile")}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <UserRound size={18} color="white" />
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "#1e1b4b",
                  }}
                >
                  {localStorage.getItem("username") || "User"}
                </span>
                <span style={{ fontSize: "10px", color: "#6b7280" }}>
                  Patient
                </span>
              </div>
            </motion.div>

            {/* Logout Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 16px",
                background: "#ef4444",
                color: "white",
                border: "none",
                borderRadius: "12px",
                cursor: "pointer",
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
                display: "none",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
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
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              style={{
                background: "white",
                borderTop: "1px solid #e5e7eb",
                overflow: "hidden",
              }}
            >
              <div style={{ padding: "1rem" }}>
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
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        width: "100%",
                        padding: "12px",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        borderRadius: "8px",
                        marginBottom: "5px",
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
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    width: "100%",
                    padding: "12px",
                    background: "#fee2e2",
                    border: "none",
                    cursor: "pointer",
                    borderRadius: "8px",
                    color: "#dc2626",
                    marginTop: "5px",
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
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "2rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
            borderRadius: "24px",
            padding: "40px",
            marginBottom: "30px",
            textAlign: "center",
            color: "white",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ display: "inline-block", marginBottom: "15px" }}
          >
            <Sparkles size={48} color="white" />
          </motion.div>
          <h1
            style={{
              fontSize: "clamp(28px, 5vw, 48px)",
              fontWeight: "bold",
              marginBottom: "10px",
            }}
          >
            AI Medical Diagnosis
          </h1>
          <p style={{ fontSize: "18px", opacity: 0.9 }}>
            Enter symptoms for instant professional analysis powered by advanced
            machine learning
          </p>
        </motion.section>

        {/* Main Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "24px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
              overflow: "hidden",
            }}
          >
            {/* Card Header */}
            <div
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                padding: "30px",
                textAlign: "center",
                color: "white",
              }}
            >
              <Stethoscope size={40} style={{ marginBottom: "10px" }} />
              <h2 style={{ margin: 0, fontSize: "28px" }}>
                Patient Assessment
              </h2>
              <p style={{ marginTop: "10px", opacity: 0.9 }}>
                Complete the form below for comprehensive analysis
              </p>
            </div>

            {/* Form Body */}
            <div style={{ padding: "30px" }}>
              <form onSubmit={handleSubmit}>
                {/* Patient Info */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  style={{ marginBottom: "30px" }}
                >
                  <h3
                    style={{
                      fontSize: "20px",
                      fontWeight: "bold",
                      marginBottom: "20px",
                      color: "#333",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <UserRound size={24} color="#667eea" />
                    Patient Information
                  </h3>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(250px, 1fr))",
                      gap: "20px",
                    }}
                  >
                    <div>
                      <label
                        style={{
                          display: "block",
                          marginBottom: "8px",
                          fontWeight: 500,
                          color: "#555",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <Calendar size={16} color="#667eea" />
                        Patient Age
                      </label>
                      <input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        min="0"
                        max="120"
                        required
                        style={{
                          width: "100%",
                          padding: "12px",
                          border: "2px solid #e0e0e0",
                          borderRadius: "12px",
                          fontSize: "16px",
                          transition: "all 0.3s",
                          outline: "none",
                        }}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "#667eea")
                        }
                        onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
                        placeholder="Enter age"
                      />
                    </div>

                    <div>
                      <label
                        style={{
                          display: "block",
                          marginBottom: "8px",
                          fontWeight: 500,
                          color: "#555",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <User size={16} color="#ec489a" />
                        Gender
                      </label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        required
                        style={{
                          width: "100%",
                          padding: "12px",
                          border: "2px solid #e0e0e0",
                          borderRadius: "12px",
                          fontSize: "16px",
                          transition: "all 0.3s",
                          outline: "none",
                          background: "white",
                        }}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "#667eea")
                        }
                        onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                  </div>
                </motion.div>

                {/* Symptom Assessment */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  style={{
                    background:
                      "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
                    padding: "25px",
                    borderRadius: "16px",
                    marginBottom: "30px",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "20px",
                      fontWeight: "bold",
                      marginBottom: "20px",
                      color: "#166534",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <Activity size={24} color="#16a34a" />
                    Symptom Assessment Tool
                  </h3>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(200px, 1fr))",
                      gap: "15px",
                      marginBottom: "20px",
                    }}
                  >
                    <div>
                      <label
                        style={{
                          display: "block",
                          marginBottom: "8px",
                          fontWeight: 500,
                          color: "#166534",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <Search size={16} />
                        Select Symptom
                      </label>
                      <select
                        value={selectedSymptom}
                        onChange={(e) => setSelectedSymptom(e.target.value)}
                        style={{
                          width: "100%",
                          padding: "12px",
                          border: "2px solid #86efac",
                          borderRadius: "12px",
                          fontSize: "16px",
                          outline: "none",
                          background: "white",
                        }}
                      >
                        {allSymptoms.map((s, idx) => (
                          <option key={idx} value={s}>
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        style={{
                          display: "block",
                          marginBottom: "8px",
                          fontWeight: 500,
                          color: "#166534",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <Flame size={16} />
                        Severity
                      </label>
                      <select
                        value={severity}
                        onChange={(e) => setSeverity(e.target.value)}
                        style={{
                          width: "100%",
                          padding: "12px",
                          border: "2px solid #86efac",
                          borderRadius: "12px",
                          fontSize: "16px",
                          outline: "none",
                          background: "white",
                        }}
                      >
                        <option value="1">Mild (1)</option>
                        <option value="2">Moderate (2)</option>
                        <option value="3">Severe (3)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        style={{
                          display: "block",
                          marginBottom: "8px",
                          fontWeight: 500,
                          color: "#166534",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <Clock size={16} />
                        Duration (Days)
                      </label>
                      <input
                        type="number"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        min="1"
                        max="30"
                        style={{
                          width: "100%",
                          padding: "12px",
                          border: "2px solid #86efac",
                          borderRadius: "12px",
                          fontSize: "16px",
                          outline: "none",
                          background: "white",
                        }}
                      />
                    </div>

                    <div
                      style={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "flex-end",
                      }}
                    >
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={addCurrentSymptom}
                        style={{
                          flex: 1,
                          background:
                            "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                          color: "white",
                          border: "none",
                          padding: "12px",
                          borderRadius: "12px",
                          fontWeight: "bold",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "8px",
                        }}
                      >
                        <Plus size={18} />
                        Add
                      </motion.button>

                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={clearAllSymptoms}
                        style={{
                          flex: 1,
                          background: "white",
                          color: "#dc2626",
                          border: "2px solid #dc2626",
                          padding: "12px",
                          borderRadius: "12px",
                          fontWeight: "bold",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "8px",
                        }}
                      >
                        <Trash2 size={18} />
                        Clear
                      </motion.button>
                    </div>
                  </div>
                </motion.div>

                {/* Symptoms Summary */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  style={{ marginBottom: "30px" }}
                >
                  <label
                    style={{
                      display: "block",
                      marginBottom: "10px",
                      fontWeight: 500,
                      color: "#555",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <ListChecks size={16} color="#667eea" />
                    Symptoms Summary ({allSymptoms.length} available)
                  </label>
                  <textarea
                    value={symptomText}
                    readOnly
                    rows="6"
                    placeholder="Your symptoms will appear here automatically..."
                    style={{
                      width: "100%",
                      padding: "16px",
                      border: "2px dashed #cbd5e1",
                      borderRadius: "12px",
                      fontSize: "14px",
                      fontFamily: "monospace",
                      background: "#f8fafc",
                      resize: "vertical",
                      outline: "none",
                    }}
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  style={{ textAlign: "center" }}
                >
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.05 }}
                    whileTap={{ scale: loading ? 1 : 0.95 }}
                    style={{
                      background: loading
                        ? "#9ca3af"
                        : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      color: "white",
                      border: "none",
                      padding: "16px 40px",
                      borderRadius: "50px",
                      fontSize: "18px",
                      fontWeight: "bold",
                      cursor: loading ? "not-allowed" : "pointer",
                      boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                      transition: "all 0.3s",
                    }}
                  >
                    {loading ? (
                      <>
                        <div
                          style={{
                            display: "inline-block",
                            animation: "spin 1s linear infinite",
                            marginRight: "10px",
                          }}
                        >
                          <Brain size={20} />
                        </div>
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Brain
                          size={20}
                          style={{
                            marginRight: "10px",
                            display: "inline-block",
                          }}
                        />
                        Generate Professional Diagnosis
                      </>
                    )}
                  </motion.button>

                  <p
                    style={{
                      marginTop: "15px",
                      fontSize: "12px",
                      color: "#6b7280",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                    }}
                  >
                    <AlertCircle size={14} />
                    AI analysis takes 2-3 seconds | Shows top 3 most likely
                    conditions
                  </p>
                </motion.div>
              </form>

              {/* Results Section */}
              <AnimatePresence>
                {showResults && prediction && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 20 }}
                    transition={{ type: "spring", damping: 15 }}
                    style={{ marginTop: "40px" }}
                  >
                    <div
                      style={{
                        background:
                          "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
                        border: "2px solid #86efac",
                        borderRadius: "16px",
                        padding: "30px",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                      }}
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          delay: 0.2,
                          type: "spring",
                          stiffness: 200,
                        }}
                        style={{ textAlign: "center", marginBottom: "25px" }}
                      >
                        <div
                          style={{
                            width: "64px",
                            height: "64px",
                            background: "#22c55e",
                            borderRadius: "50%",
                            margin: "0 auto 15px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <CheckCircle2 size={32} color="white" />
                        </div>
                        <h4
                          style={{
                            fontSize: "24px",
                            fontWeight: "bold",
                            color: "#166534",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "10px",
                          }}
                        >
                          <Stethoscope size={28} />
                          Diagnosis Results
                        </h4>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        style={{
                          textAlign: "center",
                          marginBottom: "25px",
                          background: "white",
                          borderRadius: "12px",
                          padding: "20px",
                          boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                        }}
                      >
                        <h2
                          style={{
                            fontSize: "36px",
                            fontWeight: "bold",
                            background:
                              "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            marginBottom: "10px",
                          }}
                        >
                          {prediction.top_disease}
                        </h2>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "10px",
                            fontSize: "20px",
                          }}
                        >
                          <span style={{ color: "#4b5563" }}>Confidence:</span>
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                              delay: 0.4,
                              type: "spring",
                              stiffness: 200,
                            }}
                            style={{
                              fontWeight: "bold",
                              color: "#16a34a",
                              display: "flex",
                              alignItems: "center",
                              gap: "5px",
                            }}
                          >
                            <TrendingUp size={24} />
                            {prediction.confidence}%
                          </motion.span>
                        </div>
                      </motion.div>

                      {prediction.all_predictions &&
                        prediction.all_predictions.length > 1 && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                          >
                            <hr
                              style={{
                                margin: "20px 0",
                                borderColor: "#86efac",
                              }}
                            />
                            <h5
                              style={{
                                fontSize: "18px",
                                fontWeight: "bold",
                                color: "#166534",
                                marginBottom: "15px",
                              }}
                            >
                              Other Possibilities:
                            </h5>
                            <div
                              style={{
                                display: "grid",
                                gridTemplateColumns:
                                  "repeat(auto-fit, minmax(250px, 1fr))",
                                gap: "10px",
                              }}
                            >
                              {prediction.all_predictions
                                .slice(1)
                                .map((p, idx) => (
                                  <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.6 + idx * 0.1 }}
                                    whileHover={{ scale: 1.02 }}
                                    style={{
                                      display: "flex",
                                      justifyContent: "space-between",
                                      alignItems: "center",
                                      background: "white",
                                      padding: "12px 16px",
                                      borderRadius: "10px",
                                      boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontWeight: 500,
                                        color: "#374151",
                                      }}
                                    >
                                      {p.disease}
                                    </span>
                                    <span
                                      style={{
                                        background:
                                          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                        color: "white",
                                        padding: "4px 12px",
                                        borderRadius: "20px",
                                        fontWeight: "bold",
                                        fontSize: "14px",
                                      }}
                                    >
                                      {p.confidence}%
                                    </span>
                                  </motion.div>
                                ))}
                            </div>
                          </motion.div>
                        )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{
            textAlign: "center",
            marginTop: "40px",
            padding: "20px",
            color: "rgba(255,255,255,0.8)",
            fontSize: "14px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
            }}
          >
            <Heart size={14} />
            <span>© 2026 Swasthya Rakshak - AI Medical Diagnosis System</span>
            <Shield size={14} />
          </div>
        </motion.footer>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: block !important;
          }
          .desktop-menu {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

export default DiagnosisPage;
