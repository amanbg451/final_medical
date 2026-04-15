from flask import Flask, render_template, request
from engine.ml_engine import predict_disease
from engine.reasoning import check_emergency
from data.loader import load_knowledge_base

app = Flask(__name__)

# Load knowledge base once
diseases, emergency_symptoms, disease_details = load_knowledge_base()

# Extract all unique symptoms for dropdown
all_symptoms = sorted({
    s for d in diseases for s in d["symptoms"]
})


# -------------------------------------------------
# Home Route
# -------------------------------------------------
@app.route("/")
def home():
    return render_template("index.html", symptoms=all_symptoms)


# -------------------------------------------------
# Prediction Route - ML ONLY
# -------------------------------------------------
@app.route("/predict", methods=["POST"])
def predict():

    age = request.form.get("age")
    gender = request.form.get("gender")
    symptoms_input = request.form.get("symptoms", "")

    symptom_lines = symptoms_input.strip().split("\n")
    parsed_symptoms = []

    # ---------------------------------------------
    # Parse Symptoms
    # ---------------------------------------------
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

    # ML Prediction
    results = predict_disease(profile)

# Remove 0% diseases and limit to top 3
    results = sorted([(d, s) for d, s in results if s > 0], key=lambda x: x[1], reverse=True)[:3]

    # Emergency detection
    emergency_flag = check_emergency(profile, results, emergency_symptoms)

    return render_template(
        "result.html",
        results=results,
        disease_details=disease_details,
        emergency=emergency_flag,
        mode="Machine Learning"
    )

# -------------------------------------------------
# Additional Pages
# -------------------------------------------------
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


# -------------------------------------------------
# Run App
# -------------------------------------------------
if __name__ == "__main__":
    app.run(debug=True)

