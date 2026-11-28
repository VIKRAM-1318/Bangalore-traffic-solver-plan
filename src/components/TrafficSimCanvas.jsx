import { useEffect, useRef, useState } from "react";

const NODES = [
  { id: "hebbal", label: "HEBBAL", x: 0.24, y: 0.2, code: "JNC-089" },
  { id: "krcircle", label: "KR CIRCLE", x: 0.24, y: 0.56, code: "CBD-004" },
  { id: "silkboard", label: "SILK BOARD", x: 0.44, y: 0.82, code: "JNC-001" },
  { id: "marathahalli", label: "MARATHAHALLI", x: 0.72, y: 0.44, code: "COR-014" },
  { id: "whitefield", label: "WHITEFIELD", x: 0.88, y: 0.24, code: "COR-027" },
  { id: "hsr", label: "BELLANDUR", x: 0.72, y: 0.78, code: "COR-019" },
];

const EDGES = [
  [0, 1], // Hebbal -> KR Circle
  [1, 2], // KR Circle -> Silk Board
  [2, 5], // Silk Board -> Bellandur
  [5, 3], // Bellandur -> Marathahalli
  [3, 4], // Marathahalli -> Whitefield
  [0, 3], // Hebbal -> Marathahalli (ORR North)
  [1, 3], // KR Circle -> Marathahalli (Old Airport Rd)
];

