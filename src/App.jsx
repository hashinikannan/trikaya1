import { useState } from "react";
import QRScanner from "./components/QRScanner.jsx";
import ImageUpload from "./components/ImageUpload.jsx";
import ResultPage from "./components/ResultPage.jsx";
import { medicinesDB } from "./data/medicines.js";
import "./App.css";

export default function App() {
  const [step, setStep] = useState(1);
  const [medicine, setMedicine] = useState(null);
  const [error, setError] = useState(null);

  const handleQRScan = (qrValue) => {
    const found = medicinesDB.find((m) => m.qr === qrValue);

    if (!found) {
      setError("Invalid or Unknown QR Code");
      setStep(99); // error page
      return;
    }

    setMedicine(found);
    setStep(2);
  };

  return (
    <div className="app-container">
      {step === 1 && <QRScanner onScan={handleQRScan} />}

      {step === 99 && (
        <div className="error-box">
          <h1>❌ QR Not Recognized</h1>
          <p>{error}</p>
        </div>
      )}

      {step === 2 && (
        <div className="medicine-details">
          <h2>Medicine Found ✔️</h2>

          <p><strong>Name:</strong> {medicine.name}</p>
          <p><strong>Manufacturer:</strong> {medicine.manufacturer}</p>
          <p><strong>Manufactured Date:</strong> {medicine.mfgDate}</p>
          <p><strong>Expiry Date:</strong> {medicine.expiry}</p>
          <p><strong>Batch No:</strong> {medicine.batch}</p>

          <button onClick={() => setStep(3)}>Next → Upload Image</button>
        </div>
      )}

      {step === 3 && (
        <ImageUpload
          medicine={medicine}
          onComplete={(res) => {
            setStep(4);
          }}
        />
      )}

      {step === 4 && <ResultPage />}
    </div>
  );
}
