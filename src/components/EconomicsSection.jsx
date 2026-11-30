import { useState } from "react";
import { BUDGET_SUMMARY, REVENUE_STREAMS } from "../data/butsData";

export default function EconomicsSection() {
  const [year, setYear] = useState("y3"); // y1 | y2 | y3

  const yearLabel = year === "y1" ? "Year 1" : year === "y2" ? "Year 2" : "Year 3";
  const capexYear = BUDGET_SUMMARY.reduce((acc, row) => acc + row[year], 0);
  const revenueYear = REVENUE_STREAMS.reduce((acc, s) => acc + s[year], 0);
  const netYear = revenueYear - capexYear;

  return (
    <section id="economics" className="section">
      <div className="container">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 20 }}>
          <div>
            <div className="section-eyebrow">04 // SELF-SUSTAINING PUBLIC INFRASTRUCTURE</div>
            <h2 className="section-title">₹1,150 Cr Investment. Cash-Flow Positive in Year 3.</h2>
            <p className="section-subtitle">
              Zero-bribery automated enforcement, IT-park SaaS, smart parking, and 50-city licensing turn traffic
              operations from a sunk municipal cost into a net-positive civic platform.
            </p>
          </div>

          {/* Year Switcher */}
          <div
            style={{
              display: "inline-flex",
              background: "#0b0f17",
              border: "1px solid var(--border-strong)",
              borderRadius: 10,
              padding: 4,
            }}
          >
            {[
              { id: "y1", label: "Year 1" },
              { id: "y2", label: "Year 2" },
              { id: "y3", label: "Year 3" },
            ].map((y) => (
              <button
                key={y.id}
                onClick={() => setYear(y.id)}
                className="mono"
                style={{
                  padding: "8px 16px",
                  borderRadius: 7,
                  border: "none",
                  cursor: "pointer",
                  fontSize: 12.5,
                  fontWeight: 700,
                  background: year === y.id ? "var(--signal-green)" : "transparent",
                  color: year === y.id ? "#03150e" : "var(--text-secondary)",
                }}
              >
                {y.label}
              </button>
            ))}
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="econ-summary-grid">
          <div className="panel" style={{ padding: 20 }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--text-muted)" }}>
              {yearLabel.toUpperCase()} DEPLOYMENT BUDGET
            </div>
            <div className="display" style={{ fontSize: 30, fontWeight: 700, color: "#f8fafc", marginTop: 8 }}>
              ₹{capexYear.toFixed(0)} Cr
            </div>
            <div style={{ fontSize: 12.5, color: "var(--text-secondary)", marginTop: 4 }}>
              3-Yr Total: ₹1,150 Cr Capex + Infra
            </div>
          </div>

          <div className="panel" style={{ padding: 20 }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--text-muted)" }}>
              {yearLabel.toUpperCase()} PLATFORM REVENUE
            </div>
            <div className="display" style={{ fontSize: 30, fontWeight: 700, color: "#34d399", marginTop: 8 }}>
              ₹{revenueYear.toFixed(1)} Cr
            </div>
            <div style={{ fontSize: 12.5, color: "var(--text-secondary)", marginTop: 4 }}>
              8 diversified civic &amp; B2B streams
            </div>
          </div>

          <div className="panel" style={{ padding: 20 }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--text-muted)" }}>
              {yearLabel.toUpperCase()} NET POSITION
            </div>
            <div
              className="display"
              style={{
                fontSize: 30,
                fontWeight: 700,
                color: netYear >= 0 ? "#10b981" : "#f59e0b",
                marginTop: 8,
              }}
            >
              {netYear >= 0 ? `+₹${netYear.toFixed(1)} Cr` : `-₹${Math.abs(netYear).toFixed(1)} Cr`}
            </div>
            <div style={{ fontSize: 12.5, color: "var(--text-secondary)", marginTop: 4 }}>
              {netYear >= 0 ? "Cash-flow positive civic surplus" : "Initial Y1 hardware buildout"}
            </div>
          </div>

          <div className="panel" style={{ padding: 20 }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--text-muted)" }}>
              MACRO CITY PRODUCTIVITY ROI
            </div>
            <div className="display" style={{ fontSize: 30, fontWeight: 700, color: "#22d3ee", marginTop: 8 }}>
              ₹8,000+ Cr
            </div>
            <div style={{ fontSize: 12.5, color: "var(--text-secondary)", marginTop: 4 }}>
              Annual economic gain · &lt;8 mo payback
            </div>
          </div>
        </div>

        {/* Budget vs Revenue Breakdown */}
        <div className="econ-split">
          {/* Capex Allocation */}
          <div className="panel" style={{ padding: 24 }}>
            <div className="mono" style={{ fontSize: 11.5, color: "#f59e0b", fontWeight: 700, marginBottom: 16 }}>
              CAPEX &amp; INFRASTRUCTURE ALLOCATION ({yearLabel.toUpperCase()})
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {BUDGET_SUMMARY.map((b) => {
                const pct = Math.min(100, (b[year] / capexYear) * 100);
                return (
                  <div key={b.category}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, marginBottom: 6 }}>
                      <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>{b.category}</span>
                      <span className="mono" style={{ color: b.color, fontWeight: 700 }}>
                        ₹{b[year].toFixed(1)} Cr
                      </span>
                    </div>
                    <div style={{ height: 7, borderRadius: 999, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                      <div style={{ width: `${pct}%`, height: "100%", background: b.color, borderRadius: 999 }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 8 Revenue Streams */}
          <div className="panel" style={{ padding: 24 }}>
            <div className="mono" style={{ fontSize: 11.5, color: "#10b981", fontWeight: 700, marginBottom: 16 }}>
              8 REVENUE STREAMS ({yearLabel.toUpperCase()})
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {REVENUE_STREAMS.map((r) => (
                <div
                  key={r.name}
                  style={{
                    background: "#090d14",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: 9,
                    padding: 12,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 6 }}>
                    <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-primary)" }}>{r.name}</span>
                    <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: r.color }}>
                      ₹{r[year].toFixed(1)}Cr
                    </span>
                  </div>
                  <div className="mono" style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 4 }}>
                    {r.tag}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
