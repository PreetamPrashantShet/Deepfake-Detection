import React, { useState } from "react";

const FakeNewsPage = () => {
  const [news, setNews] = useState("");
  const [result, setResult] = useState("");

  const analyzeNews = () => {
    if (news.length < 20) {
      setResult("⚠ Please enter more text.");
      return;
    }

    setResult("✅ This is a Demo Analysis.\nConfidence: 91%\nStatus: Real News");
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

        <button
          onClick={analyzeNews}
          className="mt-6 bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-xl font-semibold"
        >
          Analyze News
        </button>

        {result && (
          <div className="mt-8 bg-slate-800 rounded-xl p-5 border border-orange-500">
            <h2 className="text-xl font-bold text-orange-400 mb-2">
              Analysis Result
            </h2>

            <pre className="text-slate-300 whitespace-pre-wrap">
              {result}
            </pre>
          </div>
        )}

      </div>
    </div>
  );
};

export default FakeNewsPage;