export default function TrafficSimCanvas() {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState("adaptive"); // "legacy" | "adaptive"
  const [emergencyActive, setEmergencyActive] = useState(false);

  useEffect(() => {
    if (!emergencyActive) return;
    const t = setTimeout(() => setEmergencyActive(false), 6500);
    return () => clearTimeout(t);
  }, [emergencyActive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const vehicles = Array.from({ length: 42 }, (_, idx) => {
      const edge = EDGES[idx % EDGES.length];
      return {
        edgeIdx: idx % EDGES.length,
        t: (idx * 0.17) % 1,
        dir: idx % 2 === 0 ? 1 : -1,
        isBus: idx % 7 === 0,
        isEmergency: false,
        edge,
      };
    });

    if (emergencyActive) {
      vehicles[0].isEmergency = true;
      vehicles[0].edgeIdx = 1; // KR Circle -> Silk Board
      vehicles[0].t = 0.05;
      vehicles[0].dir = 1;
    }

    let tick = 0;

    const render = () => {
      tick += 1;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // Subtle radar sweep / grid
      ctx.strokeStyle = "rgba(148, 163, 184, 0.06)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 36) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 36) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Draw corridors
      EDGES.forEach(([a, b], idx) => {
        const na = NODES[a];
        const nb = NODES[b];
        const ax = na.x * w;
        const ay = na.y * h;
        const bx = nb.x * w;
        const by = nb.y * h;

        const isEmergencyCorridor = emergencyActive && (idx === 1 || idx === 2);

        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.strokeStyle = isEmergencyCorridor
          ? "rgba(6, 182, 212, 0.6)"
          : mode === "adaptive"
            ? "rgba(16, 185, 129, 0.28)"
            : "rgba(239, 68, 68, 0.25)";
        ctx.lineWidth = isEmergencyCorridor ? 6 : 4;
        ctx.stroke();

        // Dashed center telemetry line
        ctx.beginPath();
        ctx.setLineDash([6, 6]);
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.strokeStyle = "rgba(248, 250, 252, 0.14)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Signal states per node
      const nodeStates = NODES.map((_, i) => {
        if (emergencyActive && (i === 1 || i === 2 || i === 5)) {
          return "green";
        }
        if (mode === "adaptive") {
          const cycle = (tick + i * 24) % 150;
          return cycle < 112 ? "green" : cycle < 128 ? "amber" : "red";
        }
        const cycle = (tick + i * 40) % 180;
        return cycle < 72 ? "green" : cycle < 90 ? "amber" : "red";
      });

      // Update & draw vehicles
      vehicles.forEach((v) => {
        const [a, b] = EDGES[v.edgeIdx];
        const na = NODES[a];
        const nb = NODES[b];
        const targetNodeIdx = v.dir === 1 ? b : a;
        const approachingRed =
          !v.isEmergency &&
          nodeStates[targetNodeIdx] === "red" &&
          ((v.dir === 1 && v.t > 0.76 && v.t < 0.94) || (v.dir === -1 && v.t < 0.24 && v.t > 0.06));

        const baseSpeed = v.isEmergency
          ? 0.0085
          : mode === "adaptive"
            ? 0.0044
            : 0.0018;

        if (!approachingRed) {
          v.t += baseSpeed * v.dir;
          if (v.t > 1) v.t = 0;
          if (v.t < 0) v.t = 1;
        }

        const px = (na.x + (nb.x - na.x) * v.t) * w;
        const py = (na.y + (nb.y - na.y) * v.t) * h;

        ctx.beginPath();
        if (v.isEmergency) {
          ctx.arc(px, py, 5.5, 0, Math.PI * 2);
          ctx.fillStyle = tick % 12 < 6 ? "#ef4444" : "#06b6d4";
          ctx.shadowColor = "#06b6d4";
          ctx.shadowBlur = 14;
        } else if (v.isBus) {
          ctx.arc(px, py, 3.8, 0, Math.PI * 2);
          ctx.fillStyle = "#f59e0b";
          ctx.shadowBlur = 0;
        } else {
          ctx.arc(px, py, 2.6, 0, Math.PI * 2);
          ctx.fillStyle = approachingRed
            ? "#ef4444"
            : mode === "adaptive"
              ? "#34d399"
              : "#fca5a5";
          ctx.shadowBlur = 0;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw junction nodes & labels
      NODES.forEach((n, i) => {
        const x = n.x * w;
        const y = n.y * h;
        const st = nodeStates[i];
        const sigColor =
          st === "green" ? "#10b981" : st === "amber" ? "#f59e0b" : "#ef4444";

        // Outer ring
        ctx.beginPath();
        ctx.arc(x, y, 12, 0, Math.PI * 2);
        ctx.fillStyle = "#0b0f17";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = sigColor;
        ctx.stroke();

        // Inner signal core
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = sigColor;
        ctx.fill();

        // Label badge
        ctx.font = '600 10px "JetBrains Mono", monospace';
        const textWidth = ctx.measureText(n.label).width;
        const bx = Math.min(Math.max(x - textWidth / 2 - 6, 8), w - textWidth - 20);
        const by = y > h * 0.72 ? y - 30 : y + 18;

        ctx.fillStyle = "rgba(7, 9, 14, 0.88)";
        ctx.fillRect(bx, by, textWidth + 12, 18);
        ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
        ctx.lineWidth = 1;
        ctx.strokeRect(bx, by, textWidth + 12, 18);

        ctx.fillStyle = "#e2e8f0";
        ctx.fillText(n.label, bx + 6, by + 12.5);
      });

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [mode, emergencyActive]);

  const stats =
    mode === "adaptive"
      ? {
          speed: "29.4 km/h",
          delay: "18 min / 10km",
          sync: "142 ms",
          status: emergencyActive ? "DSRC GREEN CORRIDOR" : "RL GREEN WAVE ACTIVE",
          statusColor: emergencyActive ? "#06b6d4" : "#10b981",
        }
      : {
          speed: "13.8 km/h",
          delay: "36 min / 10km",
          sync: "Static 180s",
          status: "FIXED-TIMER GRIDLOCK",
          statusColor: "#ef4444",
        };

  return (
    <div
      className="panel"
      style={{
        padding: 18,
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 24px 64px rgba(0, 0, 0, 0.55)",
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          marginBottom: 14,
          paddingBottom: 12,
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            className="mono"
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: stats.statusColor,
              background: `${stats.statusColor}18`,
              border: `1px solid ${stats.statusColor}44`,
              padding: "4px 9px",
              borderRadius: 6,
            }}
          >
            ● {stats.status}
          </span>
          <span className="mono" style={{ fontSize: 11, color: "var(--text-muted)" }}>
            BLR-GRID-SIM v2.4
          </span>
        </div>

        {/* Mode Toggle */}
        <div
          style={{
            display: "inline-flex",
            background: "#07090e",
            border: "1px solid var(--border-subtle)",
            borderRadius: 8,
            padding: 3,
          }}
        >
          <button
            onClick={() => setMode("legacy")}
            className="mono"
            style={{
              fontSize: 11,
              fontWeight: 600,
              padding: "6px 10px",
              borderRadius: 6,
              border: "none",
              cursor: "pointer",
              background: mode === "legacy" ? "rgba(239,68,68,0.2)" : "transparent",
              color: mode === "legacy" ? "#fca5a5" : "var(--text-muted)",
            }}
          >
            Legacy Fixed
          </button>
          <button
            onClick={() => setMode("adaptive")}
            className="mono"
            style={{
              fontSize: 11,
              fontWeight: 600,
              padding: "6px 10px",
              borderRadius: 6,
              border: "none",
              cursor: "pointer",
              background: mode === "adaptive" ? "rgba(16,185,129,0.22)" : "transparent",
              color: mode === "adaptive" ? "#34d399" : "var(--text-muted)",
            }}
          >
            BUTS RL-Adaptive
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div style={{ position: "relative", height: 310, width: "100%", borderRadius: 10, overflow: "hidden", background: "#06080d", border: "1px solid rgba(148,163,184,0.1)" }}>
        <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }} />

        {/* Emergency trigger */}
        <button
          onClick={() => {
            setMode("adaptive");
            setEmergencyActive(true);
          }}
          className="mono"
          style={{
            position: "absolute",
            bottom: 12,
            right: 12,
            fontSize: 11,
            fontWeight: 600,
            padding: "7px 12px",
            borderRadius: 7,
            border: "1px solid rgba(6, 182, 212, 0.45)",
            background: emergencyActive ? "rgba(6, 182, 212, 0.25)" : "rgba(7, 9, 14, 0.88)",
            color: "#67e8f9",
            cursor: "pointer",
          }}
        >
          {emergencyActive ? "🚑 108 Green Wave Active..." : "🚑 Dispatch 108 Ambulance"}
        </button>

        {/* Legend */}
        <div
          className="mono"
          style={{
            position: "absolute",
            bottom: 12,
            left: 12,
            display: "flex",
            gap: 12,
            fontSize: 10,
            color: "var(--text-secondary)",
            background: "rgba(7, 9, 14, 0.85)",
            padding: "5px 10px",
            borderRadius: 6,
            border: "1px solid rgba(148,163,184,0.14)",
          }}
        >
          <span><span style={{ color: "#34d399" }}>●</span> Flow</span>
          <span><span style={{ color: "#f59e0b" }}>●</span> BMTC Bus</span>
          <span><span style={{ color: "#ef4444" }}>●</span> Queued</span>
        </div>
      </div>

      {/* Live Telemetry Footer */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 10,
          marginTop: 14,
        }}
      >
        {[
          { label: "AVG CORRIDOR SPEED", val: stats.speed },
          { label: "10KM COMMUTE TIME", val: stats.delay },
          { label: "EDGE-TO-SIGNAL LOOP", val: stats.sync },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              background: "#080b12",
              border: "1px solid var(--border-subtle)",
              borderRadius: 8,
              padding: "10px 12px",
            }}
          >
            <div className="mono" style={{ fontSize: 9.5, color: "var(--text-muted)", letterSpacing: "0.06em" }}>
              {item.label}
            </div>
            <div className="mono" style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", marginTop: 4 }}>
              {item.val}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
