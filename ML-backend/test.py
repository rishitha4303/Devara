import tensorflow as tf
import json
import numpy as np

# Load the trained model
model = tf.keras.models.load_model("C:/Users/vasit/OneDrive/Desktop/Hackathons/sih/fish_model.keras")

IMG_SIZE = 224

# Path to a test image
img_path = "C:/Users/vasit/Downloads/archive/Fish_Data/images/raw_images/thalassoma_jansenii_6.jpg"
# Load class names from JSON
with open("C:/Users/vasit/OneDrive/Desktop/Hackathons/sih/class_names.json", "r") as f:
    class_names = json.load(f)

# Load and preprocess the image
img = tf.io.read_file(img_path)
img = tf.image.decode_jpeg(img, channels=3)
img = tf.image.resize(img, [IMG_SIZE, IMG_SIZE])
img = img / 255.0
img = tf.expand_dims(img, axis=0)  # add batch dimension

# Make prediction
prediction = model.predict(img)
print("Raw prediction:", prediction)

# Get the predicted class index
class_index = np.argmax(prediction[0])
print("Predicted class index:", class_index)

# Map index to species name using loaded class_names
predicted_species = class_names[class_index]
print("Predicted species:", predicted_species)

