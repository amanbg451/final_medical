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
# LOAD DISEASE DETAILS FROM MULTIPLE CSV FILES
# (Combining data from both 'data/' and 'raw_data/' folders)
# ==================================================

def get_base_path():
    """Get the base directory path"""
    return os.path.dirname(__file__)

def load_disease_descriptions():
    """Load disease descriptions from raw_data/description.csv"""
    disease_descriptions = {}
    file_path = os.path.join(get_base_path(), 'raw_data', 'description.csv')
    
    try:
        with open(file_path, 'r', encoding='utf-8') as file:
            reader = csv.DictReader(file)
            for row in reader:
                disease_name = row.get('Disease') or row.get('disease') or row.get('Disease Name')
                description = row.get('Description') or row.get('description') or row.get('Desc')
                if disease_name and description:
                    disease_descriptions[disease_name.strip().lower()] = description.strip()
        print(f"✅ Loaded {len(disease_descriptions)} disease descriptions from raw_data/description.csv")
    except Exception as e:
        print(f"⚠️ Error loading raw_data/description.csv: {e}")
    
    return disease_descriptions

def load_disease_medications():
    """Load medications from raw_data/medications.csv"""
    disease_medications = {}
    file_path = os.path.join(get_base_path(), 'raw_data', 'medications.csv')
    
    try:
        with open(file_path, 'r', encoding='utf-8') as file:
            reader = csv.DictReader(file)
            for row in reader:
                disease_name = row.get('Disease') or row.get('disease')
                medication = row.get('Medication') or row.get('medication') or row.get('Medications')
                if disease_name and medication:
                    disease_key = disease_name.strip().lower()
                    if disease_key not in disease_medications:
                        disease_medications[disease_key] = []
                    disease_medications[disease_key].append(medication.strip())
        print(f"✅ Loaded medications for {len(disease_medications)} diseases from raw_data/medications.csv")
    except Exception as e:
        print(f"⚠️ Error loading raw_data/medications.csv: {e}")
    
    return disease_medications

def load_disease_diets():
    """Load diet recommendations from raw_data/diets.csv"""
    disease_diets = {}
    file_path = os.path.join(get_base_path(), 'raw_data', 'diets.csv')
    
    try:
        with open(file_path, 'r', encoding='utf-8') as file:
            reader = csv.DictReader(file)
            for row in reader:
                disease_name = row.get('Disease') or row.get('disease')
                diet = row.get('Diet') or row.get('diet') or row.get('Diet_Plan')
                if disease_name and diet:
                    disease_key = disease_name.strip().lower()
                    if disease_key not in disease_diets:
                        disease_diets[disease_key] = []
                    disease_diets[disease_key].append(diet.strip())
        print(f"✅ Loaded diets for {len(disease_diets)} diseases from raw_data/diets.csv")
    except Exception as e:
        print(f"⚠️ Error loading raw_data/diets.csv: {e}")
    
    return disease_diets

def load_disease_precautions():
    """Load precautions from raw_data/Disease_precaution.csv"""
    disease_precautions = {}
    file_path = os.path.join(get_base_path(), 'raw_data', 'Disease_precaution.csv')
    
    try:
        with open(file_path, 'r', encoding='utf-8') as file:
            reader = csv.DictReader(file)
            for row in reader:
                disease_name = row.get('Disease') or row.get('disease')
                precaution = row.get('Precaution') or row.get('precaution')
                if disease_name and precaution:
                    disease_key = disease_name.strip().lower()
                    if disease_key not in disease_precautions:
                        disease_precautions[disease_key] = []
                    disease_precautions[disease_key].append(precaution.strip())
        print(f"✅ Loaded precautions for {len(disease_precautions)} diseases from raw_data/Disease_precaution.csv")
    except Exception as e:
        print(f"⚠️ Error loading raw_data/Disease_precaution.csv: {e}")
    
    return disease_precautions

def load_general_advices():
    """Load disease-specific diet/workout advice from raw_data/General_Advices.csv"""
    disease_advice = {}
    file_path = os.path.join(get_base_path(), 'raw_data', 'General_Advices.csv')
    
    try:
        with open(file_path, 'r', encoding='utf-8') as file:
            reader = csv.DictReader(file)
            for row in reader:
                disease_name = row.get('disease', '').strip()
                advice = row.get('workout', '').strip()
                
                if disease_name and advice:
                    disease_key = disease_name.lower().strip()
                    if disease_key not in disease_advice:
                        disease_advice[disease_key] = []
                    disease_advice[disease_key].append(advice)
        print(f"✅ Loaded {sum(len(v) for v in disease_advice.values())} advice items for {len(disease_advice)} diseases from raw_data/General_Advices.csv")
    except Exception as e:
        print(f"⚠️ Error loading raw_data/General_Advices.csv: {e}")
    
    return disease_advice

def load_disease_info_from_data_folder():
    """Load disease info from data/disease_info.csv (fallback)"""
    disease_info = {}
    file_path = os.path.join(get_base_path(), 'data', 'disease_info.csv')
    
    try:
        with open(file_path, 'r', encoding='utf-8') as file:
            reader = csv.DictReader(file)
            for row in reader:
                disease_name = row.get('Disease', '').strip()
                if disease_name:
                    disease_info[disease_name.lower()] = {
                        'description': row.get('Description', '').strip(),
                        'medications': row.get('Medications', '').strip(),
                        'diets': row.get('Diets', '').strip(),
                        'advice': row.get('Advice', '').strip()
                    }
        print(f"✅ Loaded {len(disease_info)} disease info records from data/disease_info.csv")
    except Exception as e:
        print(f"⚠️ Error loading data/disease_info.csv: {e}")
    
    return disease_info

