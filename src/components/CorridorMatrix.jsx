import { useState } from "react";
import { CORRIDORS } from "../data/butsData";

export default function CorridorMatrix() {
  const [selectedId, setSelectedId] = useState(CORRIDORS[0].id);
  const active = CORRIDORS.find((c) => c.id === selectedId) || CORRIDORS[0];

  return (
    <section id="corridors" className="section">
      <div className="container">
        <div className="section-eyebrow">02 // BTP + SYSTEMS FIELD MATRIX</div>
        <h2 className="section-title">Built for Bengaluru&apos;s Hardest Choke Points</h2>
        <p className="section-subtitle">
          Select a corridor to inspect the joint solution: ground-truth Traffic Police bottleneck physics paired with
          edge sensors and reinforcement-learning signal policies.
        </p>

        <div className="corridor-layout">
          {/* Corridor Selector */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {CORRIDORS.map((c) => {
              const isSelected = c.id === active.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedId(c.id)}
                  style={{
                    textAlign: "left",
                    padding: "16px 18px",
                    borderRadius: 12,
                    border: isSelected
                      ? `1px solid ${c.severityColor}66`
                      : "1px solid var(--border-subtle)",
                    background: isSelected ? "rgba(18, 24, 36, 0.95)" : "rgba(12, 16, 24, 0.6)",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <span className="mono" style={{ fontSize: 10.5, color: "var(--text-muted)" }}>
                      {c.code}
                    </span>
                    <span
                      className="mono"
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: c.severityColor,
                        background: `${c.severityColor}18`,
                        padding: "2px 7px",
                        borderRadius: 4,
                      }}
                    >
                      {c.severity}
                    </span>
                  </div>
                  <div className="display" style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)" }}>
                    {c.name}
                  </div>
                  <div style={{ fontSize: 12.5, color: "var(--text-secondary)", marginTop: 4 }}>
                    {c.currentDelay}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail Panel */}
          <div className="panel" style={{ padding: 28 }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: 12, paddingBottom: 20, borderBottom: "1px solid var(--border-subtle)" }}>
              <div>
                <div className="mono" style={{ fontSize: 11.5, color: active.severityColor, fontWeight: 600 }}>
                  {active.code} · {active.severity}
                </div>
                <h3 className="display" style={{ fontSize: 28, fontWeight: 700, margin: "6px 0 0" }}>
                  {active.name}
                </h3>
              </div>
              <div
                className="mono"
                style={{
                  background: "rgba(16, 185, 129, 0.12)",
                  border: "1px solid rgba(16, 185, 129, 0.35)",
                  color: "#34d399",
                  padding: "8px 14px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                TARGET: {active.projectedCut}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginTop: 22 }}>
              <div style={{ background: "#090d14", border: "1px solid var(--border-subtle)", borderRadius: 10, padding: 18 }}>
                <div className="mono" style={{ fontSize: 11, color: "#f59e0b", fontWeight: 700, marginBottom: 8 }}>
                  TRAFFIC DEPT FIELD REALITY
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--text-secondary)", margin: 0 }}>
                  {active.trafficReality}
                </p>
              </div>

              <div style={{ background: "#090d14", border: "1px solid var(--border-subtle)", borderRadius: 10, padding: 18 }}>
                <div className="mono" style={{ fontSize: 11, color: "#06b6d4", fontWeight: 700, marginBottom: 8 }}>
                  SWE AI CONTROL POLICY
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--text-secondary)", margin: 0 }}>
                  {active.aiPolicy}
                </p>
              </div>
            </div>

            {/* Sensor Tags */}
            <div style={{ marginTop: 20 }}>
              <div className="mono" style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 10 }}>
                EDGE HARDWARE DEPLOYMENT
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {active.sensors.map((s) => (
                  <span
                    key={s}
                    className="mono"
                    style={{
                      fontSize: 12,
                      padding: "6px 11px",
                      borderRadius: 6,
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Before / After KPIs */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 24 }}>
              {active.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  style={{
                    background: "rgba(7, 9, 14, 0.8)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: 10,
                    padding: 14,
                  }}
                >
                  <div className="mono" style={{ fontSize: 10.5, color: "var(--text-muted)" }}>
                    {kpi.label.toUpperCase()}
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 8 }}>
                    <span className="mono" style={{ fontSize: 12.5, color: "#f87171", textDecoration: "line-through" }}>
                      {kpi.before}
                    </span>
                    <span style={{ color: "var(--text-muted)" }}>→</span>
                    <span className="mono" style={{ fontSize: 15, fontWeight: 700, color: "#34d399" }}>
                      {kpi.after}
                    </span>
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
