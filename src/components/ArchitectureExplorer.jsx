import { useState } from "react";
import { ARCHITECTURE_LAYERS } from "../data/butsData";

export default function ArchitectureExplorer() {
  const [activeId, setActiveId] = useState("L1");
  const layer = ARCHITECTURE_LAYERS.find((l) => l.id === activeId) || ARCHITECTURE_LAYERS[0];

  return (
    <section id="architecture" className="section">
      <div className="container">
        <div className="section-eyebrow">03 // 9-LAYER DISTRIBUTED STACK</div>
        <h2 className="section-title">Event-Driven Microservices. Zero Monoliths.</h2>
        <p className="section-subtitle">
          Every layer is an independently deployable service boundary with strict SLAs, edge failover, and
          Traffic Police operational guardrails baked into the contract.
        </p>

        <div className="arch-layout">
          {/* Layer Tabs */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {ARCHITECTURE_LAYERS.map((l) => {
              const selected = l.id === layer.id;
              return (
                <button
                  key={l.id}
                  onClick={() => setActiveId(l.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 14px",
                    borderRadius: 9,
                    border: selected
                      ? "1px solid rgba(6, 182, 212, 0.5)"
                      : "1px solid var(--border-subtle)",
                    background: selected ? "rgba(6, 182, 212, 0.1)" : "rgba(12, 16, 24, 0.55)",
                    color: selected ? "#fff" : "var(--text-secondary)",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.15s ease",
                  }}
                >
                  <span className="mono" style={{ fontSize: 12.5, fontWeight: 600 }}>
                    {l.name}
                  </span>
                  <span style={{ fontSize: 12, color: selected ? "#22d3ee" : "var(--text-muted)" }}>
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Layer Spec Card */}
          <div className="panel" style={{ padding: 28 }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, paddingBottom: 18, borderBottom: "1px solid var(--border-subtle)" }}>
              <div>
                <div className="mono" style={{ fontSize: 11.5, color: "#22d3ee", fontWeight: 600 }}>
                  {layer.id} // {layer.role.toUpperCase()}
                </div>
                <h3 className="display" style={{ fontSize: 26, fontWeight: 700, margin: "6px 0 0" }}>
                  {layer.name}
                </h3>
              </div>
              <span
                className="mono"
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#34d399",
                  background: "rgba(16, 185, 129, 0.12)",
                  border: "1px solid rgba(16, 185, 129, 0.35)",
                  padding: "6px 12px",
                  borderRadius: 6,
                }}
              >
                SLA: {layer.latency}
              </span>
            </div>

            <div style={{ marginTop: 20 }}>
              <div className="mono" style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 10 }}>
                CORE COMPONENTS &amp; PROTOCOLS
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {layer.stack.map((item) => (
                  <span
                    key={item}
                    className="mono"
                    style={{
                      fontSize: 12,
                      padding: "6px 11px",
                      borderRadius: 6,
                      background: "#090d14",
                      border: "1px solid var(--border-strong)",
                      color: "#e2e8f0",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
              <div style={{ background: "#090d14", border: "1px solid var(--border-subtle)", borderRadius: 10, padding: 18 }}>
                <div className="mono" style={{ fontSize: 11, color: "#06b6d4", fontWeight: 700, marginBottom: 8 }}>
                  SYSTEMS ENGINEERING SPEC
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--text-secondary)", margin: 0 }}>
                  {layer.sweSpec}
                </p>
              </div>

              <div style={{ background: "#090d14", border: "1px solid var(--border-subtle)", borderRadius: 10, padding: 18 }}>
                <div className="mono" style={{ fontSize: 11, color: "#f59e0b", fontWeight: 700, marginBottom: 8 }}>
                  TRAFFIC DEPT OPERATIONAL RULE
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--text-secondary)", margin: 0 }}>
                  {layer.deptRule}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
