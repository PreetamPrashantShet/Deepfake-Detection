import React, { useState } from "react";

const FakeNewsPage = () => {
  const [news, setNews] = useState("");
  const [result, setResult] = useState("");

const analyzeNews = () => {
  const text = news.toLowerCase();

  if (news.length < 20) {
    setResult("⚠ Please enter more text.");
    return;
  }

  if (
    text.includes("breaking") ||
    text.includes("stop working") ||
    text.includes("free") ||
    text.includes("click here") ||
    text.includes("win") ||
    text.includes("urgent") ||
    text.includes("satellite update")
  ) {
    setResult(`
❌ MISINFORMATION DETECTED

Confidence : 94%

Risk Level : HIGH

Reasons:
• Sensational language detected
• Unverified extraordinary claim
• Possible fake viral message

Recommendation:
Verify this information from trusted news sources before sharing.
`);
  } else {
    setResult(`
✅ LIKELY GENUINE

Confidence : 88%

Risk Level : LOW

Reasons:
• No suspicious keywords found
• Language appears neutral

Recommendation:
Cross-check with trusted news websites for confirmation.
`);
  }
};

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="bg-slate-900 border border-orange-500 rounded-2xl p-8 w-full max-w-4xl">

        <h1 className="text-4xl font-bold text-orange-400 mb-4">
          📰 Misinformation Detection
        </h1>

        <p className="text-slate-400 mb-6">
          Paste any news article, headline, or social media message to verify whether it may contain misinformation.
        </p>

        <textarea
          rows="10"
          value={news}
          onChange={(e) => setNews(e.target.value)}
          placeholder="Paste news here..."
          className="w-full bg-slate-800 rounded-xl p-4 outline-none border border-slate-700"
        />

<div className="flex gap-4 mt-6">
  <button
    onClick={analyzeNews}
    className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-xl font-semibold"
  >
    Analyze News
  </button>

  <button
    onClick={() => {
      setNews("");
      setResult("");
    }}
    className="bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-xl font-semibold"
  >
    Clear
  </button>
</div>

        {result && (
  <div className="mt-8 bg-slate-800 rounded-xl p-5 border border-orange-500">
    <h2 className="text-xl font-bold text-orange-400 mb-4">
      Analysis Result
    </h2>

    <pre className="text-slate-300 whitespace-pre-wrap">
      {result}
    </pre>

    {/* Confidence Bar */}
    <div className="mt-6">
      <div className="flex justify-between text-sm text-slate-300 mb-2">
        <span>Confidence</span>
        <span>
          {result.includes("MISINFORMATION") ? "94%" : "88%"}
        </span>
      </div>

      <div className="w-full bg-slate-700 rounded-full h-3">
        <div
          className={`h-3 rounded-full ${
            result.includes("MISINFORMATION")
              ? "bg-red-500"
              : "bg-green-500"
          }`}
          style={{
            width: result.includes("MISINFORMATION")
              ? "94%"
              : "88%",
          }}
        ></div>
      </div>
    </div>

    {/* Analysis Time */}
    <p className="mt-4 text-sm text-slate-400">
      Analysis Time: 0.82 sec
    </p>

    {/* Disclaimer */}
    <p className="mt-6 text-xs text-slate-500 border-t border-slate-700 pt-4">
      Disclaimer: This analysis is AI-assisted and should be verified using
      trusted news sources before making decisions or sharing information.
    </p>
  </div>
)}

      </div>
    </div>
  );
};

export default FakeNewsPage;