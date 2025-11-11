import { useState } from "react";

export default function Home() {
  const [mode, setMode] = useState("Paragraph");
  const [inputText, setInputText] = useState("");
  const [summary, setSummary] = useState("");
  const [length, setLength] = useState(75);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const modes = ["Paragraph", "Bullet Points", "Custom"];

  const handleSummarize = async () => {
    setLoading(true);
    setError("");
    setSummary("");
    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: inputText,
          min_words: length,
          max_words: length,
          mode,
        }),
      });
      const data = await res.json();
      setLoading(false);
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }
      setSummary(data.summary || "No summary returned.");
    } catch (err) {
      setLoading(false);
      setError("Network error: " + err.message);
    }
  };

  return (
    <div
      style={{
        maxWidth: "950px",
        margin: "40px auto",
        background: "#fff",
        borderRadius: "18px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.05)",
        padding: "32px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Mode Selector */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "22px" }}>
        {modes.map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            style={{
              flex: 1,
              padding: "10px 0",
              borderRadius: "8px",
              border: "1px solid #159A6F",
              background: mode === m ? "#159A6F" : "#fff",
              color: mode === m ? "#fff" : "#159A6F",
              fontWeight: "600",
              fontSize: "15px",
              cursor: "pointer",
            }}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Summary Length Slider */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "24px",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <span style={{ color: "#555", fontWeight: 500 }}>Summary Length:</span>
        <span>Short</span>
        <input
          type="range"
          min={50}
          max={100}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          style={{ width: "180px", accentColor: "#159A6F" }}
        />
        <span>Long</span>
        <span
          style={{
            padding: "4px 10px",
            background: "#F4F9F6",
            borderRadius: "12px",
            color: "#159A6F",
            fontWeight: 600,
            fontSize: "14px",
            marginLeft: "6px",
          }}
        >
          {length} words
        </span>
      </div>

      {/* Input & Output Section */}
      <div
        style={{
          display: "flex",
          gap: "28px",
          height: "400px", // fixed height for both boxes
        }}
      >
        {/* Input Box */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "1px solid #e0e0e0",
            borderRadius: "12px",
            padding: "16px",
            background: "#F8FDFB",
          }}
        >
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder='Enter or paste your text here (max:300 word)'
            style={{
              flex: 1,
              width: "100%",
              border: "none",
              outline: "none",
              fontSize: "16px",
              background: "transparent",
              resize: "none",
              lineHeight: "1.6",
            }}
          />
          <div style={{ textAlign: "center", marginTop: "16px" }}>
            <button
              onClick={handleSummarize}
              disabled={loading || !inputText}
              style={{
                padding: "12px 0",
                borderRadius: "25px",
                background: loading ? "#ccc" : "#159A6F",
                color: "#fff",
                fontWeight: "bold",
                fontSize: "16px",
                border: "none",
                width: "60%",
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "Summarizing..." : "Summarize"}
            </button>
            {error && (
              <p style={{ color: "red", marginTop: "10px", fontSize: "14px" }}>
                {error}
              </p>
            )}
          </div>
        </div>

        {/* Output Box */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "1px solid #e0e0e0",
            borderRadius: "12px",
            padding: "16px",
            background: "#F4F9F6",
          }}
        >
          <div>
            <div
              style={{
                color: "#6c757d",
                marginBottom: "12px",
                fontSize: "15px",
              }}
            >
              {inputText
                ? `${inputText.split(/[.!?]\s/).length} sentences • ${
                    inputText.split(/\s+/).length
                  } words`
                : "0 sentences • 0 words"}
            </div>
            <div
              style={{
                fontSize: "16px",
                color: "#333",
                whiteSpace: "pre-line",
                lineHeight: "1.6",
                minHeight: "200px",
              }}
            >
              {summary ? summary : "Summary will appear here..."}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "10px",
              marginTop: "10px",
            }}
          >
            <button
              style={{
                padding: "8px 18px",
                borderRadius: "20px",
                background: "#fff",
                border: "1px solid #159A6F",
                color: "#159A6F",
                fontWeight: "bold",
                fontSize: "14px",
                cursor: "pointer",
              }}
              disabled={!summary}
            >
              Paraphrase
            </button>
            <button
              onClick={() => summary && navigator.clipboard.writeText(summary)}
              disabled={!summary}
              style={{
                padding: "8px 16px",
                borderRadius: "20px",
                background: "#159A6F",
                color: "#fff",
                fontWeight: "bold",
                fontSize: "14px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Copy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
