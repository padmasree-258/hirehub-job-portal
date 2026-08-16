import { useState } from "react";

const API_BASE = "http://127.0.0.1:5000";

export default function ResumeAnalysis() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    if (!file) return alert("Select a resume first");

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setLoading(true);

      const res = await fetch(`${API_BASE}/user/resume/analyze-resume`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setResult(data.analysis || data);
    } catch (err) {
      console.error(err);
      alert("Error analyzing resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f1220",
        color: "#e2e8f0",
        padding: 30,
      }}
    >
      <h1 style={{ fontSize: 26, marginBottom: 10 }}>Resume Analysis</h1>
      <p style={{ color: "#64748b", marginBottom: 20 }}>
        Upload your resume and get AI-powered insights
      </p>

      {/* Upload Box */}
      <div
        style={{
          background: "#1a1f35",
          padding: 20,
          borderRadius: 16,
          border: "1px solid rgba(99,102,241,0.15)",
          maxWidth: 500,
        }}
      >
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
          style={{
            marginBottom: 15,
            color: "#cbd5e1",
          }}
        />

        <br />

        <button
          onClick={handleUpload}
          disabled={loading}
          style={{
            padding: "10px 16px",
            background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
            color: "#fff",
            border: "none",
            borderRadius: 10,
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div
          style={{
            marginTop: 25,
            background: "#1a1f35",
            padding: 20,
            borderRadius: 16,
            border: "1px solid rgba(99,102,241,0.15)",
            whiteSpace: "pre-wrap",
          }}
        >
          <h3 style={{ marginBottom: 10 }}>AI Analysis</h3>
          <p style={{ color: "#cbd5e1" }}>{result}</p>
        </div>
      )}
    </div>
  );
}