
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

# Load trained Random Forest model
MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "crop_model.pkl"
)

model = joblib.load(MODEL_PATH)

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "success": True,
        "message": "AgroSmart AI Crop Prediction API is running!"
    })


@app.route("/predict", methods=["POST"])
def predict():

    try:
        data = request.get_json()

        features = [
            "N",
            "P",
            "K",
            "temperature",
            "humidity",
            "ph",
            "rainfall"
        ]

        values = [
            float(data["nitrogen"]),
            float(data["phosphorus"]),
            float(data["potassium"]),
            float(data["temperature"]),
            float(data["humidity"]),
            float(data["ph"]),
            float(data["rainfall"])
        ]

        input_data = pd.DataFrame(
            [values],
            columns=features
        )

        # Get crop probabilities
        probabilities = model.predict_proba(input_data)[0]

        # Select top 3 crops
        top_indices = probabilities.argsort()[-3:][::-1]

        recommendations = []

        for index in top_indices:
            recommendations.append({
                "crop": str(model.classes_[index]),
                "confidence": round(
                    float(probabilities[index]) * 100, 2
                )
            })

        return jsonify({
            "success": True,
            "recommendations": recommendations
        })

    except (KeyError, TypeError, ValueError) as error:
        return jsonify({
            "success": False,
            "message": "Please provide all seven valid numeric inputs.",
            "error": str(error)
        }), 400

    except Exception as error:
        return jsonify({
            "success": False,
            "message": "Crop prediction failed.",
            "error": str(error)
        }), 500


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5001,
        debug=True
    )