def load_disease_precautions_from_data_folder():
    """Load precautions from data/disease_precautions.csv (fallback)"""
    disease_precautions = {}
    file_path = os.path.join(get_base_path(), 'data', 'disease_precautions.csv')
    
    try:
        with open(file_path, 'r', encoding='utf-8') as file:
            reader = csv.DictReader(file)
            for row in reader:
                disease_name = row.get('Disease', '').strip()
                precaution = row.get('Precaution', '').strip()
                if disease_name and precaution:
                    disease_key = disease_name.lower()
                    if disease_key not in disease_precautions:
                        disease_precautions[disease_key] = []
                    disease_precautions[disease_key].append(precaution)
        print(f"✅ Loaded precautions for {len(disease_precautions)} diseases from data/disease_precautions.csv")
    except Exception as e:
        print(f"⚠️ Error loading data/disease_precautions.csv: {e}")
    
    return disease_precautions

# Load all disease data from both folders
print("\n" + "="*50)
print("📂 LOADING DISEASE DATA FROM CSV FILES")
print("="*50)

# Load from raw_data folder
descriptions = load_disease_descriptions()
medications_list = load_disease_medications()
diets_list = load_disease_diets()
precautions_list = load_disease_precautions()
advice_list = load_general_advices()

# Load from data folder (fallback)
disease_info_fallback = load_disease_info_from_data_folder()
disease_precautions_fallback = load_disease_precautions_from_data_folder()

# Merge all data into a single dictionary
def get_complete_disease_details(disease_name):
    """Get complete disease details by merging data from all sources"""
    disease_key = disease_name.lower().strip()
    
    # Start with empty details - ADVICE AS LIST (important for frontend)
    details = {
        'description': '',
        'medications': '',
        'diets': '',
        'advice': [],  # LIST, not string
        'precautions': []
    }
    
    # Get description (priority: raw_data > data folder)
    if disease_key in descriptions:
        details['description'] = descriptions[disease_key]
    elif disease_key in disease_info_fallback:
        details['description'] = disease_info_fallback[disease_key].get('description', '')
    
    # Get medications (priority: raw_data > data folder)
    if disease_key in medications_list:
        details['medications'] = ', '.join(medications_list[disease_key])
    elif disease_key in disease_info_fallback:
        details['medications'] = disease_info_fallback[disease_key].get('medications', '')
    
    # Get diets (priority: raw_data > data folder)
    if disease_key in diets_list:
        details['diets'] = ', '.join(diets_list[disease_key])
    elif disease_key in disease_info_fallback:
        details['diets'] = disease_info_fallback[disease_key].get('diets', '')
    
    # Get advice from General_Advices.csv (this is a list of items)
    if disease_key in advice_list:
        details['advice'] = advice_list[disease_key]  # This is a list
    elif disease_key in disease_info_fallback:
        # Convert string advice to list for consistency
        advice_str = disease_info_fallback[disease_key].get('advice', '')
        if advice_str:
            details['advice'] = [advice_str]  # Wrap in list
        else:
            details['advice'] = ["Consult a healthcare professional for proper guidance."]
    
    # Get precautions (priority: raw_data > data folder)
    if disease_key in precautions_list:
        details['precautions'] = precautions_list[disease_key]
    elif disease_key in disease_precautions_fallback:
        details['precautions'] = disease_precautions_fallback[disease_key]
    
    # Set default values if empty
    if not details['description']:
        details['description'] = f"No detailed description available for {disease_name}."
    if not details['medications']:
        details['medications'] = "No medication information available. Please consult a doctor."
    if not details['diets']:
        details['diets'] = "No diet recommendations available. Maintain a balanced diet."
    if not details['advice']:
        details['advice'] = ["Consult a healthcare professional for proper guidance."]
    if not details['precautions']:
        details['precautions'] = ["Consult a healthcare professional for proper guidance."]
    
    return details

print(f"\n📊 Summary:")
print(f"   - Descriptions: {len(descriptions)}")
print(f"   - Medications: {len(medications_list)}")
print(f"   - Diets: {len(diets_list)}")
print(f"   - Precautions: {len(precautions_list)}")
print(f"   - Advice Items: {sum(len(v) for v in advice_list.values())} for {len(advice_list)} diseases")
print("="*50 + "\n")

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
        
        # Get detailed information from merged data
        main_details = get_complete_disease_details(top_disease)
        
        # Get details for other predictions
        all_predictions_with_details = []
        for disease, confidence in top_results:
            details = get_complete_disease_details(disease)
            all_predictions_with_details.append({
                "disease": disease,
                "confidence": confidence,
                "description": details['description'],
                "medications": details['medications'],
                "diets": details['diets'],
                "advice": details['advice'],  # This is now a list
                "precautions": details['precautions']
            })
        
        prediction_result = {
            "top_disease": top_disease,
            "confidence": top_confidence,
            "all_predictions": all_predictions_with_details,
            "description": main_details['description'],
            "medications": main_details['medications'],
            "diets": main_details['diets'],
            "advice": main_details['advice'],  # This is now a list
            "precautions": main_details['precautions']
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
    print("\n" + "="*50)
    print("🚀 Starting Swasthya Rakshak Backend Server")
    print("="*50)
    print(f"📊 Loaded {len(all_symptoms)} unique symptoms")
    print(f"📋 Total diseases in knowledge base: {len(diseases)}")
    print("="*50 + "\n")
    app.run(debug=True, port=5000)