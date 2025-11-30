import { useState } from "react";

// Dummy AI function — replace with backend later
function analyzePackaging(image) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        fontIssue: true,
        logoIssue: false,
        colorIssue: true,
        hologramMissing: false,
        score: 62,
      });
    }, 1500);
  });
}

export default function ImageUpload({ qrData, onComplete }) {
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadHandler = async (e) => {
    const file = e.target.files[0];
    setPreview(URL.createObjectURL(file));
    setLoading(true);

    const result = await analyzePackaging(file);
    onComplete(result);
  };

  return (
    <div className="upload-container">
      <h2>QR Scanned Successfully!</h2>
      <p>Upload medicine strip image</p>

      <input type="file" accept="image/*" onChange={uploadHandler} />

      {preview && <img src={preview} className="preview-img" />}

      {loading && <p className="loading-text">Analyzing...</p>}
    </div>
  );
}
