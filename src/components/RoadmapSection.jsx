import { JOINT_TEAM, ROADMAP_PHASES } from "../data/butsData";

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="section">
      <div className="container">
        <div className="section-eyebrow">05 // 90-DAY EXECUTION &amp; JOINT TASKFORCE</div>
        <h2 className="section-title">Ship Visible Impact in 90 Days. Scale to 2,800 Junctions.</h2>
        <p className="section-subtitle">
          Civic tech dies in slide decks if citizens don&apos;t feel it fast. Day 90 puts live adaptive signals on
          KR Circle with public before-and-after queue telemetry.
        </p>

        <div className="roadmap-grid">
          {ROADMAP_PHASES.map((p) => (
            <div key={p.phase} className="panel" style={{ padding: 22, borderTop: `3px solid ${p.color}` }}>
              <div className="mono" style={{ fontSize: 11.5, fontWeight: 700, color: p.color }}>
                {p.phase}
              </div>
              <h3 className="display" style={{ fontSize: 19, fontWeight: 700, margin: "8px 0 14px" }}>
                {p.title}
              </h3>
              <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 9, color: "var(--text-secondary)", fontSize: 13.5, lineHeight: 1.55 }}>
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Joint Taskforce */}
        <div className="panel" style={{ padding: 24, marginTop: 28 }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <div>
              <div className="mono" style={{ fontSize: 11, color: "var(--telemetry-cyan)", fontWeight: 700 }}>
                JOINT WAR-ROOM ROSTER
              </div>
              <div className="display" style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>
                48-Person Engineering × Traffic Operations Taskforce
              </div>
            </div>
            <span className="mono" style={{ fontSize: 12, color: "var(--text-muted)" }}>
              Co-located at BTP Traffic Management Centre
            </span>
          </div>

          <div className="team-grid">
            {JOINT_TEAM.map((t) => (
              <div
                key={t.role}
                style={{
                  background: "#090d14",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: 10,
                  padding: 14,
                }}
              >
                <div className="display" style={{ fontSize: 24, fontWeight: 700, color: "var(--signal-green)" }}>
                  {t.count}
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)", marginTop: 4 }}>
                  {t.role}
                </div>
                <div className="mono" style={{ fontSize: 10.5, color: "var(--text-muted)", marginTop: 4 }}>
                  {t.source}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
