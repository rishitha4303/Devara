from flask import Flask, request, jsonify
import tensorflow as tf
import numpy as np
import json
from flask_cors import CORS 
from PIL import Image

app = Flask(__name__)
CORS(app)
# -----------------------------
# LOAD MODEL & CLASS NAMES
# -----------------------------
MODEL_PATH = "fish_model_new_new.keras"
CLASS_NAMES_PATH = "class_names.json"

model = tf.keras.models.load_model(MODEL_PATH, safe_mode=False)


with open(CLASS_NAMES_PATH, "r") as f:
    class_names = json.load(f)

IMG_SIZE = 224

# -----------------------------
# IMAGE PREPROCESSING
# -----------------------------
def preprocess_image(file):
    """Load and preprocess image from uploaded file"""
    img = Image.open(file).convert("RGB")
    img = img.resize((IMG_SIZE, IMG_SIZE))
    img = np.array(img) / 255.0
    img = np.expand_dims(img, axis=0)  # batch dimension
    return img

# -----------------------------
# PREDICTION ENDPOINT
# -----------------------------
@app.route("/predict", methods=["POST"])
def predict():
    if "file" not in request.files:
        return jsonify({"error": "No file provided"}), 400
    
    file = request.files["file"]
    img = preprocess_image(file)
    
    prediction = model.predict(img)
    class_index = int(np.argmax(prediction[0]))
    predicted_species = class_names[class_index]
    
    return jsonify({
        "predicted_class_index": class_index,
        "predicted_species": predicted_species
    })

# -----------------------------
# RUN SERVER
# -----------------------------
if __name__ == "__main__":
    app.run(debug=True)
