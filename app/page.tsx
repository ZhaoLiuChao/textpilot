"use client";

import { useState } from "react";

type Result = {
  words: number;
  characters: number;
  lines: number;
};

export default function Home() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyze() {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "分析失败");
      }

      setResult(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "请求失败");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <header className="header">
        <h1>TextPilot SaaS</h1>
        <span>Smart Text Analytics</span>
      </header>

      <section className="panel">
        <h2>My First Production SaaS</h2>
        <p>输入文本，快速获得详细统计结果。</p>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="请在这里输入文本..."
          maxLength={100000}
        />

        <div className="actions">
          <span>{[...text].length} / 100000</span>
          <button onClick={analyze} disabled={loading || !text.trim()}>
            {loading ? "分析中..." : "开始分析"}
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        {result && (
          <div className="results">
            <div className="stat">
              <strong>{result.words}</strong>
              <span>单词数</span>
            </div>

            <div className="stat">
              <strong>{result.characters}</strong>
              <span>字符数</span>
            </div>

            <div className="stat">
              <strong>{result.lines}</strong>
              <span>行数</span>
            </div>
          </div>
        )}
      </section>

      <footer>TextPilot · Your Simple Productivity Tool</footer>
    </main>
  );
}
