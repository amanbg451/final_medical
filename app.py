from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from engine.ml_engine import predict_disease
from engine.reasoning import check_emergency
from data.loader import load_knowledge_base
from pymongo import MongoClient
from datetime import datetime, timedelta
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)  # Allow React to connect
bcrypt = Bcrypt(app)

# Configuration
app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'jwt-secret-key')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=24)

jwt = JWTManager(app)

# MongoDB Connection
MONGODB_URI = os.getenv('MONGODB_URI', 'mongodb://localhost:27017/')
client = MongoClient(MONGODB_URI)
db = client['medical_diagnosis']
users_collection = db['users']
history_collection = db['diagnosis_history']

# Load knowledge base once (YOUR EXISTING CODE)
diseases, emergency_symptoms, disease_details = load_knowledge_base()

# Extract all unique symptoms for dropdown (YOUR EXISTING CODE)
all_symptoms = sorted({
    s for d in diseases for s in d["symptoms"]
})

# ==================================================
# YOUR EXISTING WEB ROUTES (Keep for now)
# ==================================================

@app.route("/")
def home():
    return render_template("index.html", symptoms=all_symptoms)

@app.route("/about")
def about():
    return render_template("about.html")

@app.route("/blog")
def blog():
    return render_template("blog.html")

@app.route("/contact")
def contact():
    return render_template("contact.html")

@app.route("/developer")
def developer():
    return render_template("developer.html")

# YOUR EXISTING PREDICTION ROUTE (Keep for web version)
@app.route("/predict", methods=["POST"])
def predict():
    age = request.form.get("age")
    gender = request.form.get("gender")
    symptoms_input = request.form.get("symptoms", "")

    symptom_lines = symptoms_input.strip().split("\n")
    parsed_symptoms = []

    for line in symptom_lines:
        line = line.strip()
        if not line:
            continue
        parts = line.split(":")
        if len(parts) != 3:
            return "Invalid symptom format. Use: symptom:severity:days"
        name = parts[0].strip().lower()
        name = " ".join(name.split())
        try:
            severity = int(parts[1].strip())
            days = int(parts[2].strip())
        except:
            return "Severity and days must be numbers."
        parsed_symptoms.append({
            "name": name,
            "severity": severity,
            "days": days
        })

    if not parsed_symptoms:
        return "Please select at least one symptom."

    profile = {
        "age": age,
        "gender": gender,
        "symptoms": parsed_symptoms
    }

    results = predict_disease(profile)
    results = sorted([(d, s) for d, s in results if s > 0], key=lambda x: x[1], reverse=True)[:3]
    emergency_flag = check_emergency(profile, results, emergency_symptoms)

    return render_template(
        "result.html",
        results=results,
        disease_details=disease_details,
        emergency=emergency_flag,
        mode="Machine Learning"
    )

# ==================================================
# NEW API ROUTES FOR REACT + MONGODB
# ==================================================

# Health check
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'message': 'Backend is working!'}), 200

# Register
@app.route('/api/register', methods=['POST'])
def register():
    try:
        data = request.json
        username = data.get('username')
        email = data.get('email')
        password = data.get('password')
        
        # Check if user exists
        if users_collection.find_one({'$or': [{'username': username}, {'email': email}]}):
            return jsonify({'error': 'User already exists'}), 400
        
        # Hash password
        hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')
        
        # Create user
        user = {
            'username': username,
            'email': email,
            'password': hashed_password,
            'created_at': datetime.now(),
            'diagnosis_count': 0
        }
        
        users_collection.insert_one(user)
        
        # Create access token
        access_token = create_access_token(identity=username)
        
        return jsonify({
            'message': 'User created successfully',
            'access_token': access_token,
            'username': username
        }), 201
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Login
@app.route('/api/login', methods=['POST'])
def login():
    try:
        data = request.json
        username = data.get('username')
        password = data.get('password')
        
        # Find user
        user = users_collection.find_one({'username': username})
        
        if not user or not bcrypt.check_password_hash(user['password'], password):
            return jsonify({'error': 'Invalid credentials'}), 401
        
        # Create access token
        access_token = create_access_token(identity=username)
        
        return jsonify({
            'access_token': access_token,
            'username': username,
            'message': 'Login successful'
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# API PREDICT ROUTE (For React - uses YOUR EXISTING ML MODEL)
@app.route('/api/predict', methods=['POST'])
@jwt_required()
def api_predict():
    try:
        current_user = get_jwt_identity()
        data = request.json
        
        # Get symptoms from React frontend
        symptoms_list = data.get('symptoms', [])
        
        # Convert to the format your ML model expects
        parsed_symptoms = []
        for symptom in symptoms_list:
            parsed_symptoms.append({
                "name": symptom,
                "severity": 3,  # Default severity
                "days": 2       # Default days
            })
        
        profile = {
            "age": data.get('age', 30),
            "gender": data.get('gender', 'male'),
            "symptoms": parsed_symptoms
        }
        
        # YOUR EXISTING ML MODEL PREDICTION (SAME AS BEFORE)
        results = predict_disease(profile)
        
        # Format results
        top_results = sorted([(d, s) for d, s in results if s > 0], key=lambda x: x[1], reverse=True)[:3]
        
        prediction_result = {
            "top_disease": top_results[0][0] if top_results else "Unknown",
            "confidence": top_results[0][1] if top_results else 0,
            "all_predictions": [{"disease": d, "confidence": c} for d, c in top_results]
        }
        
        # Save to history in MongoDB
        history_entry = {
            'username': current_user,
            'symptoms': symptoms_list,
            'prediction': prediction_result,
            'timestamp': datetime.now()
        }
        
        history_collection.insert_one(history_entry)
        
        # Update user diagnosis count
        users_collection.update_one(
            {'username': current_user},
            {'$inc': {'diagnosis_count': 1}}
        )
        
        return jsonify({
            'prediction': prediction_result,
            'symptoms': symptoms_list,
            'timestamp': datetime.now().isoformat()
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Get user's diagnosis history
@app.route('/api/history', methods=['GET'])
@jwt_required()
def get_history():
    try:
        current_user = get_jwt_identity()
        
        history = list(history_collection.find(
            {'username': current_user},
            {'_id': 0}
        ).sort('timestamp', -1).limit(50))
        
        for entry in history:
            entry['timestamp'] = entry['timestamp'].isoformat()
        
        return jsonify({'history': history}), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Get user profile
@app.route('/api/profile', methods=['GET'])
@jwt_required()
def get_profile():
    try:
        current_user = get_jwt_identity()
        user = users_collection.find_one(
            {'username': current_user},
            {'_id': 0, 'password': 0}
        )
        
        return jsonify({'user': user}), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True, port=5000)