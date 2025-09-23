import React, { useState } from "react";
import axios from "axios";

function ImageUpload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("http://127.0.0.1:5000/predict", formData);
      console.log(response.data);
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Prediction failed");
    }
  };

  const styles = {
    container: {
      minHeight: "100vh",
      minWidth: "100vw",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      position: "relative",
      overflow: "hidden",
    },
    videoBg: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      zIndex: -1, // keeps it behind everything
    },
    glassBox: {
      background: "rgba(255, 255, 255, 0.25)",
      backdropFilter: "blur(15px) saturate(180%)",
      WebkitBackdropFilter: "blur(15px) saturate(180%)",
      borderRadius: "20px",
      border: "1px solid rgba(255, 255, 255, 0.3)",
      padding: "40px",
      boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
      width: "100%",
      maxWidth: "480px",
      textAlign: "center",
      zIndex: 1,
    },
    title: {
      color: "#fff",
      fontSize: "28px",
      fontWeight: "700",
      marginBottom: "25px",
      textShadow: "0 2px 6px rgba(0,0,0,0.3)",
    },
    fileInput: {
      display: "block",
      margin: "20px auto",
      padding: "10px",
      borderRadius: "10px",
      background: "rgba(255,255,255,0.8)",
      border: "1px solid rgba(0,0,0,0.1)",
      cursor: "pointer",
    },
    button: {
      background: "rgba(255,255,255,0.3)",
      color: "#fff",
      border: "none",
      padding: "12px 30px",
      borderRadius: "14px",
      fontSize: "16px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
      boxShadow: "0 5px 18px rgba(0,0,0,0.25)",
      marginBottom: "20px",
    },
    resultContainer: {
      background: "rgba(255, 255, 255, 0.85)",
      borderRadius: "15px",
      padding: "20px",
      marginTop: "20px",
      textAlign: "left",
      boxShadow: "0 5px 20px rgba(0,0,0,0.15)",
    },
    resultTitle: {
      color: "#222",
      fontSize: "20px",
      fontWeight: "600",
      marginBottom: "10px",
    },
    resultText: {
      color: "#444",
      fontSize: "14px",
      margin: "5px 0",
    },
  };

  return (
    <div style={styles.container}>
      {/* 🔥 Background video */}
      <video autoPlay muted loop style={styles.videoBg}>
        <source src="/background.mp4" type="video/mp4" />
      </video>

      {/* Glass Card */}
      <div style={styles.glassBox}>
        <h2 style={styles.title}>Species Prediction</h2>

        <input type="file" onChange={handleFileChange} style={styles.fileInput} />

        <button
          onClick={handleUpload}
          style={styles.button}
          onMouseEnter={(e) =>
            (e.target.style.background = "rgba(255,255,255,0.5)")
          }
          onMouseLeave={(e) =>
            (e.target.style.background = "rgba(255,255,255,0.3)")
          }
        >
          Predict
        </button>

        {result && (
          <div style={styles.resultContainer}>
            <h3 style={styles.resultTitle}>
              Predicted Species: {result.predicted_species}
            </h3>
            <p style={styles.resultText}>
              Class Index: {result.predicted_class_index}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ImageUpload;
