import pandas as pd
import json

df = pd.read_csv("C:/Users/vasit/OneDrive/Desktop/1601-22-733-088/fish_labels.csv")
class_names = df["species"].unique().tolist()
print(len(class_names))
with open("C:/Users/vasit/OneDrive/Desktop/Hackathons/SIH25/ML-backend/class_names.json", "r") as f:
    class_names = json.load(f)
print(class_names[78])
print(class_names.index("uraspis_secunda"))
print(class_names.index("carangoides_plagiotaenia"))


