import { useState } from "react";
import Head from "next/head";

const RATING_COLORS = {
  Exceptional: "#6dfabc",
  Strong: "#7c6dfa",
  Moderate: "#fabc6d",
  Weak: "#fa8c6d",
  "Critical Gap": "#fa6d6d",
};

const VERDICT_STYLES = {
  "Strong Pass": { bg: "#6dfabc22", border: "#6dfabc", color: "#6dfabc" },
  Pass: { bg: "#7c6dfa22", border: "#7c6dfa", color: "#7c6dfa" },
  "Conditional Pass": { bg: "#fabc6d22", border: "#fabc6d", color: "#fabc6d" },
  Fail: { bg: "#fa8c6d22", border: "#fa8c6d", color: "#fa8c6d" },
  "Hard Fail": { bg: "#fa6d6d22", border: "#fa6d6d", color: "#fa6d6d" },
};

function ScoreRing({ score, size = 120 }) {
  const r = size / 2 - 10;
  const circumference = 2 * Math.PI * r;
  const progress = (score / 100) * circumference;
  const color =
    score >= 75
      ? "#6dfabc"
      : score >= 60
      ? "#7c6dfa"
      : score >= 45
      ? "#fabc6d"
      : score >= 30
      ? "#fa8c6d"
      : "#fa6d6d";

  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#2a2a3a"
        strokeWidth="8"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${progress} ${circumference}`}
        style={{ transition: "stroke-dasharray 1s ease" }}
      />
      <text
        x={size / 2}
        y={size / 2 + 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={color}
        fontSize={size * 0.22}
        fontWeight="800"
        fontFamily="Syne, sans-serif"
        style={{ transform: `rotate(90deg)`, transformOrigin: `${size / 2}px ${size / 2}px` }}
      >
        {score}
      </text>
    </svg>
  );
}

function AxisCard({ axis, index }) {
  const [open, setOpen] = useState(false);
  const color = RATING_COLORS[axis.rating] || "#7a7a9a";
  const barWidth = `${axis.score}%`;

  return (
    <div
      onClick={() => setOpen(!open)}
      style={{
        background: "#111118",
        border: `1px solid ${open ? color + "55" : "#2a2a3a"}`,
        borderRadius: "12px",
        padding: "16px 20px",
        cursor: "pointer",
        transition: "all 0.2s ease",
        animationDelay: `${index * 0.05}s`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ minWidth: 36, textAlign: "center", fontSize: "18px" }}>
          {["🎯","📊","🧠","🏰","💰","📐","🚀","✅","💎","📈","💼","⚡"][index]}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "13px", color: "#f0f0ff" }}>
              {axis.label}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "11px", color, fontWeight: 500 }}>{axis.rating}</span>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, color, fontSize: "14px" }}>
                {axis.score}
              </span>
            </div>
          </div>
          <div style={{ height: "4px", background: "#2a2a3a", borderRadius: "2px", overflow: "hidden" }}>
            <div
              style={{
                height: "100%",
                width: barWidth,
                background: color,
                borderRadius: "2px",
                transition: "width 1s ease",
                boxShadow: `0 0 8px ${color}66`,
              }}
            />
          </div>
        </div>
      </div>
      {open && (
        <div
          style={{
            marginTop: "14px",
            paddingTop: "14px",
            borderTop: `1px solid ${color}33`,
            color: "#9a9aba",
            fontSize: "13px",
            lineHeight: "1.7",
          }}
        >
          {axis.insight}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (idea.trim().length < 20) {
      setError("Please describe your idea in at least a sentence or two.");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setResult(data);
      setTimeout(() => {
        document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (err) {
      setError(err.message || "Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const verdictStyle = result ? VERDICT_STYLES[result.verdict] || VERDICT_STYLES["Fail"] : {};

  return (
    <>
      <Head>
        <title>Startup Idea Validator — Unicorn CFO</title>
        <meta name="description" content="Run your startup idea through 12 critical axes. Get an honest AI-powered verdict in 30 seconds." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div style={{ minHeight: "100vh", background: "#0a0a0f" }}>
        {/* GRID BG */}
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundImage:
              "linear-gradient(#2a2a3a18 1px, transparent 1px), linear-gradient(90deg, #2a2a3a18 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* GLOW */}
        <div
          style={{
            position: "fixed",
            top: "-200px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "800px",
            height: "600px",
            background: "radial-gradient(ellipse, #7c6dfa18 0%, transparent 70%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        <div style={{ position: "relative", zIndex: 1, maxWidth: "760px", margin: "0 auto", padding: "0 20px" }}>

          {/* HEADER */}
          <header style={{ paddingTop: "48px", paddingBottom: "16px" }}>
            <a
              href="https://unicorncfo.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
            >
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "40px" }}>
                <span style={{ fontSize: "18px" }}>🦄</span>
                <span
                  style={{
                    fontFamily: "Syne, sans-serif",
                    fontWeight: 700,
                    fontSize: "13px",
                    color: "#7a7a9a",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  UNICORN CFO
                </span>
              </div>
            </a>

            <h1
              style={{
                fontFamily: "Syne, sans-serif",
                fontSize: "clamp(36px, 6vw, 58px)",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                marginBottom: "20px",
              }}
            >
              Startup Idea{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #7c6dfa, #fa6d8a)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Validator
              </span>
            </h1>

            <p
              style={{
                color: "#7a7a9a",
                fontSize: "15px",
                maxWidth: "520px",
                lineHeight: 1.7,
                marginBottom: "12px",
              }}
            >
              Describe your startup idea. We run it through{" "}
              <span style={{ color: "#f0f0ff" }}>12 critical axes</span> used by top VCs to evaluate
              early-stage companies — and give you a brutally honest score.
            </p>

            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginTop: "20px" }}>
              {["Problem Clarity", "Market Size", "Moat", "GTM", "Unit Economics", "+7 more"].map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: "11px",
                    color: "#4a4a6a",
                    border: "1px solid #2a2a3a",
                    borderRadius: "4px",
                    padding: "3px 8px",
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {/* INPUT SECTION */}
          <section style={{ marginTop: "48px" }}>
            <label
              style={{
                display: "block",
                fontFamily: "Syne, sans-serif",
                fontWeight: 700,
                fontSize: "13px",
                color: "#7a7a9a",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "12px",
              }}
            >
              Your Startup Idea
            </label>

            <textarea
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="e.g. A B2B SaaS platform for mid-market logistics companies that automates freight invoice reconciliation using AI — reducing manual work by 80% and catching billing errors that cost companies an average of $200K/year..."
              rows={6}
              style={{
                width: "100%",
                background: "#111118",
                border: "1px solid #2a2a3a",
                borderRadius: "12px",
                padding: "18px 20px",
                color: "#f0f0ff",
                fontSize: "14px",
                fontFamily: "DM Mono, monospace",
                lineHeight: 1.7,
                resize: "vertical",
                outline: "none",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#7c6dfa55")}
              onBlur={(e) => (e.target.style.borderColor = "#2a2a3a")}
            />

            {error && (
              <p style={{ color: "#fa6d6d", fontSize: "13px", marginTop: "8px" }}>{error}</p>
            )}

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "16px", flexWrap: "wrap", gap: "12px" }}>
              <span style={{ color: "#4a4a6a", fontSize: "12px" }}>
                {idea.length} characters · Longer = more accurate analysis
              </span>

              <button
                onClick={handleSubmit}
                disabled={loading}
                style={{
                  background: loading
                    ? "#2a2a3a"
                    : "linear-gradient(135deg, #7c6dfa, #fa6d8a)",
                  border: "none",
                  borderRadius: "10px",
                  padding: "14px 32px",
                  color: loading ? "#4a4a6a" : "white",
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 700,
                  fontSize: "14px",
                  cursor: loading ? "not-allowed" : "pointer",
                  letterSpacing: "0.05em",
                  transition: "all 0.2s",
                  boxShadow: loading ? "none" : "0 0 24px #7c6dfa44",
                }}
              >
                {loading ? "Analyzing..." : "Validate My Idea →"}
              </button>
            </div>
          </section>

          {/* LOADING STATE */}
          {loading && (
            <section style={{ marginTop: "60px", textAlign: "center", padding: "60px 0" }}>
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  border: "3px solid #2a2a3a",
                  borderTop: "3px solid #7c6dfa",
                  borderRadius: "50%",
                  animation: "spin 0.8s linear infinite",
                  margin: "0 auto 24px",
                }}
              />
              <p style={{ color: "#7a7a9a", fontSize: "14px" }}>
                Running 12-axis analysis...
              </p>
              <p style={{ color: "#4a4a6a", fontSize: "12px", marginTop: "8px" }}>
                This usually takes 15–25 seconds
              </p>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </section>
          )}

          {/* RESULTS */}
          {result && (
            <section id="results" style={{ marginTop: "60px", paddingBottom: "80px" }}>

              {/* VERDICT BANNER */}
              <div
                style={{
                  background: verdictStyle.bg,
                  border: `1px solid ${verdictStyle.border}55`,
                  borderRadius: "16px",
                  padding: "28px 32px",
                  marginBottom: "32px",
                  display: "flex",
                  alignItems: "center",
                  gap: "28px",
                  flexWrap: "wrap",
                }}
              >
                <ScoreRing score={result.overall_score} size={110} />
                <div style={{ flex: 1, minWidth: "200px" }}>
                  <div
                    style={{
                      display: "inline-block",
                      background: verdictStyle.bg,
                      border: `1px solid ${verdictStyle.border}`,
                      borderRadius: "6px",
                      padding: "4px 12px",
                      color: verdictStyle.color,
                      fontFamily: "Syne, sans-serif",
                      fontWeight: 700,
                      fontSize: "12px",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom: "10px",
                    }}
                  >
                    {result.verdict}
                  </div>
                  <p
                    style={{
                      fontFamily: "Syne, sans-serif",
                      fontWeight: 700,
                      fontSize: "18px",
                      color: "#f0f0ff",
                      marginBottom: "10px",
                      lineHeight: 1.3,
                    }}
                  >
                    {result.one_liner}
                  </p>
                  <p style={{ color: "#7a7a9a", fontSize: "13px", lineHeight: 1.7 }}>
                    {result.summary}
                  </p>
                </div>
              </div>

              {/* STRENGTHS + GAPS */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                  marginBottom: "32px",
                }}
              >
                <div
                  style={{
                    background: "#111118",
                    border: "1px solid #6dfabc33",
                    borderRadius: "12px",
                    padding: "20px",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "Syne, sans-serif",
                      fontWeight: 700,
                      fontSize: "12px",
                      color: "#6dfabc",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom: "14px",
                    }}
                  >
                    Top Strengths
                  </h3>
                  {result.top_strengths.map((s, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: "10px",
                        marginBottom: "10px",
                        fontSize: "13px",
                        color: "#9a9aba",
                        lineHeight: 1.5,
                      }}
                    >
                      <span style={{ color: "#6dfabc", marginTop: "1px" }}>✓</span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    background: "#111118",
                    border: "1px solid #fa6d6d33",
                    borderRadius: "12px",
                    padding: "20px",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "Syne, sans-serif",
                      fontWeight: 700,
                      fontSize: "12px",
                      color: "#fa6d6d",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom: "14px",
                    }}
                  >
                    Critical Gaps
                  </h3>
                  {result.critical_gaps.map((g, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: "10px",
                        marginBottom: "10px",
                        fontSize: "13px",
                        color: "#9a9aba",
                        lineHeight: 1.5,
                      }}
                    >
                      <span style={{ color: "#fa6d6d", marginTop: "1px" }}>✗</span>
                      <span>{g}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 12 AXES */}
              <h2
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 800,
                  fontSize: "18px",
                  color: "#f0f0ff",
                  marginBottom: "16px",
                  letterSpacing: "-0.02em",
                }}
              >
                12-Axis Breakdown
              </h2>
              <p style={{ color: "#4a4a6a", fontSize: "12px", marginBottom: "20px" }}>
                Click any axis to expand the analysis
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "40px" }}>
                {result.axes.map((axis, i) => (
                  <AxisCard key={axis.id} axis={axis} index={i} />
                ))}
              </div>

              {/* PRIORITY ACTIONS */}
              <h2
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 800,
                  fontSize: "18px",
                  color: "#f0f0ff",
                  marginBottom: "20px",
                  letterSpacing: "-0.02em",
                }}
              >
                Priority Actions
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "48px" }}>
                {result.priority_actions.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      background: "#111118",
                      border: "1px solid #2a2a3a",
                      borderLeft: `3px solid #7c6dfa`,
                      borderRadius: "0 12px 12px 0",
                      padding: "18px 20px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: "12px",
                        alignItems: "flex-start",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "Syne, sans-serif",
                          fontWeight: 800,
                          fontSize: "20px",
                          color: "#2a2a4a",
                          lineHeight: 1,
                          minWidth: "24px",
                        }}
                      >
                        {i + 1}
                      </span>
                      <div>
                        <p
                          style={{
                            fontFamily: "Syne, sans-serif",
                            fontWeight: 700,
                            fontSize: "14px",
                            color: "#f0f0ff",
                            marginBottom: "6px",
                          }}
                        >
                          {item.action}
                        </p>
                        <p style={{ color: "#7a7a9a", fontSize: "13px", lineHeight: 1.6 }}>
                          {item.why}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div
                style={{
                  background: "linear-gradient(135deg, #7c6dfa15, #fa6d8a15)",
                  border: "1px solid #7c6dfa33",
                  borderRadius: "16px",
                  padding: "32px",
                  textAlign: "center",
                }}
              >
                <p
                  style={{
                    fontFamily: "Syne, sans-serif",
                    fontWeight: 700,
                    fontSize: "16px",
                    color: "#f0f0ff",
                    marginBottom: "8px",
                  }}
                >
                  Need help turning this score into a fundable business?
                </p>
                <p style={{ color: "#7a7a9a", fontSize: "13px", marginBottom: "20px" }}>
                  Unicorn CFO helps $2M–$30M ARR companies build the financial infrastructure that VCs want to see.
                </p>
                <a
                  href="https://calendly.com/ahmet-unicorncfo/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-block",
                    background: "linear-gradient(135deg, #7c6dfa, #fa6d8a)",
                    color: "white",
                    textDecoration: "none",
                    padding: "12px 28px",
                    borderRadius: "10px",
                    fontFamily: "Syne, sans-serif",
                    fontWeight: 700,
                    fontSize: "14px",
                    letterSpacing: "0.05em",
                  }}
                >
                  Book a Free Call →
                </a>
              </div>

              {/* VALIDATE ANOTHER */}
              <div style={{ textAlign: "center", marginTop: "32px" }}>
                <button
                  onClick={() => {
                    setResult(null);
                    setIdea("");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  style={{
                    background: "transparent",
                    border: "1px solid #2a2a3a",
                    borderRadius: "8px",
                    padding: "10px 20px",
                    color: "#4a4a6a",
                    fontFamily: "DM Mono, monospace",
                    fontSize: "12px",
                    cursor: "pointer",
                  }}
                >
                  ← Validate another idea
                </button>
              </div>
            </section>
          )}

          {/* FOOTER */}
          {!result && !loading && (
            <footer style={{ paddingTop: "80px", paddingBottom: "40px", borderTop: "1px solid #1a1a24", marginTop: "60px" }}>
              <p style={{ color: "#4a4a6a", fontSize: "12px", textAlign: "center" }}>
                Built by{" "}
                <a
                  href="https://unicorncfo.com"
                  style={{ color: "#7a7a9a", textDecoration: "none" }}
                >
                  Unicorn CFO
                </a>{" "}
                · Powered by Claude AI
              </p>
            </footer>
          )}
        </div>
      </div>
    </>
  );
}
