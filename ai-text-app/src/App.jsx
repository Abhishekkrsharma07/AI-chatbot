import { useState } from "react";
import axios from "axios";

function App() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setResponse("");

    try {
      const res = await axios.post("http://localhost:5000/generate", { prompt });
      setResponse(res.data.reply);
    } catch (err) {
  console.log(err);
  setResponse("Error: " + (err.response?.data?.error || err.message));
}

    setLoading(false);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🤖 Simple AI Text Generator</h2>

      <textarea
        rows="4"
        style={{ width: "100%", padding: "10px" }}
        placeholder="Enter your prompt..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button
        onClick={handleGenerate}
        style={{
          marginTop: "10px",
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        {loading ? "Generating..." : "Generate"}
      </button>

      <h3 style={{ marginTop: "20px" }}>AI Response:</h3>
      <div
        style={{
          background: "#f2f2f2",
          padding: "10px",
          minHeight: "80px",
        }}
      >
        {response}
      </div>
    </div>
  );
}

export default App;
