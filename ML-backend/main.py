import pandas as pd
import tensorflow as tf
import os
import json

# Parameters
IMG_SIZE = 224
BATCH_SIZE = 32
EPOCHS = 10
FINE_TUNE_EPOCHS = 5

# File paths
IMAGE_FOLDER = "C:/Users/vasit/Downloads/archive/Fish_Data/images/raw_images"
CSV_FILE = "C:/Users/vasit/OneDrive/Desktop/1601-22-733-088/fish_labels.csv"

# Load CSV
df = pd.read_csv(CSV_FILE)

# Get class names and map to indices
class_names = df["species"].unique().tolist()
class_to_idx = {name: i for i, name in enumerate(class_names)}

# Prepare dataset
def load_image(filename, label):
    img = tf.io.read_file(filename)
    img = tf.image.decode_jpeg(img, channels=3)
    img = tf.image.resize(img, [IMG_SIZE, IMG_SIZE])
    img = img / 255.0
    return img, label

filepaths = [os.path.join(IMAGE_FOLDER, fname) for fname in df["filename"].values]
labels = [class_to_idx[label] for label in df["species"].values]

ds = tf.data.Dataset.from_tensor_slices((filepaths, labels))
ds = ds.map(load_image, num_parallel_calls=tf.data.AUTOTUNE)

# Train/validation split
train_size = int(0.8 * len(df))
train_ds = ds.take(train_size).shuffle(1000).batch(BATCH_SIZE).prefetch(tf.data.AUTOTUNE)
val_ds = ds.skip(train_size).batch(BATCH_SIZE).prefetch(tf.data.AUTOTUNE)

# Build MobileNetV2 model
base_model = tf.keras.applications.MobileNetV2(
    input_shape=(IMG_SIZE, IMG_SIZE, 3),
    include_top=False,
    weights="imagenet"
)
base_model.trainable = False

model = tf.keras.Sequential([
    base_model,
    tf.keras.layers.GlobalAveragePooling2D(),
    tf.keras.layers.Dense(len(class_names), activation="softmax")
])

model.compile(
    optimizer=tf.keras.optimizers.Adam(learning_rate=0.0001),
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

# Train base model (frozen)
history = model.fit(train_ds, validation_data=val_ds, epochs=EPOCHS)

# Fine-tune deeper layers
base_model.trainable = True
for layer in base_model.layers[:100]:
    layer.trainable = False

model.compile(
    optimizer=tf.keras.optimizers.Adam(learning_rate=1e-5),
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

history_fine = model.fit(train_ds, validation_data=val_ds, epochs=FINE_TUNE_EPOCHS)

# Save trained model
model.save("fish_model.keras")


# Save class names for React frontend
with open("class_names.json", "w") as f:
    json.dump(class_names, f)

print("✅ Training complete! Model and class_names.json saved.")
