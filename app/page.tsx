"use client";
import { useState } from "react";

export default function Home() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  async function createTHOUGHT() {
  if (!idea) return alert("First write your thought");

  setLoading(true);
  setResult(null);

  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idea }),
    });

    const text = await res.text();
    const data = JSON.parse(text);

    if (data.error) {
      alert(data.error + ": " + (data.details || data.message || ""));
      setLoading(false);
      return;
    }

    setResult(data);
  } catch (err) {
    alert("Response parse error: " + err);
  }

  setLoading(false);
}

  return (
    <main style={{ minHeight: "100vh", background: "black", color: "white", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ width: "100%", maxWidth: "600px" }}>
        <h1 style={{ textAlign: "center" }}>ROHIT AI</h1>

        <textarea
          placeholder="Write here your thought..."
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          style={{
            width: "100%",
            height: "150px",
            marginTop: "20px",
            padding: "10px",
            background: "#111",
            color: "white",
            border: "1px solid #444",
          }}
        />

        <button
          onClick={createTHOUGHT}
          style={{
            width: "100%",
            marginTop: "15px",
            padding: "10px",
            background: "#2563eb",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          {loading ? "Creating..." : "Create Thought"}
        </button>

        {result && (
          <div style={{ marginTop: "20px", background: "#111", padding: "15px" }}>
            <h3>Story</h3>
            <p>{result.story}</p>

            <h3>Scenes</h3>
            <ul>
              {result.scenes.map((s: string, i: number) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}
