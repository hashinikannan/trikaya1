export default function ResultPage({ analysis }) {
  const original = analysis.score >= 80;

  return (
    <div className={original ? "result-page green" : "result-page red"}>
      <h1>{original ? "ORIGINAL MEDICINE" : "FAKE / TAMPERED"}</h1>

      <div className="result-box">
        <p><strong>Font Size Issue:</strong> {analysis.fontIssue ? "Detected" : "Clear"}</p>
        <p><strong>Logo Issue:</strong> {analysis.logoIssue ? "Detected" : "Clear"}</p>
        <p><strong>Color Shade Issue:</strong> {analysis.colorIssue ? "Detected" : "Clear"}</p>
        <p><strong>Hologram Missing:</strong> {analysis.hologramMissing ? "Yes" : "No"}</p>
        <p className="score">Authenticity Score: {analysis.score}%</p>
      </div>

      <p className="thanks">Thank you for verifying!</p>
    </div>
  );
}
