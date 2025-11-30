import { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function QRScanner({ onScan }) {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      {
        fps: 10,
        qrbox: 250,
      },
      false
    );

    scanner.render(
      (decodedText) => {
        onScan(decodedText);
        scanner.clear();
      },
      (error) => {
        // ignore continuous errors
      }
    );

    return () => {
      scanner.clear();
    };
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Scan Medicine QR Code</h2>
      <div id="qr-reader" style={{ width: "300px", margin: "20px auto" }}></div>
    </div>
  );
}
