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
import csv
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)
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

# Load knowledge base
diseases, emergency_symptoms, disease_details = load_knowledge_base()

# Extract all unique symptoms for dropdown
all_symptoms = sorted({
    s for d in diseases for s in d["symptoms"]
})

# ==================================================
# LOAD DISEASE DETAILS FROM CSV FILES
# ==================================================

def load_disease_info():
    """Load disease details from disease_info.csv"""
    disease_info = {}
    info_path = os.path.join(os.path.dirname(__file__), 'data', 'disease_info.csv')
    
    try:
        with open(info_path, 'r', encoding='utf-8') as file:
            reader = csv.DictReader(file)
            for row in reader:
                disease_name = row.get('Disease', '').strip()
                if disease_name:
                    disease_info[disease_name] = {
                        'description': row.get('Description', 'No description available').strip(),
                        'medications': row.get('Medications', 'No medication information available').strip(),
                        'diets': row.get('Diets', 'No diet recommendations available').strip(),
                        'advice': row.get('Advice', 'No additional advice available').strip()
                    }
        print(f"✅ Loaded {len(disease_info)} disease info records from disease_info.csv")
    except Exception as e:
        print(f"⚠️ Error loading disease_info.csv: {e}")
        print(f"   Path tried: {info_path}")
    
    return disease_info

def load_disease_precautions():
    """Load disease precautions from disease_precautions.csv"""
    disease_precautions = {}
    precautions_path = os.path.join(os.path.dirname(__file__), 'data', 'disease_precautions.csv')
    
    try:
        with open(precautions_path, 'r', encoding='utf-8') as file:
            reader = csv.DictReader(file)
            for row in reader:
                disease_name = row.get('Disease', '').strip()
                precaution = row.get('Precaution', '').strip()
                if disease_name and precaution:
                    if disease_name not in disease_precautions:
                        disease_precautions[disease_name] = []
                    disease_precautions[disease_name].append(precaution)
        print(f"✅ Loaded precautions for {len(disease_precautions)} diseases from disease_precautions.csv")
    except Exception as e:
        print(f"⚠️ Error loading disease_precautions.csv: {e}")
        print(f"   Path tried: {precautions_path}")
    
    return disease_precautions

# Load disease details
disease_info = load_disease_info()
disease_precautions = load_disease_precautions()

# ==================================================
# EXISTING WEB ROUTES (Flask Templates)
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
# API ROUTES FOR REACT
# ==================================================

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'message': 'Backend is working!'}), 200

@app.route('/api/register', methods=['POST'])
def register():
    try:
        data = request.json
        username = data.get('username')
        email = data.get('email')
        password = data.get('password')
        
        if users_collection.find_one({'$or': [{'username': username}, {'email': email}]}):
            return jsonify({'error': 'User already exists'}), 400
        
        hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')
        
        user = {
            'username': username,
            'email': email,
            'password': hashed_password,
            'created_at': datetime.now(),
            'diagnosis_count': 0
        }
        
        users_collection.insert_one(user)
        access_token = create_access_token(identity=username)
        
        return jsonify({
            'message': 'User created successfully',
            'access_token': access_token,
            'username': username
        }), 201
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/login', methods=['POST'])
def login():
    try:
        data = request.json
        username = data.get('username')
        password = data.get('password')
        
        user = users_collection.find_one({'username': username})
        
        if not user or not bcrypt.check_password_hash(user['password'], password):
            return jsonify({'error': 'Invalid credentials'}), 401
        
        access_token = create_access_token(identity=username)
        
        return jsonify({
            'access_token': access_token,
            'username': username,
            'message': 'Login successful'
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/predict', methods=['POST'])
@jwt_required()
def api_predict():
    try:
        current_user = get_jwt_identity()
        data = request.json
        
        symptoms_list = data.get('symptoms', [])
        
        parsed_symptoms = []
        for symptom in symptoms_list:
            parsed_symptoms.append({
                "name": symptom,
                "severity": 3,
                "days": 2
            })
        
        profile = {
            "age": data.get('age', 30),
            "gender": data.get('gender', 'male'),
            "symptoms": parsed_symptoms
        }
        
        results = predict_disease(profile)
        top_results = sorted([(d, s) for d, s in results if s > 0], key=lambda x: x[1], reverse=True)[:3]
        
        # Get the top disease name
        top_disease = top_results[0][0] if top_results else "Unknown"
        top_confidence = top_results[0][1] if top_results else 0
        
        # Get detailed information from CSV files
        details = disease_info.get(top_disease, {})
        precautions = disease_precautions.get(top_disease, [])
        
        prediction_result = {
            "top_disease": top_disease,
            "confidence": top_confidence,
            "all_predictions": [{"disease": d, "confidence": c} for d, c in top_results],
            "description": details.get('description', 'No detailed description available for this disease.'),
            "medications": details.get('medications', 'No medication information available.'),
            "diets": details.get('diets', 'No diet recommendations available.'),
            "advice": details.get('advice', 'No additional advice available.'),
            "precautions": precautions if precautions else ['Consult a healthcare professional for proper guidance.']
        }
        
        # Save to history
        history_entry = {
            'username': current_user,
            'symptoms': symptoms_list,
            'prediction': prediction_result,
            'timestamp': datetime.now()
        }
        
        history_collection.insert_one(history_entry)
        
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
        print(f"Error in api_predict: {e}")
        return jsonify({'error': str(e)}), 500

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

@app.route('/api/profile', methods=['PUT'])
@jwt_required()
def update_profile():
    try:
        current_user = get_jwt_identity()
        data = request.json
        new_username = data.get('username')
        new_email = data.get('email')
        
        if new_username != current_user:
            existing = users_collection.find_one({'username': new_username})
            if existing:
                return jsonify({'error': 'Username already taken'}), 400
        
        users_collection.update_one(
            {'username': current_user},
            {'$set': {'username': new_username, 'email': new_email}}
        )
        
        updated_user = users_collection.find_one(
            {'username': new_username},
            {'_id': 0, 'password': 0}
        )
        
        return jsonify({'user': updated_user}), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/change-password', methods=['POST'])
@jwt_required()
def change_password():
    try:
        current_user = get_jwt_identity()
        data = request.json
        current_password = data.get('currentPassword')
        new_password = data.get('newPassword')
        
        user = users_collection.find_one({'username': current_user})
        
        if not user or not bcrypt.check_password_hash(user['password'], current_password):
            return jsonify({'error': 'Current password is incorrect'}), 401
        
        hashed_password = bcrypt.generate_password_hash(new_password).decode('utf-8')
        
        users_collection.update_one(
            {'username': current_user},
            {'$set': {'password': hashed_password}}
        )
        
        return jsonify({'message': 'Password changed successfully'}), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/symptoms', methods=['GET'])
@jwt_required()
def get_symptoms():
    """Fetch all unique symptoms from the knowledge base for React frontend"""
    try:
        return jsonify({'symptoms': all_symptoms}), 200
    except Exception as e:
        print(f"Error fetching symptoms: {e}")
        return jsonify({'error': 'Failed to fetch symptoms'}), 500

if __name__ == "__main__":
    print("=" * 50)
    print("🚀 Starting Swasthya Rakshak Backend Server")
    print("=" * 50)
    print(f"📊 Loaded {len(all_symptoms)} unique symptoms")
    print(f"📋 Loaded {len(disease_info)} disease info records")
    print(f"🛡️ Loaded precautions for {len(disease_precautions)} diseases")
    print("=" * 50)
    app.run(debug=True, port=5000)