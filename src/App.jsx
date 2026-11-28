import TrafficSimCanvas from "./components/TrafficSimCanvas";
import CorridorMatrix from "./components/CorridorMatrix";
import ArchitectureExplorer from "./components/ArchitectureExplorer";
import EconomicsSection from "./components/EconomicsSection";
import RoadmapSection from "./components/RoadmapSection";
import { HERO_METRICS, JOINT_DISCIPLINES } from "./data/butsData";

export default function App() {
  return (
    <div>
      {/* ── TACTICAL NAVBAR ── */}
      <header className="nav-bar">
        <div className="container nav-inner">
          <a href="#top" className="brand-mark">
            <div className="signal-triad" aria-hidden="true">
              <span className="signal-dot" style={{ background: "#ef4444" }} />
              <span className="signal-dot" style={{ background: "#f59e0b" }} />
              <span className="signal-dot" style={{ background: "#10b981", boxShadow: "0 0 8px #10b981" }} />
            </div>
            <div>
              <div className="display" style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em" }}>
                BUTS <span className="mono" style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 500 }}>// BLR-01</span>
              </div>
              <div className="mono" style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.06em" }}>
                BENGALURU UNIFIED TRAFFIC SYSTEM
              </div>
            </div>
          </a>

          <nav className="nav-links">
            <a href="#manifesto">Joint Blueprint</a>
            <a href="#corridors">Corridors</a>
            <a href="#architecture">9-Layer Stack</a>
            <a href="#economics">Economics</a>
            <a href="#roadmap">90-Day Plan</a>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span className="status-pill">
              <span className="pulse-dot" />
              2,800 JUNCTIONS
            </span>
          </div>
        </div>
      </header>

      {/* ── HERO SECTION ── */}
      <main id="top">
        <section className="hero-section">
          <div className="container">
            <div className="hero-grid">
              <div>
                <div className="section-eyebrow" style={{ marginBottom: 10 }}>
                  SENIOR SYSTEMS ENG × BENGALURU TRAFFIC OPS
                </div>

                <h1 className="hero-headline">
                  Re-engineering Bengaluru&apos;s{" "}
                  <span style={{ color: "var(--signal-green)" }}>2,800 Intersections.</span>
                </h1>

                <p style={{ fontSize: 16.5, lineHeight: 1.65, color: "var(--text-secondary)", margin: 0, maxWidth: 540 }}>
                  What happens when a <strong style={{ color: "#fff" }}>Senior Distributed Systems Engineer</strong> and
                  the <strong style={{ color: "#fff" }}>Bengaluru Traffic Department</strong> sit at the same table?
                  An edge-first, RL-adaptive mobility OS built for 10M daily vehicles, 65% two-wheelers, and monsoon reality.
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 26 }}>
                  <a href="#corridors" className="btn-primary">
                    Inspect Live Corridors →
                  </a>
                  <a href="#architecture" className="btn-secondary">
                    Explore 9-Layer Spec
                  </a>
                </div>

                <div className="hero-kpis">
                  {HERO_METRICS.map((m) => (
                    <div key={m.label} className="kpi-box" style={{ borderTop: `2px solid ${m.color}` }}>
                      <div className="display" style={{ fontSize: 26, fontWeight: 700, color: m.color }}>
                        {m.value}
                      </div>
                      <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-primary)", marginTop: 4 }}>
                        {m.label}
                      </div>
                      <div className="mono" style={{ fontSize: 10.5, color: "var(--text-muted)", marginTop: 4 }}>
                        {m.sub}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Simulation */}
              <TrafficSimCanvas />
            </div>
          </div>
        </section>

        {/* ── 01 // JOINT MANIFESTO ── */}
        <section id="manifesto" className="section">
          <div className="container">
            <div className="section-eyebrow">01 // TWO DISCIPLINES. ONE CONTROL PLANE.</div>
            <h2 className="section-title">Where Distributed Systems Meet the Junction Box</h2>
            <p className="section-subtitle">
              Pure software startups fail on Indian roads. Pure hardware tenders rot in silos. BUTS fuses both into
              one fault-tolerant city operating system.
            </p>

            <div className="manifesto-grid">
              {JOINT_DISCIPLINES.map((d) => (
                <div key={d.id} className="panel" style={{ padding: 28, borderTop: `3px solid ${d.color}` }}>
                  <div className="mono" style={{ fontSize: 11, fontWeight: 700, color: d.color, letterSpacing: "0.08em" }}>
                    {d.badge}
                  </div>
                  <h3 className="display" style={{ fontSize: 24, fontWeight: 700, margin: "8px 0 12px" }}>
                    {d.title}
                  </h3>
                  <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "var(--text-secondary)", margin: "0 0 22px" }}>
                    {d.summary}
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {d.pillars.map((p) => (
                      <div
                        key={p.label}
                        style={{
                          background: "#090d14",
                          border: "1px solid var(--border-subtle)",
                          borderRadius: 10,
                          padding: "14px 16px",
                        }}
                      >
                        <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
                          {p.label}
                        </div>
                        <div style={{ fontSize: 13, lineHeight: 1.55, color: "var(--text-secondary)" }}>
                          {p.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 02 // CORRIDOR COMMAND MATRIX ── */}
        <CorridorMatrix />

        {/* ── 03 // 9-LAYER ARCHITECTURE ── */}
        <ArchitectureExplorer />

        {/* ── 04 // ECONOMICS & ROI ── */}
        <EconomicsSection />

        {/* ── 05 // 90-DAY EXECUTION ROADMAP ── */}
        <RoadmapSection />
      </main>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid var(--border-subtle)", padding: "36px 0", background: "#05070b" }}>
        <div className="container" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
          <div>
            <div className="display" style={{ fontSize: 16, fontWeight: 700 }}>
              BUTS — Bengaluru Unified Traffic System
            </div>
            <div className="mono" style={{ fontSize: 11.5, color: "var(--text-muted)", marginTop: 4 }}>
              Joint Blueprint: Senior SWE Architecture × Bengaluru Traffic Operations
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <a
              href="https://github.com/VIKRAM-1318/Bangalore-traffic-solver-plan"
              target="_blank"
              rel="noreferrer"
              className="mono"
              style={{ fontSize: 12, color: "var(--telemetry-cyan)", textDecoration: "none" }}
            >
              github.com/VIKRAM-1318/Bangalore-traffic-solver-plan ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
