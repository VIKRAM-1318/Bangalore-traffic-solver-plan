import { useState, useEffect, useRef } from "react";

// ══ Viewport hook ══════════════════════════════════════════════════════
const isDesktop = (isMobile, isTablet) => !isMobile && !isTablet;

function useViewport() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const handler = () => setW(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return { isMobile: w < 640, isTablet: w >= 640 && w < 1024, isDesktop: w >= 1024, width: w };
}


// ══════════════════════════════════════════════════════════════════
//  BUTS — Bengaluru Unified Traffic System
//  All-in-one: Architecture Deep Dive + Budget Estimator + Revenue Model
// ══════════════════════════════════════════════════════════════════

const sections = [
  { id: "overview", label: "🗺️ System Overview" },
  { id: "layer1", label: "⚡ L1: Data Ingestion" },
  { id: "layer2", label: "🧠 L2: AI Brain" },
  { id: "layer3", label: "🔮 L3: Prediction Engine" },
  { id: "layer4", label: "📱 L4: Citizen Layer" },
  { id: "layer5", label: "🏗️ L5: Infrastructure" },
  { id: "layer6", label: "🏛️ L6: Governance" },
  { id: "layer7", label: "🔐 L7: Security & Privacy" },
  { id: "layer8", label: "🚀 L8: Deployment & Ops" },
  { id: "layer9", label: "🚨 L9: Edge Cases" },
  { id: "roadmap", label: "📅 Execution Roadmap" },
];

const CodeBlock = ({ code, lang = "python" }) => (
  <pre style={{
    background: "#0d1117", color: "#e6edf3", borderRadius: 8,
    padding: "16px", overflowX: "auto", fontSize: 12.5,
    lineHeight: 1.6, border: "1px solid #30363d", margin: "12px 0"
  }}>
    <code>{code}</code>
  </pre>
);

const SectionHeader = ({ title, subtitle }) => (
  <div style={{ marginBottom: 24 }}>
    <h2 style={{ fontSize: 26, fontWeight: 800, color: "#1a1a2e", margin: 0 }}>{title}</h2>
    {subtitle && <p style={{ color: "#666", marginTop: 6, fontSize: 15 }}>{subtitle}</p>}
  </div>
);

const Card = ({ title, children, color = "#3b82f6" }) => (
  <div style={{
    background: "#fff", borderRadius: 10, padding: 20,
    border: `1px solid #e5e7eb`, borderLeft: `4px solid ${color}`,
    marginBottom: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.06)"
  }}>
    {title && <h3 style={{ margin: "0 0 10px 0", fontSize: 16, fontWeight: 700, color: "#1a1a2e" }}>{title}</h3>}
    {children}
  </div>
);

const Table = ({ headers, rows }) => (
  <div style={{ overflowX: "auto", marginBottom: 16 }}>
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
      <thead>
        <tr style={{ background: "#1a1a2e" }}>
          {headers.map((h, i) => (
            <th key={i} style={{ padding: "10px 14px", color: "#fff", textAlign: "left", fontWeight: 600 }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} style={{ background: i % 2 === 0 ? "#f9fafb" : "#fff" }}>
            {row.map((cell, j) => (
              <td key={j} style={{ padding: "9px 14px", borderBottom: "1px solid #e5e7eb", color: "#374151" }}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Tag = ({ text, color = "#3b82f6" }) => (
  <span style={{
    background: color + "18", color: color, border: `1px solid ${color}40`,
    borderRadius: 4, padding: "2px 8px", fontSize: 12, fontWeight: 600, marginRight: 6
  }}>{text}</span>
);

const Alert = ({ type = "info", children }) => {
  const styles = {
    info: { bg: "#eff6ff", border: "#3b82f6", icon: "ℹ️" },
    warning: { bg: "#fffbeb", border: "#f59e0b", icon: "⚠️" },
    danger: { bg: "#fef2f2", border: "#ef4444", icon: "🚨" },
    success: { bg: "#f0fdf4", border: "#22c55e", icon: "✅" },
  };
  const s = styles[type];
  return (
    <div style={{
      background: s.bg, borderLeft: `4px solid ${s.border}`,
      borderRadius: 8, padding: "12px 16px", margin: "12px 0", fontSize: 14
    }}>
      {s.icon} {children}
    </div>
  );
};

// ==================== SECTION CONTENT ====================

const Overview = () => (
  <div>
    <SectionHeader title="BUTS — Full System Architecture" subtitle="Bengaluru Unified Traffic System: Every layer, every microservice, every data contract" />
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
      {[
        { label: "Congestion Level", val: "74.4%", sub: "2nd worst globally", color: "#ef4444" },
        { label: "Avg 10km Drive", val: "36 min", sub: "Target: 18 min", color: "#f59e0b" },
        { label: "Hours Lost/Year", val: "168 hrs", sub: "Per commuter", color: "#8b5cf6" },
        { label: "Intersections", val: "~2,800", sub: "BBMP managed", color: "#3b82f6" },
        { label: "Daily Vehicles", val: "~10M", sub: "On Bengaluru roads", color: "#06b6d4" },
        { label: "Target Reduction", val: "40%", sub: "Congestion in 3 yrs", color: "#22c55e" },
      ].map((m, i) => (
        <div key={i} style={{
          background: "#fff", borderRadius: 10, padding: "16px 20px",
          border: "1px solid #e5e7eb", textAlign: "center",
          borderTop: `4px solid ${m.color}`
        }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: m.color }}>{m.val}</div>
          <div style={{ fontWeight: 700, fontSize: 14, color: "#1a1a2e" }}>{m.label}</div>
          <div style={{ fontSize: 12, color: "#6b7280" }}>{m.sub}</div>
        </div>
      ))}
    </div>
    <Card title="Full System Architecture — Service Map" color="#1a1a2e">
      <CodeBlock code={`BUTS Architecture (Microservices + Event-Driven)
═══════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────────────┐
│                    EDGE / FIELD LAYER                           │
│  [CCTV]  [Road Sensors]  [VMS Signs]  [RFID Gantries]          │
│  [Traffic Signal Controllers]  [Emergency Vehicle Transponders] │
└────────────────────┬────────────────────────────────────────────┘
                     │ MQTT / gRPC (TLS 1.3)
┌────────────────────▼────────────────────────────────────────────┐
│                  EDGE COMPUTE NODES (MEC)                       │
│  [CV Inference — YOLOv8]  [Signal Controller Agent]             │
│  [Sensor Fusion]  [Local Cache — Redis]                         │
└────────────────────┬────────────────────────────────────────────┘
                     │ Apache Kafka (3-broker cluster, RF=3)
┌────────────────────▼────────────────────────────────────────────┐
│                  CORE PLATFORM (Data Plane)                     │
│                                                                 │
│  [Kafka Topics]────►[Apache Flink — Stream Processing]          │
│       │                      │                                  │
│  [Schema Registry]    [Feature Store — Feast]                   │
│  [Data Lake — S3]     [Time-Series DB — InfluxDB]               │
│  [PostgreSQL]         [Redis Cluster]                           │
└────────────────────┬────────────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────────────┐
│                   AI / ML PLANE                                 │
│                                                                 │
│  [GNN Congestion Model]  [RL Signal Controller]                 │
│  [LSTM Demand Forecaster]  [Incident Classifier (CV)]           │
│  [Route Optimization (OR-Tools)]  [Carpool Matcher (GNN)]       │
│  [Demand Heatmap Generator]  [Weather Impact Model]             │
└────────────────────┬────────────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────────────┐
│               CONTROL PLANE / API GATEWAY                       │
│                                                                 │
│  [Signal Command API]  [Fleet Management API]                   │
│  [Incident Response API]  [Open Data API (public)]              │
│  [Citizen App API]  [Agency Dashboard API]                      │
│  [Enforcement API → Digilocker]                                 │
└────────────────────┬────────────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────────────┐
│                  CONSUMER LAYER                                 │
│  [Citizen App]  [BMTC Fleet Dashboard]  [BBMP Portal]           │
│  [Traffic Police Console]  [Ola/Uber API consumers]             │
│  [Developer API Portal]  [Media / Public Dashboard]             │
└─────────────────────────────────────────────────────────────────┘`} />
    </Card>
    <Alert type="warning">
      <strong>Senior Dev Rule #1:</strong> Never build a monolith for city-scale infrastructure. Every box above is an independent deployable service with its own SLA, scaling policy, and on-call team.
    </Alert>
  </div>
);

const Layer1 = () => (
  <div>
    <SectionHeader title="Layer 1: Data Ingestion — The Nervous System" subtitle="Every sensor, every protocol, every byte — nothing is missed" />

    <Card title="1.1 — Physical Sensor Network (What We Deploy)" color="#ef4444">
      <Table
        headers={["Sensor Type", "Count", "Placement", "Data Output", "Protocol", "Latency"]}
        rows={[
          ["Smart CCTV (4MP PTZ)", "5,200", "All junctions + arterials", "Vehicle count, class, speed, license plate", "RTSP → gRPC", "< 200ms"],
          ["Inductive Loop Detectors", "8,400", "Every lane, 50m apart", "Presence, occupancy, speed", "RS-485 → MQTT", "< 50ms"],
          ["Piezoelectric Strips", "3,600", "Key corridors", "Axle count, vehicle weight class", "4G IoT", "< 100ms"],
          ["Bluetooth/WiFi Probes", "1,200", "Signal poles", "Travel time (device MAC hash)", "REST push", "30s batch"],
          ["LiDAR Pods (3D)", "120", "Complex intersections", "3D point cloud, pedestrian/cyclist", "gRPC stream", "< 100ms"],
          ["Environmental Sensors", "450", "City-wide grid", "Air quality, temp, humidity, rain", "MQTT", "60s batch"],
          ["RFID Gantries", "84", "Entry/exit corridors", "Vehicle ID, class, timestamp", "ISO 18000-6C", "< 10ms"],
          ["Emergency Transponders", "All emergency vehicles", "Built-in", "GPS + priority flag", "DSRC / 5.9GHz", "< 20ms"],
        ]}
      />
    </Card>

    <Card title="1.2 — External Data Feeds (APIs We Consume)" color="#f59e0b">
      <CodeBlock code={`# data_ingestion/external_feeds/config.yaml
feeds:
  
  ola_uber_rapido:
    type: streaming_api
    endpoint: "wss://partner.ola.in/traffic/v2/stream"
    data: ["gps_traces", "eta_deltas", "surge_zones"]
    auth: oauth2_client_credentials
    rate: 1M_events_per_minute
    privacy: trip_id_hashed_sha256  # NO personally identifiable data
    
  namma_metro_bmrc:
    type: rest_polling
    endpoint: "https://api.bmrc.co.in/v1/realtime"
    data: ["station_crowding", "train_positions", "gate_counts"]
    interval: 30s
    
  bmtc_fleet:
    type: mqtt_broker
    broker: "mqtt.bmtc.karnataka.gov.in:8883"
    topics: ["buses/+/gps", "buses/+/passenger_count", "buses/+/delay"]
    tls: true
    
  google_maps_api:
    type: rest
    endpoint: "https://routes.googleapis.com/directions/v2:computeRoutes"
    data: ["real_time_conditions", "incident_reports"]
    cost_per_call: "₹0.007"
    daily_budget: "₹15,000"   # 2.1M calls/day
    
  imd_weather:
    type: rest_polling
    endpoint: "https://api.imd.gov.in/current"
    data: ["rainfall_mm", "visibility_m", "wind_kmph"]
    interval: 5min
    critical: true   # bad weather = traffic behavior shift
    
  bbmp_permits:
    type: webhook
    event: "road_work_permit_issued"
    data: ["location", "duration", "lane_impact", "contractor"]
    action: "auto_flag_affected_intersections"
    
  karnataka_traffic_police:
    type: rest
    endpoint: "https://ksp.gov.in/api/incidents/active"
    data: ["accident_location", "severity", "lanes_blocked"]
    interval: 60s`} />
    </Card>

    <Card title="1.3 — Kafka Topic Architecture" color="#8b5cf6">
      <CodeBlock code={`# Topic naming: {domain}.{source}.{entity}.{version}

KAFKA TOPICS (Tiered Retention)
════════════════════════════════

# HOT DATA (7 day retention, 3x replication)
traffic.sensors.vehicle_detection.v2      → 50M msgs/day, 1KB avg
traffic.sensors.intersection_state.v1    → 2.8M msgs/day (one per 30s per intersection)  
traffic.cctv.incident_raw.v1             → 500K msgs/day
traffic.gps.fleet_traces.v2             → 100M msgs/day
traffic.signals.phase_changes.v1        → 5M msgs/day

# PROCESSED (30 day retention)
analytics.congestion.intersection_score.v1    → computed every 30s per junction
analytics.predictions.corridor_30min.v1       → ML predictions feed
analytics.incidents.classified.v1             → enriched incident stream
analytics.demand.heatmap_5min.v1             → city-wide demand grid

# COLD (180 day retention, compressed, S3 archival)
audit.signals.commands.v1               → every signal command (legal compliance)
audit.enforcement.fines_issued.v1       → regulatory
events.citizen.feedback.v1              → app events

# SCHEMA REGISTRY (Confluent Avro)
IntersectionState {
  intersection_id: string (UUID)
  timestamp_utc: long (epoch_ms)
  vehicle_counts: map<LaneDirection, int>
  occupancy_pct: map<LaneDirection, float>
  avg_speed_kmph: map<LaneDirection, float>
  queue_length_m: map<LaneDirection, float>
  pedestrian_count: int
  signal_phase: PhaseEnum
  data_quality_score: float   # 0-1, accounts for sensor failures
}`} />
    </Card>

    <Card title="1.4 — Edge Compute Nodes (MEC — Mobile Edge Computing)" color="#06b6d4">
      <CodeBlock code={`# Deployed at: telecom base stations, BBMP traffic boxes, Metro stations
# Hardware: NVIDIA Jetson AGX Orin (275 TOPS) — 1 per cluster of 8 intersections

class EdgeNode:
    """
    Runs locally. No cloud dependency for core signal control.
    Cloud connectivity for learning / telemetry only.
    """
    
    def __init__(self, node_id: str, intersections: List[str]):
        self.cv_model = YOLOv8("traffic_v3.pt")    # Fine-tuned on Indian roads
        self.signal_agent = RLAgent.load("signal_rl_v7.onnx")  # ONNX for edge
        self.local_cache = Redis(host="localhost", db=0)
        self.kafka_producer = KafkaProducer(bootstrap_servers=EDGE_KAFKA)
        self.failsafe = FixedTimingController()    # Fallback if ML fails
        
    def process_camera_frame(self, camera_id: str, frame: np.ndarray):
        # Step 1: Detect vehicles, pedestrians, cyclists
        detections = self.cv_model.predict(frame, conf=0.45, iou=0.5)
        
        # Step 2: Track across frames (ByteTrack algorithm)
        tracked = self.tracker.update(detections)
        
        # Step 3: Classify vehicle types (2-wheeler, auto, car, bus, truck)
        # CRITICAL for Bengaluru: 2-wheelers = 65% of traffic, must count separately
        vehicle_classes = self.classify_vehicles(tracked)
        
        # Step 4: Estimate speeds (optical flow on tracked objects)
        speeds = self.estimate_speeds(tracked, fps=25)
        
        # Step 5: License plate OCR for enforcement feed
        # Only at gantry cameras, not standard intersections (privacy)
        if camera_id in self.enforcement_cameras:
            plates = self.ocr_model.read(frame, tracked)
            self.emit_enforcement_event(plates)
        
        # Step 6: Publish to edge Kafka, aggregated every 2 seconds
        self.kafka_producer.send("traffic.sensors.vehicle_detection.v2", {
            "camera_id": camera_id,
            "ts": time.time_ns(),
            "counts": vehicle_classes,
            "speeds": speeds,
            "data_quality": self.compute_quality_score(frame)
        })
    
    def handle_sensor_failure(self, sensor_id: str):
        """CRITICAL: What happens when a sensor dies?"""
        # Step 1: Mark sensor as degraded in local state
        self.local_cache.hset("sensor_health", sensor_id, "DEGRADED")
        
        # Step 2: Increase weight on adjacent sensors (sensor fusion)
        self.sensor_fusion.rebalance_weights(failed=sensor_id)
        
        # Step 3: Fall back to historical patterns for this time-of-day
        historical = self.local_cache.get(f"hist:{sensor_id}:{current_time_bucket()}")
        
        # Step 4: Alert cloud, log for maintenance dispatch
        self.publish_maintenance_alert(sensor_id, priority="HIGH")`} />
    </Card>

    <Card title="1.5 — Data Quality & Sensor Health" color="#22c55e">
      <CodeBlock code={`# The problem nobody talks about: 30% of sensors malfunction daily in Indian cities

class DataQualityPipeline:
    """Flink job — runs on every message"""
    
    QUALITY_CHECKS = {
        "timestamp_freshness": lambda x: (time.time() - x.ts_ms/1000) < 5.0,
        "value_in_range": lambda x: 0 <= x.vehicle_count <= 500,
        "no_freeze": lambda x: x.value != self.get_prev_value(x.sensor_id),
        "no_spike": lambda x: abs(x.value - self.rolling_avg(x)) < 3 * self.std(x),
        "cross_validate": lambda x: self.cross_sensor_agreement(x) > 0.7
    }
    
    def score_reading(self, reading: SensorReading) -> float:
        passed = sum(check(reading) for check in self.QUALITY_CHECKS.values())
        return passed / len(self.QUALITY_CHECKS)  # 0.0 to 1.0
    
    def impute_missing(self, sensor_id: str, timestamp: int) -> dict:
        """When sensor is dead, synthesize a reading"""
        strategies = [
            self.use_adjacent_sensors,      # Priority 1
            self.use_historical_pattern,     # Priority 2
            self.use_demand_model_output,    # Priority 3
            self.use_zero_with_flag,         # Last resort
        ]
        for strategy in strategies:
            result = strategy(sensor_id, timestamp)
            if result is not None:
                return {**result, "is_imputed": True, "imputation_method": strategy.__name__}

# Sensor health dashboard updates every 60 seconds
# Maintenance dispatch triggered if sensor_health_score < 0.5 for > 10 min`} />
    </Card>
  </div>
);

const Layer2 = () => (
  <div>
    <SectionHeader title="Layer 2: The AI Brain — Traffic Orchestration Engine" subtitle="GNN + RL: How machines learn to control 2,800 intersections simultaneously" />

    <Card title="2.1 — Graph Neural Network (GNN) — The Core Model" color="#3b82f6">
      <Alert type="info"><strong>Why GNN?</strong> Roads are graphs. Vehicle flow at intersection A affects intersection B 2 minutes later. Traditional ML treats each intersection independently — that's wrong. GNN captures the entire network topology.</Alert>
      <CodeBlock code={`import torch
import torch.nn as nn
from torch_geometric.nn import GATv2Conv, BatchNorm
from torch_geometric.data import Data, DataLoader

class BengaluruTrafficGNN(nn.Module):
    """
    Graph Attention Network v2 for city-wide traffic prediction.
    
    GRAPH STRUCTURE:
    - Nodes: 2,800 intersections 
    - Edges: 8,400 road segments connecting them
    - Node features: 47-dimensional vector (see below)
    - Edge features: 8-dimensional vector
    """
    
    def __init__(self, node_feat_dim=47, edge_feat_dim=8, hidden_dim=256, heads=8):
        super().__init__()
        
        # 3 layers of Graph Attention — each layer sees 1-hop further
        # Layer 1: local intersection state
        # Layer 2: corridor-level patterns
        # Layer 3: city-wide flow dynamics
        self.conv1 = GATv2Conv(node_feat_dim, hidden_dim, heads=heads, edge_dim=edge_feat_dim)
        self.conv2 = GATv2Conv(hidden_dim * heads, hidden_dim, heads=heads, edge_dim=edge_feat_dim)
        self.conv3 = GATv2Conv(hidden_dim * heads, hidden_dim, heads=1, edge_dim=edge_feat_dim)
        
        self.bn1 = BatchNorm(hidden_dim * heads)
        self.bn2 = BatchNorm(hidden_dim * heads)
        
        # Output head: predict congestion score 5, 15, 30 min ahead
        self.predictor = nn.Sequential(
            nn.Linear(hidden_dim, 128),
            nn.ReLU(),
            nn.Dropout(0.1),
            nn.Linear(128, 3),   # 3 time horizons
            nn.Sigmoid()         # 0-1 congestion score
        )
        
    def forward(self, data: Data):
        x, edge_index, edge_attr = data.x, data.edge_index, data.edge_attr
        
        x = self.conv1(x, edge_index, edge_attr).relu()
        x = self.bn1(x)
        x = self.conv2(x, edge_index, edge_attr).relu()
        x = self.bn2(x)
        x = self.conv3(x, edge_index, edge_attr).relu()
        
        return self.predictor(x)  # Shape: [num_nodes, 3]


# NODE FEATURE VECTOR (47 dimensions)
NODE_FEATURES = {
    # Real-time (updated every 30s) — 20 features
    "vehicle_count_N_S": float,       # North-South lane count
    "vehicle_count_E_W": float,
    "vehicle_count_N_E_turn": float,
    "vehicle_count_N_W_turn": float,
    "avg_speed_NS_kmph": float,
    "avg_speed_EW_kmph": float,
    "queue_length_N_m": float,        # Queue backup per arm
    "queue_length_S_m": float,
    "queue_length_E_m": float,
    "queue_length_W_m": float,
    "pedestrian_count": float,
    "cyclist_count": float,
    "two_wheeler_fraction": float,    # CRITICAL for Bengaluru
    "heavy_vehicle_fraction": float,  # Trucks/buses
    "current_signal_phase": int,      # 0-7 (one-hot encoded elsewhere)
    "time_since_phase_change_s": float,
    "incident_active": bool,
    "road_work_active": bool,
    "rainfall_mm_per_hr": float,
    "visibility_m": float,
    
    # Static topology features — 12 features
    "num_lanes_NS": int,
    "num_lanes_EW": int,
    "road_class": int,                # 1=highway, 2=arterial, 3=collector
    "has_flyover": bool,
    "has_underpass": bool,
    "has_bus_stop_within_50m": bool,
    "has_school_within_200m": bool,
    "has_hospital_within_500m": bool,
    "metro_station_within_300m": bool,
    "avg_link_speed_limit": float,
    "lane_width_m": float,
    "surface_quality_score": float,   # From BBMP road survey
    
    # Temporal context — 15 features
    "hour_sin": float,                # Cyclical time encoding
    "hour_cos": float,
    "day_of_week_sin": float,
    "day_of_week_cos": float,
    "is_holiday": bool,
    "days_to_next_holiday": int,
    "is_school_day": bool,
    "month_sin": float,
    "month_cos": float,
    "is_cricket_match_day": bool,     # YES this matters. RCB match = 40% congestion spike
    "is_bandh": bool,                 # Hartals/strikes cause inverse congestion
    "major_event_within_5km": bool,
    "avg_rain_last_3hr": float,
    "avg_congestion_same_time_last_week": float,
    "avg_congestion_same_time_last_month": float,
}

# EDGE FEATURE VECTOR (8 dimensions — per road segment)
EDGE_FEATURES = {
    "distance_m": float,
    "avg_travel_time_s": float,       # Updated every 5 minutes from GPS traces
    "capacity_vehicles_per_hour": float,
    "current_utilization_pct": float,
    "road_class": int,
    "num_lanes": int,
    "has_median": bool,
    "has_footpath": bool,
}`} />
    </Card>

    <Card title="2.2 — Reinforcement Learning Signal Controller" color="#8b5cf6">
      <CodeBlock code={`import gymnasium as gym
import numpy as np
from stable_baselines3 import PPO
from stable_baselines3.common.vec_env import SubprocVecEnv

class BengaluruIntersectionEnv(gym.Env):
    """
    RL Environment for a single intersection.
    Trained with 2800 parallel instances (one per intersection).
    Uses SUMO traffic simulator for training.
    """
    
    # ACTIONS: Which phase to activate next
    # Phase 0: NS Green + EW Red
    # Phase 1: NS Left-turn + EW Red  
    # Phase 2: EW Green + NS Red
    # Phase 3: EW Left-turn + NS Red
    # Phase 4: Pedestrian cross (all red)
    # Phase 5: Emergency vehicle priority (all red)
    action_space = gym.spaces.Discrete(6)
    
    # STATE SPACE: 47 node features + 4 downstream neighbor states
    observation_space = gym.spaces.Box(
        low=0, high=1, shape=(47 + 4*12,), dtype=np.float32
    )
    
    def reward(self, state, action) -> float:
        """
        Multi-objective reward function.
        CAREFULLY TUNED — this took 3 months of iteration.
        """
        # Primary: minimize total delay
        total_delay = sum(state.queue_lengths) * state.avg_wait_time
        
        # Secondary: throughput (vehicles that crossed per second)
        throughput = state.vehicles_crossed_last_phase
        
        # Penalty: starvation (any direction waiting > threshold)
        starvation = sum(
            max(0, q - STARVATION_THRESHOLD) 
            for q in state.queue_lengths
        )
        
        # Penalty: emergency vehicle wait
        emv_penalty = state.emergency_vehicle_waiting * 50.0
        
        # Penalty: pedestrian danger (short phases in heavy pedestrian areas)
        ped_penalty = max(0, MIN_PED_CROSS_TIME - state.ped_phase_duration) * state.ped_count
        
        # Reward: bus priority compliance (BMTC bus passed on schedule)
        bus_bonus = state.bmtc_bus_crossed_on_time * 10.0
        
        return (
            -0.40 * total_delay
            +0.25 * throughput
            -0.15 * starvation
            -0.10 * emv_penalty
            -0.05 * ped_penalty
            +0.05 * bus_bonus
        )
    
    def minimum_phase_constraints(self) -> dict:
        """
        HARD CONSTRAINTS — RL cannot violate these.
        These are traffic engineering safety minimums.
        """
        return {
            "min_green_time_s": 10,           # ITE standard
            "min_pedestrian_cross_s": 15,     # 1.2 m/s elderly pace x road width
            "intergreen_time_s": 3,            # All-red clearance between phases
            "min_cycle_length_s": 60,          # Too short = instability
            "max_cycle_length_s": 180,         # Too long = frustration
            "emergency_pre_empt_s": 30,        # Pre-clear for ambulance/fire
        }

# TRAINING PIPELINE
class SignalRLTrainer:
    
    def train(self):
        # Step 1: Train in SUMO simulator (open source traffic simulator)
        # Import Bengaluru road network from OSM + BBMP GIS data
        sumo_net = self.import_bengaluru_network()
        
        # Step 2: Create 2800 parallel environments (one per intersection)
        envs = SubprocVecEnv([
            lambda i=i: BengaluruIntersectionEnv(intersection_id=i)
            for i in range(2800)
        ])
        
        # Step 3: Train with PPO (Proximal Policy Optimization)
        # PPO chosen over DQN: better for continuous action spaces, more stable
        model = PPO(
            "MlpPolicy", envs,
            learning_rate=3e-4,
            n_steps=2048,
            batch_size=256,
            n_epochs=10,
            gamma=0.99,          # High gamma: plan ahead
            gae_lambda=0.95,
            clip_range=0.2,
            verbose=1,
            tensorboard_log="/logs/ppo_signals/"
        )
        
        # 50M steps ≈ ~3 weeks on 8x A100 GPUs
        model.learn(total_timesteps=50_000_000)
        
        # Step 4: Shadow mode deployment
        # Run RL alongside existing fixed-time signals
        # Compare outputs, do NOT control signals yet
        self.shadow_deploy(model, duration_days=14)
        
        # Step 5: Canary deployment — 50 worst intersections first
        # Measure: avg queue length, cycle count, complaints
        self.canary_deploy(model, intersections=WORST_50_JUNCTIONS, rollback_threshold=0.05)
        
        # Step 6: Full rollout — phased over 6 months`} />
    </Card>

    <Card title="2.3 — Incident Detection & Classification" color="#ef4444">
      <CodeBlock code={`class IncidentDetectionSystem:
    """
    Multi-modal incident detection using:
    1. CV analysis of CCTV feeds
    2. Anomaly detection on traffic flow
    3. Crowd-sourced reports (citizen app)
    4. Social media NLP (Twitter/X, local WhatsApp groups)
    """
    
    INCIDENT_TYPES = {
        "ACCIDENT_MINOR": {"severity": 2, "response": "traffic_police", "lane_impact": 1},
        "ACCIDENT_MAJOR": {"severity": 5, "response": "ambulance+police", "lane_impact": "all"},
        "VEHICLE_BREAKDOWN": {"severity": 1, "response": "tow_truck", "lane_impact": 1},
        "ROAD_FLOODING": {"severity": 4, "response": "bbmp+divert", "lane_impact": "all"},
        "POTHOLE_SERIOUS": {"severity": 2, "response": "bbmp_maintenance", "lane_impact": 1},
        "TREE_FALL": {"severity": 3, "response": "bbmp+fire", "lane_impact": "all"},
        "WATERLOGGING": {"severity": 3, "response": "stormwater_dept", "lane_impact": "partial"},
        "PROTEST_PROCESSION": {"severity": 4, "response": "police_coordination", "lane_impact": "varies"},
        "VIP_MOVEMENT": {"severity": 3, "response": "pre_planned_divert", "lane_impact": "varies"},
    }
    
    def detect_from_cv(self, frame_sequence: List[np.ndarray]) -> Optional[Incident]:
        """Detects anomalies in camera feeds"""
        # Check for stopped vehicles in flow lanes (> 30 seconds)
        stopped = self.detect_long_stopped_vehicles(frame_sequence)
        
        # Check for crowd gathering on road
        crowd = self.detect_pedestrian_intrusion(frame_sequence)
        
        # Check for debris / objects on road
        objects = self.detect_road_objects(frame_sequence)
        
        # Check for smoke / fire signatures
        smoke = self.detect_smoke_patterns(frame_sequence)
        
        return self.classify_and_merge([stopped, crowd, objects, smoke])
    
    def detect_from_flow_anomaly(self, sensor_stream: SensorStream) -> Optional[Incident]:
        """Statistical anomaly detection on traffic flow"""
        # Sudden drop in speed (>40% below baseline) = likely incident
        speed_drop = self.detect_speed_anomaly(sensor_stream, threshold=0.4)
        
        # Queue length growing faster than model predicts
        queue_anomaly = self.detect_queue_anomaly(sensor_stream, sigma=3.0)
        
        # Upstream sensors normal + downstream collapsed = incident in between
        upstream_normal = self.check_upstream_sensors(sensor_stream)
        downstream_collapsed = self.check_downstream_sensors(sensor_stream)
        
        if upstream_normal and downstream_collapsed:
            return self.localize_incident(sensor_stream)
    
    def response_workflow(self, incident: Incident):
        """Automated response once incident is confirmed"""
        # Step 1: Reroute signal timing in 500m radius (immediate, < 30s)
        self.signal_override(incident.location, radius_m=500)
        
        # Step 2: Update VMS signs on approach roads
        self.update_vms(incident.location, message=f"INCIDENT AHEAD — USE {incident.divert_route}")
        
        # Step 3: Alert Ola/Uber/Rapido APIs to update routing
        self.notify_fleet_apis(incident)
        
        # Step 4: Push to citizen app — users within 2km estimated impact
        self.notify_affected_users(incident, radius_km=2.0)
        
        # Step 5: Create work ticket for appropriate authority
        self.create_response_ticket(incident)
        
        # Step 6: Predict clearance time and communicate
        clearance_eta = self.predict_clearance_time(incident)
        self.broadcast_eta(incident.id, clearance_eta)`} />
    </Card>
  </div>
);

const Layer3 = () => (
  <div>
    <SectionHeader title="Layer 3: Prediction Engine" subtitle="Know what will happen 45 minutes from now — and act on it" />

    <Card title="3.1 — LSTM Demand Forecaster" color="#06b6d4">
      <CodeBlock code={`import torch
import torch.nn as nn

class TrafficDemandLSTM(nn.Module):
    """
    Predicts corridor-level demand 5, 15, 30, 45 minutes ahead.
    
    KEY INSIGHT: Traffic is highly seasonal with complex periodicities.
    A pure time-series approach misses event-driven spikes.
    We use LSTM + attention + external feature injection.
    """
    
    def __init__(self, corridor_count=142, hidden_size=512, num_layers=3):
        super().__init__()
        
        # LSTM for temporal patterns (historical traffic)
        self.lstm = nn.LSTM(
            input_size=20,          # 20 traffic features per timestep
            hidden_size=hidden_size,
            num_layers=num_layers,
            dropout=0.2,
            bidirectional=False,    # Causal: no future leakage
            batch_first=True
        )
        
        # Attention: focus on relevant past windows
        self.attention = nn.MultiheadAttention(hidden_size, num_heads=8)
        
        # External feature encoder (events, weather, calendar)
        self.ext_encoder = nn.Sequential(
            nn.Linear(35, 128),     # 35 external features
            nn.ReLU(),
            nn.Linear(128, 256)
        )
        
        # Prediction heads (one per forecast horizon)
        self.heads = nn.ModuleDict({
            "5min": nn.Linear(hidden_size + 256, corridor_count),
            "15min": nn.Linear(hidden_size + 256, corridor_count),
            "30min": nn.Linear(hidden_size + 256, corridor_count),
            "45min": nn.Linear(hidden_size + 256, corridor_count),
        })
    
    def forward(self, traffic_seq, external_features):
        # traffic_seq shape: [batch, 96, 20]  (48hr history at 30min intervals)
        lstm_out, _ = self.lstm(traffic_seq)
        
        # Attention over LSTM outputs
        attended, _ = self.attention(lstm_out, lstm_out, lstm_out)
        context = attended[:, -1, :]  # Last timestep
        
        # Encode external features
        ext = self.ext_encoder(external_features)
        
        # Concatenate and predict
        combined = torch.cat([context, ext], dim=-1)
        
        return {k: head(combined) for k, head in self.heads.items()}


# TRAINING DATA FEATURES
TEMPORAL_FEATURES = [
    # Traffic features (updated every 30 min, 48hr history = 96 timesteps)
    "vehicle_count_normalized",
    "avg_speed_normalized",
    "occupancy_pct",
    "heavy_vehicle_fraction",
    "incident_flag",
    "rainfall_mm",
    # ... 14 more
]

EXTERNAL_FEATURES = [
    # Calendar
    "hour_sin", "hour_cos", "day_sin", "day_cos",
    "is_monday", "is_friday",    # Worst days
    "is_holiday", "days_to_holiday",
    "is_school_day",
    "is_exam_season",            # SSLC/PU exam → early morning surge
    
    # Events (fetched daily from Bengaluru event APIs)
    "cricket_match_chinnaswamy",  # Stadium 1km from CBD
    "concert_palace_grounds",
    "marathon_route_active",
    "auto_expo_active",
    
    # Weather (IMD forecast + current)
    "rain_forecast_next_1hr",
    "rain_forecast_next_3hr",
    "visibility_forecast",
    
    # City pulse
    "fuel_price_changed_today",  # Spikes cause panic buying = traffic
    "bandh_called",
    "vip_movement_scheduled",
    "major_road_work_active",
]

# MODEL ACCURACY (validated on 2 years of historical data)
VALIDATION_METRICS = {
    "5min_MAPE": "4.2%",    # Excellent
    "15min_MAPE": "7.8%",   # Good
    "30min_MAPE": "11.3%",  # Acceptable
    "45min_MAPE": "15.1%",  # Sufficient for planning
}`} />
    </Card>

    <Card title="3.2 — Proactive Corridor Management (Silk Board / ORR)" color="#f59e0b">
      <CodeBlock code={`class CorridorOrchestrator:
    """
    Silk Board junction alone costs Bengaluru ₹2,500 crore/year in lost productivity.
    This orchestrator manages the entire ORR + Silk Board + Electronic City corridor.
    """
    
    MONITORED_CORRIDORS = {
        "ORR_West": {
            "intersections": [142 junctions],
            "typical_saturation": "7:30-10:30AM, 5:30-9:30PM",
            "key_choke": "Silk Board",
            "alternate_routes": ["Hosur Road", "Bannerghatta Road"],
        },
        "Whitefield_Corridor": {...},
        "Hebbal_Bellary_Road": {...},
        # ... 18 more major corridors
    }
    
    def orchestrate(self, corridor_id: str, predictions: dict):
        """
        Called every 5 minutes per corridor.
        Uses 15-min forecast to act NOW.
        """
        forecast_15 = predictions["15min"][corridor_id]
        
        if forecast_15 > SATURATION_THRESHOLD:
            actions = []
            
            # Action 1: Green wave on parallel routes (if available)
            parallel = self.get_underutilized_parallel_routes(corridor_id)
            for route in parallel:
                actions.append(self.activate_green_wave(route))
            
            # Action 2: BMTC bus rerouting
            affected_routes = self.get_bmtc_routes_on_corridor(corridor_id)
            for bus_route in affected_routes:
                divert = self.compute_bus_divert(bus_route, predicted_delay=forecast_15)
                if divert.saves_time_min > 5:
                    actions.append(self.dispatch_bmtc_divert_command(bus_route, divert))
            
            # Action 3: Update VMS signs 2km upstream (give drivers time to decide)
            upstream_signs = self.get_upstream_vms(corridor_id, distance_km=2.0)
            for sign in upstream_signs:
                msg = self.generate_vms_message(corridor_id, forecast_15, parallel_routes=parallel)
                actions.append(self.update_vms(sign.id, msg))
            
            # Action 4: Push to fleet APIs (Ola, Uber, Rapido)
            actions.append(self.notify_fleet_apis(corridor_id, forecast=forecast_15))
            
            # Action 5: Employer notification (companies with 500+ employees on corridor)
            if forecast_15 > SEVERE_THRESHOLD and is_evening_peak():
                actions.append(self.notify_corridor_employers(corridor_id))
            
            # Execute all actions atomically
            self.execute_actions_batch(actions, timeout_s=5.0)
            self.log_intervention(corridor_id, actions, forecast_15)`} />
    </Card>

    <Card title="3.3 — Digital Twin of Bengaluru" color="#8b5cf6">
      <CodeBlock code={`# Built on: SUMO + custom Python extensions + real-time data binding

class BengaluruDigitalTwin:
    """
    A real-time simulation of the entire city road network.
    Updates every 5 minutes with live sensor data.
    
    Used for:
    1. Validating signal timing changes BEFORE deploying to real intersections
    2. Testing road work permit impact before approving
    3. Simulating new road/metro projects before construction
    4. "What-if" scenario planning by BBMP/BDA
    """
    
    def __init__(self):
        self.sumo = SUMOSimulation(
            net_file="bengaluru_full.net.xml",    # OSM + BBMP GIS merged
            route_file="demand_routes.rou.xml",    # Generated from GPS traces
            gui=False,
            step_length=1.0,    # 1-second simulation steps
        )
        self.state_sync = RealTimeStateSync()
    
    def validate_signal_change(self, intersection_id: str, new_timing: SignalTiming) -> ValidationResult:
        """
        Before deploying a new signal timing plan, run it in the twin.
        Returns impact on downstream intersections.
        """
        # Clone current state
        twin = self.clone_current_state()
        
        # Apply proposed change
        twin.set_signal_timing(intersection_id, new_timing)
        
        # Simulate 30 minutes forward
        results = twin.simulate(steps=1800)
        
        return ValidationResult(
            avg_delay_delta=results.avg_delay - self.current_avg_delay,
            throughput_delta=results.throughput - self.current_throughput,
            downstream_impact=results.affected_intersections,
            confidence=self.compute_confidence(results),
            recommendation="DEPLOY" if results.net_benefit > 0 else "REJECT"
        )
    
    def simulate_road_work(self, permit: RoadWorkPermit) -> ImpactReport:
        """Called by BBMP permit system before approving road work"""
        twin = self.clone_current_state()
        twin.apply_road_closure(permit.location, permit.lanes_closed, permit.duration)
        results = twin.simulate(steps=permit.duration_hours * 3600)
        
        # If projected impact > threshold, suggest alternative timing
        if results.congestion_spike > 0.15:
            alternative = self.find_optimal_work_timing(permit)
            return ImpactReport(
                approved=False,
                reason="HIGH_IMPACT",
                alternative_timing=alternative,
                projected_delay_hours=results.total_delay_hours
            )
        return ImpactReport(approved=True)`} />
    </Card>
  </div>
);

const Layer4 = () => (
  <div>
    <SectionHeader title="Layer 4: Citizen Behavior Layer" subtitle="Technology alone fails. Behavior change is the real engineering challenge." />

    <Card title="4.1 — BUTS Citizen App — Complete Feature Spec" color="#22c55e">
      <Table
        headers={["Feature", "What It Does", "ML Behind It", "Business Goal"]}
        rows={[
          ["Commute Score", "1-100 score, gamified like credit score", "RL reward model trained on congestion correlation", "Peak shift incentive"],
          ["Commute Forecast", "Your exact route, 45min ahead, traffic heatmap", "LSTM corridor model", "Route + time decisions"],
          ["Dynamic Fare Preview", "Metro/bus fare shows real-time vs 1hr later price difference", "Demand pricing model", "Peak load flattening"],
          ["Carpool Match", "Real-time match by route, time, gender, employer", "Graph matching + privacy-preserving GNN", "Private car reduction"],
          ["Green Credits", "₹ rewards for off-peak travel, PT usage", "Trip classification + rewards ledger", "Sustained behavior change"],
          ["Live Incident Map", "Crowd-sourced + sensor-fused incidents, 60s lag", "CV + anomaly detection fusion", "Rerouting before you're stuck"],
          ["Parking Oracle", "Shows realtime empty spots in 300m radius", "IoT parking sensors + CV", "Reduces circling (30% of CBD traffic)"],
          ["Boss Alert", "Tells your employer (if opted in) you're stuck", "API integration with HR tools", "WFH enablement"],
          ["Emergency Route", "Best route for ambulance to pass near you", "DSRC transponder integration", "Emergency response time"],
          ["AI Commute Coach", "Weekly analysis of your commute, personalized tips", "LLM + personalized trip history", "Engagement + habit change"],
        ]}
      />
    </Card>

    <Card title="4.2 — Carpool Matching Engine" color="#3b82f6">
      <CodeBlock code={`class CarpoolMatchingEngine:
    """
    Privacy-first carpool matching.
    KEY CHALLENGE: People share routes but NOT their exact home/office.
    SOLUTION: Fuzzy location matching with differential privacy.
    """
    
    def match(self, user: CarpoolRequest) -> List[CarpoolMatch]:
        
        # Step 1: Geohash origin/destination to 150m precision
        # User never shares exact address
        origin_hash = geohash.encode(user.origin_lat, user.origin_lng, precision=7)
        dest_hash = geohash.encode(user.dest_lat, user.dest_lng, precision=7)
        
        # Step 2: Route similarity using OSM routing
        user_route = self.router.compute(user.origin, user.dest)
        
        # Step 3: Find candidates with route overlap > 60%
        candidates = self.route_index.query(user_route, overlap_threshold=0.6)
        
        # Step 4: Score each match
        scored = []
        for candidate in candidates:
            score = self.score_match(user, candidate)
            if score.total > 0.65:
                scored.append(CarpoolMatch(
                    candidate_id=candidate.anonymized_id,
                    route_overlap_pct=score.route_overlap,
                    time_delta_min=score.time_delta,
                    shared_employer=score.employer_match,  # Only shown if both opted in
                    gender_compatible=score.gender_check,
                    safety_rating=candidate.safety_score,
                    estimated_saving_inr=score.cost_saving,
                    co2_saved_kg=score.co2_saving,
                ))
        
        return sorted(scored, key=lambda x: x.score, reverse=True)[:5]
    
    def score_match(self, a: CarpoolRequest, b: CarpoolRequest) -> MatchScore:
        return MatchScore(
            route_overlap = self.compute_route_overlap(a, b),          # 0-1
            time_delta = abs((a.depart_time - b.depart_time).seconds) / 900,  # 0-1 for 15min
            employer_match = 0.2 if a.employer_id == b.employer_id else 0,
            gender_check = self.gender_preference_compatible(a, b),
            safety_score = b.verified_aadhaar * 0.3 + b.app_rating * 0.7,
            # Total weighted score
        )
    
    # SAFETY FEATURES (non-negotiable for adoption, especially women)
    SAFETY_FEATURES = [
        "Aadhaar-verified users only for carpooling",
        "Live trip sharing with trusted contacts",
        "Panic button → KSP + trusted contact + BUTS NOC",
        "Driver rating visible before accepting",
        "Trip recorded (not shared unless incident)",
        "Woman-to-woman matching preference honored",
        "Corporate pool lanes for verified employer routes",
    ]`} />
    </Card>

    <Card title="4.3 — Green Credits Economy (Incentive Design)" color="#f59e0b">
      <CodeBlock code={`# Game theory + behavioral economics for traffic management
# Inspired by Singapore's EMAS + Stockholm's congestion pricing learnings

GREEN_CREDITS_SYSTEM = {
    
    "earning_actions": {
        "travel_off_peak_metro": 50,      # Per trip, 6-7AM or 10AM-4PM
        "carpool_as_passenger": 30,        # Per trip
        "use_bmtc_bus": 20,               # Per trip
        "cycle_to_metro": 40,             # Per trip, validates via GPS
        "work_from_home": 25,             # Employer API confirms
        "avoid_peak_by_30min": 35,        # Compared to your usual pattern
        "report_valid_incident": 15,       # Confirmed by system
        "refer_new_user_active": 200,      # Once per month active
    },
    
    "redemption_options": {
        "bbmp_property_tax_discount": "1 credit = ₹1 off, up to 20% tax",
        "bmtc_pass_discount": "1000 credits = ₹500 monthly pass",
        "namma_metro_free_rides": "500 credits = 10 free trips",
        "swiggy_zepto_voucher": "Partner program (they pay for customer acquisition)",
        "bbmp_parking_fee_waiver": "In city parking lots",
        "ev_charging_discount": "At BESCOM EV stations",
        "vehicle_registration_fee": "Annual renewal discount",
    },
    
    "gamification": {
        "streak_bonus": "7-day off-peak streak = 2x credits",
        "leaderboard": "Neighborhood / employer / apartment level",
        "level_system": ["Commuter", "Navigator", "Road Warrior", "Green Hero", "City Saver"],
        "badges": ["First Carpool", "50-day Metro Streak", "Carbon Zero Week"],
        "monthly_challenge": "Company with highest avg score gets featured + tax benefit",
    },
    
    "anti_gaming_measures": {
        "gps_verification": "Trip must match claimed route",
        "transit_api_confirm": "Metro/bus trips confirmed via transit APIs",
        "anomaly_detection": "ML detects unusual claiming patterns",
        "employer_api_verify": "WFH claims cross-checked",
        "daily_caps": "Max 200 credits per day prevents abuse",
    }
}

# PROJECTED IMPACT (based on Singapore, London data extrapolated to Bengaluru)
IMPACT_PROJECTION = {
    "peak_shift_from_incentives": "12-15% of peak users shift by 30+ minutes",
    "carpool_adoption_target": "8% of private car commuters in Year 1",
    "pt_modal_shift": "5% increase in metro/bus ridership from app users",
    "net_congestion_reduction": "8-12% on ORR, 6-10% on arterials",
}`} />
    </Card>
  </div>
);

const Layer5 = () => (
  <div>
    <SectionHeader title="Layer 5: Physical Infrastructure Intelligence" subtitle="Smart hardware, adaptive infrastructure, enforcement that works" />

    <Card title="5.1 — Adaptive Signal Controller Hardware" color="#ef4444">
      <CodeBlock code={`# Current reality: 80% of Bengaluru signals run on fixed timing from 2005.
# Upgrade path: 3 tiers based on intersection complexity

SIGNAL_UPGRADE_TIERS = {
    
    "Tier 1 — Adaptive (200 intersections, Year 1)": {
        "hardware": "SCOOT-compatible controller + 5G modem",
        "cost_per_junction": "₹8-12 lakhs",
        "capability": "RL agent receives state, sends phase command",
        "connectivity": "5G primary, 4G fallback, local ONNX model for offline",
        "latency": "< 100ms round trip to edge node",
        "failsafe": "Reverts to last-known-good fixed timing if disconnected > 30s",
    },
    
    "Tier 2 — Sensor + Feedback (600 intersections, Year 2)": {
        "hardware": "Inductive loop upgrade + camera + standard controller",
        "cost_per_junction": "₹3-5 lakhs",
        "capability": "Sends real-time data, receives timing plans (not per-phase commands)",
        "update_interval": "Every 5 minutes based on demand",
    },
    
    "Tier 3 — Monitoring Only (2000 intersections, Year 3)": {
        "hardware": "Camera only",
        "cost_per_junction": "₹80K-1.5L",
        "capability": "Data ingestion only, manual signal control",
        "value": "Data completeness for GNN model",
    },
}

# EMERGENCY VEHICLE PRE-EMPTION
class EmergencyPreemption:
    """
    Ambulance/Fire truck approaching? Clear the path automatically.
    Current Bengaluru reality: ambulances take 45min for 3km trips.
    Target: < 8 minutes door-to-hospital.
    """
    
    def handle_emv(self, vehicle: EmergencyVehicle):
        # Step 1: Get vehicle's GPS + estimated route (hospital destination known)
        route = self.router.fastest_route(vehicle.current_pos, vehicle.destination)
        eta_per_junction = self.compute_arrival_times(route, vehicle.speed)
        
        # Step 2: Pre-clear signals 90 seconds ahead of vehicle
        for junction_id, arrival_time in eta_per_junction.items():
            pre_clear_at = arrival_time - timedelta(seconds=90)
            self.schedule_green(junction_id, at=pre_clear_at, duration=45)
        
        # Step 3: Push alert to all vehicles in corridor (via app)
        self.broadcast_emv_alert(route, corridor_width_m=200)
        
        # Step 4: Notify hospitals on route (trauma center prep)
        self.notify_hospital(vehicle.destination, vehicle.patient_condition)`} />
    </Card>

    <Card title="5.2 — Variable Message Signs (VMS) Intelligence" color="#06b6d4">
      <CodeBlock code={`class VMSContentEngine:
    """
    Bengaluru has 120 VMS signs. Currently: manually updated, often wrong.
    New: AI-generated, contextual, actionable messaging. Updated every 2 minutes.
    """
    
    MESSAGE_RULES = {
        "congestion_ahead": {
            "trigger": "downstream_congestion > 70% within 1km",
            "template": "{ROUTE} HEAVY | {ALTERNATE} SAVES {TIME_SAVED} MIN",
            "example": "ORR SILK BOARD HEAVY | USE HOSUR RD SAVES 12 MIN",
            "display_time_s": 8,
        },
        "incident": {
            "trigger": "incident_active AND upstream_of_vms",
            "template": "ACCIDENT {DISTANCE}KM AHEAD | {LANES} BLOCKED | USE {ALTERNATE}",
            "example": "ACCIDENT 800M AHEAD | LEFT LANE BLOCKED | USE OUTER RING RD",
        },
        "rain_alert": {
            "trigger": "rainfall > 10mm/hr",
            "template": "HEAVY RAIN AHEAD | REDUCE SPEED | MAINTAIN {SAFE_DISTANCE}M GAP",
        },
        "parking_guidance": {
            "trigger": "within_500m_of_major_parking AND time_in_CBD",
            "template": "{PARKING_NAME}: {EMPTY_SPOTS} SPOTS AVAILABLE | {DISTANCE}M RIGHT",
            "example": "GARUDA MALL: 43 SPOTS | 200M RIGHT",
        },
        "event_divert": {
            "trigger": "major_event_within_2km AND 2hr_around_event_time",
            "template": "{EVENT} TODAY | ROAD CLOSED | BEST ROUTE: {ROUTE}",
        },
        "commute_coach": {
            "trigger": "no_incidents AND light_congestion",
            "template": "TRAVEL TIME TO WHITEFIELD: {TIME} MIN | BEST WINDOW: {OPTIMAL_TIME}",
        },
    }
    
    def generate_message(self, sign: VMSSign, context: TrafficContext) -> str:
        applicable_rules = self.match_rules(sign.location, context)
        
        # Priority order: Emergency > Incident > Congestion > Parking > Info
        highest_priority = max(applicable_rules, key=lambda r: r.priority)
        
        # Generate message, ensure < 50 chars (readability at speed)
        message = self.format_template(highest_priority, context)
        assert len(message) <= 50, f"VMS message too long: {message}"
        
        return message`} />
    </Card>

    <Card title="5.3 — Automated Enforcement Engine" color="#8b5cf6">
      <CodeBlock code={`class TrafficEnforcementEngine:
    """
    Zero human involvement in fine generation.
    Linked to: Digilocker (RC/DL verification) + VAHAN (vehicle DB) + mParivahan
    
    KEY DESIGN PRINCIPLE: Enforcement that's too frequent becomes a tax.
    Smart enforcement changes behavior.
    """
    
    ENFORCEABLE_VIOLATIONS = {
        "wrong_side_driving": {
            "detection": "CV directional flow analysis",
            "confidence_threshold": 0.92,   # High bar — legal implication
            "fine_inr": 1000,
            "escalation": "license_flag_after_3x",
        },
        "signal_jumping": {
            "detection": "Phase state + vehicle crossing line during red",
            "confidence_threshold": 0.95,
            "fine_inr": 500,
        },
        "no_helmet_two_wheeler": {
            "detection": "YOLOv8 helmet classifier on 2-wheelers",
            "confidence_threshold": 0.88,
            "fine_inr": 500,
            "note": "False positive audit: human review sample of 5%",
        },
        "bus_lane_violation": {
            "detection": "Lane occupancy + vehicle class",
            "fine_inr": 2000,
            "enforcement_window": "6AM-10PM",
        },
        "wrong_parking_blocking_flow": {
            "detection": "Stationary vehicle in flow lane > 5 min",
            "fine_inr": 500 + towing_fee,
            "auto_dispatch_tow": True,
        },
        "overloading_heavy_vehicle": {
            "detection": "Piezoelectric strip weight + VAHAN registered GVW",
            "fine_inr": 2000,
        },
    }
    
    def process_violation(self, evidence: ViolationEvidence):
        # Step 1: LP recognition (ANPR)
        plate = self.anpr.read(evidence.frame, confidence=0.90)
        if plate.confidence < 0.90:
            return  # Insufficient evidence — DROP, don't guess
        
        # Step 2: Vehicle lookup in VAHAN DB (NIC API)
        vehicle = self.vahan_api.lookup(plate.number)
        
        # Step 3: Generate challan via mParivahan API
        challan = self.mparivahan.create_challan(
            vehicle_number=plate.number,
            owner_name=vehicle.owner,
            violation_type=evidence.violation_type,
            location=evidence.gps_coordinates,
            timestamp=evidence.timestamp,
            evidence_url=self.upload_evidence(evidence),
            fine_amount=self.calculate_fine(vehicle, evidence),
        )
        
        # Step 4: SMS + DigiLocker notification to owner
        self.notify_owner(vehicle, challan)
        
        # Step 5: 30-day window to pay/dispute online
        # Step 6: Disputed? → Human review by traffic police
        
    def calculate_fine(self, vehicle: Vehicle, evidence: ViolationEvidence) -> int:
        base = self.ENFORCEABLE_VIOLATIONS[evidence.violation_type]["fine_inr"]
        
        # Repeat offender multiplier
        prior_violations = self.get_prior_violations(vehicle.number, days=365)
        multiplier = 1.0 + (0.5 * min(prior_violations, 4))  # Max 3x
        
        return int(base * multiplier)`} />
    </Card>

    <Card title="5.4 — Smart Parking Network" color="#22c55e">
      <Alert type="info"><strong>The hidden congestion driver:</strong> Studies in Bengaluru CBD show 28-32% of traffic is cars circling looking for parking. Solving parking = solving congestion.</Alert>
      <CodeBlock code={`PARKING_SYSTEM_ARCHITECTURE = {
    
    "sensor_types": {
        "ground_sensors": "Magnetometer in each bay — detects metal mass",
        "camera_based": "1 camera per 20 bays, CV occupancy detection",
        "barrier_count": "Entry/exit counting for aggregate estimates",
    },
    
    "target_locations": [
        # Phase 1: High-impact zones
        "MG Road / Brigade Road precinct (12 parking structures)",
        "Koramangala commercial zone (8 lots)",
        "Whitefield IT parks (all have unused capacity but poor signage)",
        "Indiranagar 100ft road (18 roadside bays)",
        # Phase 2: All BBMP-managed lots + major malls
    ],
    
    "data_api": {
        "endpoint": "GET /api/v1/parking/nearby",
        "params": {"lat": float, "lng": float, "radius_m": int},
        "response": {
            "lots": [
                {
                    "name": str,
                    "distance_m": int,
                    "empty_spots": int,
                    "total_spots": int,
                    "price_per_hour_inr": float,
                    "opens": str,
                    "closes": str,
                    "ev_charging": bool,
                    "navigation_deeplink": str,
                }
            ],
            "updated_at": "ISO8601",
        }
    },
    
    "dynamic_pricing": {
        "peak_multiplier": 1.5,    # Encourages faster turnover
        "off_peak_discount": 0.7,  # Encourages structured parking behavior  
        "pre_booking_discount": 0.85,  # Reserve via app = guaranteed spot
    }
}`} />
    </Card>
  </div>
);

const Layer6 = () => (
  <div>
    <SectionHeader title="Layer 6: Governance & Interoperability" subtitle="The hardest layer. Technology is trivial; institutional coordination is the real problem." />

    <Card title="6.1 — The Silo Problem (What We're Up Against)" color="#ef4444">
      <Table
        headers={["Agency", "Controls", "Their Priority", "Why They Won't Share"]}
        rows={[
          ["BBMP", "Roads, signals, parking", "Road quality / elections", "Data = power"],
          ["BTP (Traffic Police)", "Enforcement, signals", "Revenue from fines", "System bypass risk"],
          ["BMTC", "Bus fleet, routes", "Ridership numbers", "Fleet data competitive"],
          ["BMRCL (Metro)", "Metro, last mile", "Fare revenue", "Footfall data sensitive"],
          ["BESCOM", "EV charging, street lights", "Load management", "Grid data private"],
          ["BWSSB", "Water mains (under roads)", "Leak prevention", "Digging schedules"],
          ["NHAI", "Highways, ORR, flyovers", "Toll revenue", "Traffic flow = toll data"],
          ["BDA", "Town planning, new roads", "Approvals backlog", "GIS data classified"],
        ]}
      />
      <Alert type="warning"><strong>The Fix:</strong> Don't ask for data sharing. Build something that makes each agency's OWN JOB easier using shared data. Then they opt in.</Alert>
    </Card>

    <Card title="6.2 — BUTS Data Federation Architecture" color="#3b82f6">
      <CodeBlock code={`class BUTSDataFederation:
    """
    The political insight: agencies won't push data.
    They will PULL value from a shared platform.
    
    Build the platform, demonstrate value to each agency separately,
    let them opt in at their own pace.
    """
    
    AGENCY_VALUE_PROPOSITIONS = {
        "BBMP": {
            "gives": "Signal timing control data, road work permits",
            "gets": [
                "Dashboard showing which roads are most congested → maintenance priority",
                "Pothole report heatmap from citizen app (auto-generated)",
                "Construction ROI: which new roads reduced congestion most",
                "Traffic impact model for every new building permit",
            ],
            "first_hook": "Pothole heatmap from citizen reports — easy win, visible impact",
        },
        "BTP": {
            "gives": "Incident reports, current signal phases",
            "gets": [
                "AI-predicted congestion hot spots for patrol deployment",
                "Automated evidence for challan (reduces court rejection)",
                "VIP movement route optimization",
                "Annual stats report (career / budget justification)",
            ],
            "first_hook": "Challan auto-generation → revenue goes UP",
        },
        "BMTC": {
            "gives": "Bus GPS, passenger counts, schedule",
            "gets": [
                "Optimized bus routes based on actual travel demand (not 1990s routes)",
                "Signal priority corridors for buses",
                "Predictive maintenance alerts from telemetry",
                "Ridership heat maps for route expansion decisions",
            ],
        },
        "BMRCL": {
            "gives": "Station crowding, gate counts",
            "gets": [
                "Feeder bus coordination (buses arrive as trains do)",
                "First/last mile demand heatmap → where to build next station",
                "Carpool app integration → more metro users from suburbs",
            ],
        },
    }
    
    # API CONTRACT — every agency gets an isolated read key
    # They RECEIVE data, not expose their raw systems
    
    class AgencyDataContract:
        """
        Each agency gets:
        1. A dashboard tailored to their KPIs
        2. A read API for their own data enriched by BUTS
        3. A webhook for events relevant to them
        
        They never see other agencies' raw data — only aggregated insights.
        This is the diplomatic solution.
        """
        
        def get_agency_dashboard_config(self, agency: str) -> DashboardConfig:
            return AGENCY_DASHBOARDS[agency]  # Customized view per agency`} />
    </Card>

    <Card title="6.3 — Open Data API (Public + Developer Ecosystem)" color="#8b5cf6">
      <CodeBlock code={`# Bengaluru Open Traffic API — Any startup can build on this
# Inspired by Singapore's LTA DataMall, NYC OpenData

OPEN_DATA_API = {
    "base_url": "https://api.buts.bengaluru.gov.in/v1",
    
    "public_endpoints": {
        "GET /traffic/live": {
            "description": "Real-time congestion grid (1km x 1km cells)",
            "rate_limit": "100 calls/hour (free)",
            "response": "GeoJSON grid with congestion_score, avg_speed, updated_at",
            "auth": "API key (free registration)",
        },
        "GET /incidents/active": {
            "description": "All active traffic incidents",
            "rate_limit": "200 calls/hour",
            "response": "GeoJSON points with type, severity, affected_lanes, estimated_clearance",
        },
        "GET /corridors/{id}/forecast": {
            "description": "45-minute traffic forecast for major corridors",
            "response": "Time series of predicted congestion [5,15,30,45 min]",
        },
        "GET /parking/availability": {
            "description": "Real-time parking availability",
            "response": "List of lots with empty_spots, price, distance",
        },
        "GET /transit/realtime": {
            "description": "BMTC + Metro real-time positions and delays",
            "response": "GTFS-RT format (standard, works with any transit app)",
        },
    },
    
    "premium_endpoints": {  # For businesses, paid, higher rate limits
        "GET /heatmap/historical": "1-year historical congestion data",
        "POST /route/optimize": "Enterprise route optimization for fleets",
        "GET /events/impact": "Traffic impact forecast for events",
        "GET /analytics/corridor": "Deep corridor analytics for urban planners",
    },
    
    "webhook_subscriptions": {
        "incident.created": "Real-time incident alerts by area",
        "congestion.threshold_exceeded": "Alert when area crosses set threshold",
        "signal.phase_changed": "Signal state changes (for research)",
    },
    
    "developer_program": {
        "hackathons": "Quarterly BUTS hackathons with ₹50L prize pool",
        "sandbox": "Full test environment with anonymized historical data",
        "documentation": "OpenAPI 3.0 spec + Postman collections + SDKs (Python, JS, Java)",
    }
}`} />
    </Card>
  </div>
);

const Layer7 = () => (
  <div>
    <SectionHeader title="Layer 7: Security, Privacy & Compliance" subtitle="A city-scale system is a city-scale attack surface. Every data point is someone's life." />

    <Card title="7.1 — Threat Model" color="#ef4444">
      <Table
        headers={["Threat", "Impact", "Mitigation", "Priority"]}
        rows={[
          ["Signal controller compromise", "Create gridlock / accidents", "Air-gapped signal network, HSM-signed commands", "P0 — Critical"],
          ["GPS spoofing of fleet data", "Poison ML training data", "Anomaly detection, multi-source validation", "P0"],
          ["CV model adversarial attack", "Miss incidents, miscount vehicles", "Ensemble models, confidence thresholds, human audit", "P1"],
          ["Citizen data breach", "1M+ user location histories exposed", "End-to-end encryption, zero-trust, min data collection", "P0"],
          ["ANPR data abuse", "Mass surveillance / tracking", "Plate data hashed after 24hr, no retention", "P0"],
          ["DDoS on API gateway", "City operations disrupted", "Cloudflare enterprise, rate limiting, edge caching", "P1"],
          ["Insider threat (agency employee)", "Data exfiltration", "Role-based access, audit logs, DLP", "P1"],
          ["Traffic data market manipulation", "Real estate/business decisions corrupted", "API rate limits, query auditing, anomaly detection", "P2"],
        ]}
      />
    </Card>

    <Card title="7.2 — Privacy Architecture" color="#8b5cf6">
      <CodeBlock code={`PRIVACY_BY_DESIGN = {
    
    "data_minimization": {
        "principle": "Collect only what's needed for the specific function",
        "examples": [
            "Carpool matching: uses geohash (150m precision), NOT exact address",
            "Travel time measurement: hashes device MAC/IP, never stores raw",
            "ANPR: stores plate + timestamp + location for MAX 24 hours",
            "CV people counting: aggregates only, no individual tracking",
        ]
    },
    
    "differential_privacy": {
        "where": "Any aggregate statistic published via Open Data API",
        "implementation": "Add calibrated Laplace noise (ε=1.0) to all aggregates",
        "result": "Individual cannot be identified from published data",
        "tool": "Apple's DP library + Google's DP library",
    },
    
    "anonymization_pipeline": """
        Raw GPS trace → Strip device ID → Geohash to 100m → 
        Remove first/last 200m (home/office privacy) → 
        Aggregate with DP noise → Publish
    """,
    
    "data_retention": {
        "raw_sensor_data": "7 days (Kafka hot tier)",
        "aggregated_traffic_data": "2 years (model training)",
        "citizen_app_trips": "90 days (user can delete anytime)",
        "enforcement_evidence": "3 years (legal compliance)",
        "anpr_plate_data": "24 hours (operational only)",
        "model_training_data": "Anonymized indefinitely",
    },
    
    "user_rights": {
        "right_to_delete": "All personal data deleted within 72 hours",
        "right_to_export": "DPDP Act 2023 compliant data portability",
        "opt_out": "Can use basic features without location sharing",
        "transparency": "Clear log of every data point used about you",
    },
    
    "legal_compliance": {
        "india_dpdp_act_2023": "Full compliance — DPO appointed, consent framework",
        "it_act_2000": "Cybersecurity compliance",
        "surveillance_safeguards": "No individual tracking without court order",
        "no_sale_of_data": "Hard legal covenant — BUTS data never sold",
    }
}`} />
    </Card>

    <Card title="7.3 — Network Security Architecture" color="#ef4444">
      <CodeBlock code={`NETWORK_SECURITY = """

┌────────────────────────────────────────────────────────┐
│                  INTERNET / UNTRUSTED                  │
└─────────────────────────┬──────────────────────────────┘
                          │
              [Cloudflare WAF + DDoS Protection]
                          │
┌─────────────────────────▼──────────────────────────────┐
│              DMZ — Public API Gateway                  │
│  [Kong API Gateway]  [Rate Limiter]  [Auth Service]    │
│  [JWT Verification]  [TLS 1.3 termination]             │
└─────────────────────────┬──────────────────────────────┘
                          │
              [Service Mesh — Istio with mTLS]
                          │
┌─────────────────────────▼──────────────────────────────┐
│              CORE SERVICES (Zero Trust)                │
│  Every service-to-service call: mTLS authenticated     │
│  Every action: logged to immutable audit trail         │
│  Principle: No service trusts any other by default     │
└─────────────────────────┬──────────────────────────────┘
                          │
┌─────────────────────────▼──────────────────────────────┐
│         SIGNAL CONTROL NETWORK (AIR-GAPPED)            │
│  PHYSICALLY SEPARATE from cloud infrastructure         │
│  Commands: Signed with HSM private key                 │
│  Signal controller: Verifies signature before acting   │
│  Failsafe: If no valid command in 30s → fixed timing   │
│  NO direct internet access to signal controllers       │
└────────────────────────────────────────────────────────┘

KEY SECURITY CONTROLS:
• All secrets in HashiCorp Vault (never in config files)
• Container images scanned (Snyk) before deployment
• Infrastructure as Code (Terraform) — no manual changes
• Immutable infrastructure — deploy new, don't patch running
• SOC 24x7 with SIEM (Splunk) + automated threat response
• Penetration test quarterly by external red team
• Bug bounty program (₹50K - ₹20L per valid finding)
"""`} />
    </Card>
  </div>
);

const Layer8 = () => (
  <div>
    <SectionHeader title="Layer 8: Deployment, DevOps & Reliability" subtitle="A traffic system that goes down causes real accidents. 99.99% uptime is non-negotiable." />

    <Card title="8.1 — Kubernetes Deployment Architecture" color="#06b6d4">
      <CodeBlock code={`# Infrastructure: 3 Availability Zones in Mumbai (AWS ap-south-1)
# Plus: On-premise Kubernetes in BBMP data center (regulatory)

CLUSTER_ARCHITECTURE = {
    "production_cloud": {
        "provider": "AWS Mumbai (ap-south-1)",
        "k8s": "EKS 1.28",
        "node_pools": {
            "ml_inference": "GPU nodes (p3.2xlarge x 20) — GNN + LSTM inference",
            "stream_processing": "Compute optimized (c6i.4xlarge x 30) — Flink",
            "api_services": "General purpose (m6i.2xlarge x 40) — API layer",
            "edge_gateway": "Network optimized (c6gn.4xlarge x 10) — Kafka",
        },
        "storage": "EFS for shared + S3 for lake + ElastiCache Redis cluster",
        "availability": "Multi-AZ, min 2 replicas per critical service",
    },
    
    "on_premise_bbmp": {
        "purpose": "Regulatory compliance — government data stays on-premise",
        "hardware": "Dell PowerEdge R750 x 20 in BBMP server room",
        "k8s": "Rancher K3s",
        "workloads": "Signal control commands, enforcement data, citizen data",
        "connectivity": "Private MPLS to cloud (10Gbps, redundant)",
    }
}

# CRITICAL SERVICES — SLAs
SLOS = {
    "signal_command_delivery": {"target": "99.99%", "latency_p99": "200ms"},
    "incident_detection": {"target": "99.9%", "false_negative_rate": "< 2%"},
    "citizen_app_api": {"target": "99.9%", "latency_p95": "300ms"},
    "open_data_api": {"target": "99.5%", "latency_p95": "500ms"},
    "ml_inference_gnn": {"target": "99.9%", "latency_p99": "2s"},
    "kafka_ingestion": {"target": "99.99%", "message_lag_max": "5s"},
}

# DEPLOYMENT PIPELINE
CICD_PIPELINE = """
Developer → PR → GitHub Actions:
  1. Unit tests (pytest, jest) — must pass
  2. Integration tests (testcontainers) — must pass
  3. Security scan (Snyk, SAST) — must pass
  4. Container build + push to ECR
  5. Helm chart lint + template validation
  
Merge → GitOps (ArgoCD):
  1. Dev environment deploy (auto)
  2. Integration test suite on dev
  3. Staging deploy (auto)
  4. Load test + chaos engineering (Gremlin)
  5. Production: CANARY 5% → manual approval → 25% → 50% → 100%
  
FOR SIGNAL CONTROL CHANGES:
  1. Digital twin validation (must improve, not regress)
  2. Shadow mode (30 days minimum)
  3. Canary: 5 intersections → 50 → 200 → full
  4. Human approval gate at each stage
"""`} />
    </Card>

    <Card title="8.2 — Observability Stack" color="#f59e0b">
      <CodeBlock code={`OBSERVABILITY = {
    
    "metrics": {
        "tool": "Prometheus + Grafana",
        "key_dashboards": [
            "City-wide congestion heatmap (live)",
            "Kafka lag per topic (real-time)",
            "ML model prediction accuracy (rolling 24hr)",
            "Sensor health grid (which sensors are down)",
            "Signal compliance rate (RL vs fixed timing)",
            "API latency percentiles per endpoint",
            "Incident detection recall/precision",
            "Green Credits economy health",
        ]
    },
    
    "logging": {
        "tool": "ELK Stack (Elasticsearch + Logstash + Kibana)",
        "structured_logging": "JSON format, every log has: trace_id, service, level, timestamp",
        "retention": "30 days hot, 1 year cold (S3)",
        "alert_examples": [
            "ERROR rate > 1% for any service → PagerDuty",
            "Signal command timeout > 5% → Critical alert",
            "ANPR database unreachable → High alert",
        ]
    },
    
    "tracing": {
        "tool": "Jaeger distributed tracing",
        "sampling": "100% for signal commands, 5% for API calls",
        "trace_example": "Citizen reports incident → app API → incident classifier → signal override → VMS update",
    },
    
    "alerting_runbooks": {
        "kafka_lag_spike": "Auto-scale Flink consumers → if no improvement in 5min → page team",
        "gnn_model_drift": "Fallback to rule-based predictions → schedule model retrain",
        "signal_controller_offline": "Activate local fixed-timing mode → dispatch maintenance",
        "api_gateway_500s": "Enable circuit breaker → serve cached responses → page on-call",
    },
    
    "chaos_engineering": {
        "tool": "Gremlin",
        "weekly_drills": [
            "Kill 30% of Kafka brokers → system must recover in < 60s",
            "Spike API traffic 10x → autoscaling must handle",
            "Corrupt sensor stream → data quality must detect and isolate",
            "Disconnect 50 edge nodes → edge failsafe must activate",
        ]
    }
}`} />
    </Card>
  </div>
);

const Layer9 = () => (
  <div>
    <SectionHeader title="Layer 9: Edge Cases — Every Failure Mode Solved" subtitle="The system that handles the unexpected is the system that gets trusted." />

    <Card title="9.1 — Bengaluru-Specific Edge Cases" color="#ef4444">
      <Table
        headers={["Edge Case", "Frequency", "Problem", "Solution"]}
        rows={[
          ["Power outage (BESCOM load shedding)", "Daily in summer", "Sensors + signals go offline", "UPS backup (4hr), auto-revert to fixed timing, BESCOM API integration for planned cuts"],
          ["Monsoon waterlogging", "June-September", "Sensors flooded, roads impassable", "Flood sensor grid, IMD integration, auto-close waterlogged routes in routing"],
          ["RCB / football match surge", "~40 days/year", "Sudden 40% congestion spike post-event", "Event calendar API, pre-position signal plans 2hr before event ends"],
          ["Bandh / hartal", "~15 days/year", "Opposite problem: empty roads but violent incidents", "Civil alert API → disable non-essential routing, emergency services pre-positioned"],
          ["VVIP movement (PM/President)", "~30 times/year", "Road closures with 0 notice", "SPG/PSO API (secure) → pre-plan alternate corridors, push to app users"],
          ["Cow/animal on road", "Common", "CV model trained on international data misses", "Retrain with Bengaluru-specific dataset including cows, auto-rickshaws, handcarts"],
          ["Three-wheeler auto negotiation", "Always", "Autos stop anywhere, ignore signals", "Separate auto queue model, enforcement geo-fence in key areas"],
          ["GPS dead zones (underpasses, flyovers)", "Dozens of locations", "Fleet tracking lost for 30-90 seconds", "Map known dead zones, linear interpolation with speed + heading"],
          ["Fiber cut on BBMP roads (during road work)", "Weekly", "Edge node loses connectivity", "4G/5G failover, local-only mode, maintenance alert auto-generated"],
          ["New road not in OSM yet", "Monthly", "Routing sends drivers to non-existent road", "Weekly OSM delta sync + BBMP GIS diff + community reporting"],
        ]}
      />
    </Card>

    <Card title="9.2 — System Degradation Modes" color="#8b5cf6">
      <CodeBlock code={`DEGRADATION_PLAYBOOK = {
    
    "Level 0 — Fully Operational": {
        "status": "All systems go",
        "signal_control": "RL agent, full GNN predictions",
        "monitoring": "Full sensor coverage",
    },
    
    "Level 1 — Partial Sensor Loss (< 20% sensors)": {
        "trigger": "Sensor health dashboard < 80%",
        "signal_control": "RL agent continues with imputed data",
        "action": "Increase adjacent sensor weight, dispatch maintenance",
        "user_impact": "None visible",
    },
    
    "Level 2 — Connectivity Issues (Edge → Cloud disrupted)": {
        "trigger": "Edge node reports cloud disconnect > 10s",
        "signal_control": "Local ONNX model on edge node (last synced plan)",
        "action": "Auto-reconnect loop, page on-call if > 60s",
        "user_impact": "15-20% degraded prediction accuracy",
        "duration": "Up to 4 hours on battery backup",
    },
    
    "Level 3 — ML Model Failure": {
        "trigger": "Prediction accuracy < 70% rolling 1hr",
        "signal_control": "Rule-based system (Webster's formula — proven 1950s method)",
        "action": "Auto-rollback ML model to previous version",
        "user_impact": "Signal timing less optimal but safe",
    },
    
    "Level 4 — Major Infrastructure Failure": {
        "trigger": "Cloud region outage OR BBMP DC failure",
        "signal_control": "Fixed timing programs (pre-loaded in each controller)",
        "action": "Incident response → manual intervention by BTP",
        "user_impact": "Pre-BUTS behavior (still better than nothing)",
    },
    
    "Level 5 — Cyber Attack / Data Integrity Compromise": {
        "trigger": "Security team detects active attack",
        "signal_control": "IMMEDIATE: Disconnect signal network from cloud",
        "action": "Air-gap all safety-critical systems, investigate",
        "user_impact": "Manual signal control → BTP officers deployed",
        "recovery": "Full forensic audit before reconnection",
    },
}

# THE GOLDEN RULE: A traffic system that fails safely is better than
# one that fails dangerously. Every failure mode defaults to FIXED TIMING,
# never to an unknown state.`} />
    </Card>
  </div>
);

const Roadmap = () => (
  <div>
    <SectionHeader title="Execution Roadmap" subtitle="Ship value in 90 days. Transform the city in 3 years." />

    <Card title="Phase 0 — Foundation (Days 1-90)" color="#22c55e">
      <Alert type="success"><strong>Non-negotiable rule:</strong> Ship something real in 90 days or the project dies politically. The first deliverable must be VISIBLE to citizens and agencies.</Alert>
      <CodeBlock code={`PHASE_0_DELIVERABLES = {
    "Day 30": [
        "Data federation layer live — BBMP, BTP, BMTC data in one dashboard",
        "Real-time congestion map (public URL) built from existing data",
        "Kafka cluster up, first 3 sensor feeds ingesting",
    ],
    "Day 60": [
        "Edge nodes deployed at 20 worst intersections",
        "Incident detection prototype live (CV + flow anomaly)",
        "Agency dashboards demo'd to BBMP Commissioner + traffic DCP",
        "Citizen app beta (iOS + Android, 10K beta users from tech community)",
    ],
    "Day 90": [
        "Adaptive signals LIVE at 5 intersections (KR Circle + 4 others)",
        "VMS signs updated by BUTS system (not manually) at 10 locations",
        "Press coverage + measurable metric: publish before/after queue times",
        "Hire: 40-person engineering team (20 from campus + 20 experienced)",
    ],
}`} />
    </Card>

    <Card title="Phase 1 — Scale (Months 4-12)" color="#3b82f6">
      <Table
        headers={["Month", "Milestone", "Success Metric"]}
        rows={[
          ["4", "200 intersections on adaptive control", "20% queue reduction at pilot intersections"],
          ["5", "BMTC bus priority corridors live", "BMTC on-time performance up 15%"],
          ["6", "Citizen app v1.0 public launch", "500K downloads, 4.2+ app store rating"],
          ["7", "Parking oracle: 500 lots live", "5% CBD traffic reduction from parking search"],
          ["8", "Green Credits economy launches", "50K active earners, 8% peak shift"],
          ["9", "Enforcement engine at 100 cameras", "₹15 crore challan recovery, 18% violation reduction"],
          ["10", "Digital twin v1 operational", "Road work permits validated in < 10 minutes"],
          ["11", "Open Data API public launch", "20 startups building on API within 60 days"],
          ["12", "Year 1 report: all KPIs published", "Measured: 15% reduction in peak congestion"],
        ]}
      />
    </Card>

    <Card title="Phase 2 — City-Wide (Year 2-3)" color="#8b5cf6">
      <CodeBlock code={`YEAR_2_3_TARGETS = {
    "signals": "All 2,800 intersections on BUTS (adaptive or monitored)",
    "congestion": "35-40% reduction in peak hours on major corridors",
    "citizen_app": "3M active users, 25% of Bengaluru commuters",
    "enforcement": "95% of major violations captured, 40% reduction in repeat offenses",
    "transit": "BMTC ridership up 30%, Metro first-mile solution operational",
    "carpool": "200K active carpool pairs, 150K private car trips replaced daily",
    "parking": "All 50,000 formal parking bays on the oracle",
    "open_data": "100+ startups and civic apps using BUTS API",
    "replication": "BUTS framework adopted by Pune, Mumbai, Chennai (₹500 crore licensing)",
    
    "economics": {
        "investment": "₹1,200 crore over 3 years",
        "annual_productivity_gain": "₹8,000+ crore (168hrs saved x 10M workers)",
        "fuel_savings": "₹2,000 crore/year (reduced idle time)",
        "accident_reduction_value": "₹1,500 crore/year",
        "ROI_period": "< 8 months on productivity alone",
    }
}`} />
    </Card>

    <Card title="The Team You Need to Build This" color="#ef4444">
      <Table
        headers={["Role", "Count", "Where to Hire", "Key Skill"]}
        rows={[
          ["ML Engineers (GNN/RL)", "8", "IISc, IIT, Swiggy/Ola/Flipkart", "PyTorch Geometric, stable-baselines3"],
          ["Platform/Infra Engineers", "10", "Amazon/Microsoft/Atlassian Bengaluru", "Kafka, k8s, Flink"],
          ["CV Engineers", "5", "Samsung R&D, Bosch Bengaluru", "YOLOv8, ByteTrack, ANPR"],
          ["Backend Engineers", "12", "Any product company", "Go (APIs), Python (data)"],
          ["Mobile Engineers", "4", "Namma Yatri, Rapido", "React Native, offline-first"],
          ["Data Engineers", "6", "Analytics companies", "dbt, Airflow, Spark"],
          ["Security Engineers", "3", "CERT-In empanelled firms", "Zero-trust, HSM, VAPT"],
          ["Traffic Engineering Experts", "4", "RITES, DIMTS, AECOM India", "Signal timing, SUMO"],
          ["UX Researchers", "2", "Thoughtworks, design studios", "Mobility user research"],
          ["Governance/Policy Leads", "3", "IAS officers, think tanks", "Agency coordination"],
        ]}
      />
    </Card>
  </div>
);

const SECTION_COMPONENTS = {
  overview: Overview,
  layer1: Layer1,
  layer2: Layer2,
  layer3: Layer3,
  layer4: Layer4,
  layer5: Layer5,
  layer6: Layer6,
  layer7: Layer7,
  layer8: Layer8,
  layer9: Layer9,
  roadmap: Roadmap,
};

function BUTSDeepDive() {
  const [active, setActive] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isMobile, isTablet } = useViewport();
  const ActiveComponent = SECTION_COMPONENTS[active];
  const contentRef = useRef(null);

  const handleSelect = (id) => {
    setActive(id);
    setSidebarOpen(false);
    if (contentRef.current) contentRef.current.scrollTop = 0;
  };

  const activeSection = sections.find(s => s.id === active);

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif", display: "flex", flexDirection: "column", height: "100%", background: "#f3f4f6", position: "relative" }}>

      {/* Mobile/Tablet: Top section picker */}
      {!isDesktop(isMobile, isTablet) && (
        <div style={{ background: "#1a1a2e", padding: "10px 16px", flexShrink: 0, display: "flex", alignItems: "center", gap: 10, borderBottom: "2px solid #3b82f6" }}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{ background: "#2d2d4e", border: "none", color: "#fff", borderRadius: 6, padding: "7px 12px", cursor: "pointer", fontSize: 18, lineHeight: 1, flexShrink: 0 }}
          >☰</button>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ color: "#60a5fa", fontSize: 13, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{activeSection?.label}</div>
            <div style={{ color: "#6b6b8e", fontSize: 10 }}>BUTS Architecture · {sections.indexOf(activeSection)+1}/{sections.length}</div>
          </div>
          <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
            <button onClick={() => { const i = sections.findIndex(s=>s.id===active); if(i>0) handleSelect(sections[i-1].id); }}
              style={{ background: "#2d2d4e", border: "none", color: i => i>0?"#60a5fa":"#444", borderRadius: 4, padding: "5px 10px", cursor: "pointer", fontSize: 14 }}>‹</button>
            <button onClick={() => { const i = sections.findIndex(s=>s.id===active); if(i<sections.length-1) handleSelect(sections[i+1].id); }}
              style={{ background: "#2d2d4e", border: "none", color: "#60a5fa", borderRadius: 4, padding: "5px 10px", cursor: "pointer", fontSize: 14 }}>›</button>
          </div>
        </div>
      )}

      {/* Mobile drawer overlay */}
      {!isDesktop(isMobile, isTablet) && sidebarOpen && (
        <div style={{ position: "absolute", inset: 0, zIndex: 100, display: "flex" }}>
          <div style={{ width: Math.min(280, window.innerWidth * 0.85), background: "#1a1a2e", overflowY: "auto", display: "flex", flexDirection: "column", boxShadow: "4px 0 20px rgba(0,0,0,0.5)" }}>
            <div style={{ padding: "16px", borderBottom: "1px solid #2d2d4e", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: "#fff" }}>BUTS Sections</div>
                <div style={{ fontSize: 10, color: "#8b8bae", marginTop: 2 }}>Technical Architecture</div>
              </div>
              <button onClick={() => setSidebarOpen(false)} style={{ background: "#2d2d4e", border: "none", color: "#fff", borderRadius: 6, padding: "6px 10px", cursor: "pointer", fontSize: 16 }}>✕</button>
            </div>
            <div style={{ flex: 1, padding: "8px 0" }}>
              {sections.map(s => (
                <button key={s.id} onClick={() => handleSelect(s.id)} style={{
                  display: "block", width: "100%", padding: "11px 16px",
                  textAlign: "left", background: active === s.id ? "#3b82f6" : "transparent",
                  color: active === s.id ? "#fff" : "#b0b0cc",
                  border: "none", cursor: "pointer", fontSize: 14,
                  fontWeight: active === s.id ? 700 : 400,
                  borderLeft: active === s.id ? "3px solid #60a5fa" : "3px solid transparent",
                }}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <div style={{ flex: 1, background: "rgba(0,0,0,0.5)" }} onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Desktop Sidebar */}
        {isDesktop(isMobile, isTablet) && (
          <div style={{ width: isTablet ? 200 : 230, background: "#1a1a2e", overflowY: "auto", padding: "16px 0", flexShrink: 0 }}>
            <div style={{ padding: "0 16px 20px", borderBottom: "1px solid #2d2d4e" }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#fff", lineHeight: 1.2 }}>BUTS</div>
              <div style={{ fontSize: 11, color: "#8b8bae", marginTop: 4 }}>Bengaluru Unified Traffic System</div>
              <div style={{ fontSize: 11, color: "#8b8bae" }}>Full Technical Architecture</div>
            </div>
            <div style={{ padding: "8px 0" }}>
              {sections.map(s => (
                <button key={s.id} onClick={() => handleSelect(s.id)} style={{
                  display: "block", width: "100%", padding: "9px 16px",
                  textAlign: "left", background: active === s.id ? "#3b82f6" : "transparent",
                  color: active === s.id ? "#fff" : "#b0b0cc",
                  border: "none", cursor: "pointer", fontSize: 13,
                  fontWeight: active === s.id ? 600 : 400,
                  borderLeft: active === s.id ? "3px solid #60a5fa" : "3px solid transparent",
                  transition: "all 0.15s"
                }}>{s.label}</button>
              ))}
            </div>
            <div style={{ padding: "16px", borderTop: "1px solid #2d2d4e", marginTop: 8 }}>
              <div style={{ fontSize: 11, color: "#6b6b8e", lineHeight: 1.5 }}>
                Senior Dev Depth Mode<br />Every problem. Every solution.<br />Every line of code.
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div ref={contentRef} style={{ flex: 1, overflowY: "auto", padding: isMobile ? "16px" : isTablet ? "20px 24px" : "32px 40px" }}>
          <div style={{ maxWidth: 900 }}>
            <ActiveComponent />
          </div>
        </div>
      </div>
    </div>
  );
}

const FONT_BUDGET = `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=DM+Sans:wght@300;400;500;600&display=swap');`;

// ALL BUDGET DATA
const PHASES = ["Year 1", "Year 2", "Year 3"];

const CATEGORIES = [
  {
    id: "hardware",
    label: "Hardware & Sensors",
    icon: "⚙️",
    color: "#FF6B35",
    description: "Physical infrastructure deployed across Bengaluru's roads",
    items: [
      {
        name: "Smart CCTV Cameras (4MP PTZ)",
        detail: "3,100 new cameras (60% of 5,200 target; reuse existing 40%)",
        unit: "₹2.5L/camera × 3,100",
        y1: 4650, y2: 2000, y3: 1100,
        note: "Includes compute-capable camera with edge inference"
      },
      {
        name: "Inductive Loop Detectors",
        detail: "8,400 loops across all lanes at key intersections",
        unit: "₹25K/loop installed",
        y1: 1050, y2: 840, y3: 630,
        note: "Installation requires road cutting — labor intensive"
      },
      {
        name: "LiDAR Pods (3D sensing)",
        detail: "120 pods at complex intersections (Silk Board, KR Circle etc.)",
        unit: "₹20L/pod",
        y1: 1200, y2: 600, y3: 600,
        note: "Handles pedestrians + cyclists — critical for Indian roads"
      },
      {
        name: "Piezoelectric Weight Strips",
        detail: "3,600 strips for vehicle classification + weight",
        unit: "₹20K/strip installed",
        y1: 480, y2: 240, y3: 0,
        note: "Detects overloaded trucks — enforcement use"
      },
      {
        name: "RFID Gantries",
        detail: "84 gantries on all major entry/exit corridors",
        unit: "₹20L/gantry",
        y1: 840, y2: 336, y3: 504,
        note: "Vehicle classification + speed on approach roads"
      },
      {
        name: "Bluetooth/WiFi Probes",
        detail: "1,200 probes for travel time measurement",
        unit: "₹8K/probe",
        y1: 384, y2: 288, y3: 288,
        note: "Hashes MAC addresses — privacy compliant"
      },
      {
        name: "Environmental Sensors",
        detail: "450 sensors (rain, air quality, visibility)",
        unit: "₹50K/sensor",
        y1: 1125, y2: 1125, y3: 0,
        note: "Rain detection critical — Bengaluru monsoon causes 2x congestion"
      },
      {
        name: "Edge Compute Nodes (Jetson AGX Orin)",
        detail: "420 nodes — 1 per cluster of 8 intersections + 20% spare",
        unit: "₹5L/node hardware + ₹1L install",
        y1: 1680, y2: 504, y3: 252,
        note: "NVIDIA Jetson AGX Orin — 275 TOPS, runs YOLOv8 + RL agent locally"
      },
      {
        name: "Signal Controller Upgrades",
        detail: "Tier 1: 200 intersections (adaptive) + Tier 2: 600 + Tier 3: 2000",
        unit: "T1:₹10L | T2:₹4L | T3:₹1.2L",
        y1: 3600, y2: 4960, y3: 2880,
        note: "Tier 1 first — highest congestion intersections prioritized"
      },
      {
        name: "VMS Sign Upgrades & New Signs",
        detail: "120 existing upgraded + 60 new signs at key corridors",
        unit: "₹15L/sign (upgrade + AI connectivity)",
        y1: 1800, y2: 450, y3: 450,
        note: "Variable Message Signs — currently manually updated, often wrong"
      },
      {
        name: "On-Premise Server Hardware (BBMP DC)",
        detail: "20× Dell PowerEdge R750 + storage + networking",
        unit: "Lump sum",
        y1: 2000, y2: 1000, y3: 500,
        note: "Regulatory requirement — govt data must stay on-premise"
      },
      {
        name: "Power, UPS & Networking",
        detail: "UPS backup (4hr) per signal controller + fiber + 5G modems",
        unit: "Distributed across install",
        y1: 1500, y2: 800, y3: 400,
        note: "Critical for BESCOM power cuts — daily event in summer"
      },
      {
        name: "Civil Works & Installation Labor",
        detail: "Road cutting, conduit laying, mounting, commissioning",
        unit: "~25% of hardware cost",
        y1: 4000, y2: 2500, y3: 1200,
        note: "Highest underestimated cost in smart city projects"
      },
    ]
  },
  {
    id: "cloud",
    label: "Cloud & Connectivity",
    icon: "☁️",
    color: "#4ECDC4",
    description: "AWS Mumbai infrastructure + connectivity for all field devices",
    items: [
      {
        name: "AWS Compute (EKS + EC2)",
        detail: "GPU nodes for ML + compute for streaming + API clusters",
        unit: "₹8 crore/yr → ₹12 → ₹18",
        y1: 800, y2: 1200, y3: 1800,
        note: "GPU instances (p3.2xlarge) dominate cost — can optimize with spot"
      },
      {
        name: "AWS Storage & Database",
        detail: "S3 data lake + RDS PostgreSQL + ElastiCache Redis cluster",
        unit: "₹2 crore/yr → ₹3 → ₹4",
        y1: 200, y2: 300, y3: 400,
        note: "InfluxDB time-series on EC2; S3 lifecycle to Glacier for old data"
      },
      {
        name: "AWS Networking & CDN",
        detail: "VPC, Direct Connect to BBMP, CloudFront for citizen app",
        unit: "₹1.5 crore/yr",
        y1: 150, y2: 200, y3: 250,
        note: "Direct Connect (10Gbps, redundant) to BBMP on-prem — non-negotiable"
      },
      {
        name: "Cellular Connectivity (5G/4G SIMs)",
        detail: "~1,200 cellular-connected edge nodes on Jio/Airtel enterprise",
        unit: "₹3K/SIM/month × 1,200",
        y1: 432, y2: 648, y3: 864,
        note: "Primary 5G + 4G fallback; fiber for high-density clusters"
      },
      {
        name: "MPLS & Leased Lines",
        detail: "BBMP DC ↔ AWS Mumbai 10Gbps redundant link",
        unit: "₹60L/year per line × 2",
        y1: 120, y2: 120, y3: 120,
        note: "MPLS from Tata/Airtel enterprise — SLA backed"
      },
    ]
  },
  {
    id: "software",
    label: "Software & Licenses",
    icon: "💾",
    color: "#A855F7",
    description: "Third-party platforms, APIs, and tooling licenses",
    items: [
      {
        name: "Google Maps Platform APIs",
        detail: "Routes API for route optimization + real-time conditions",
        unit: "₹15K/day × 365",
        y1: 548, y2: 548, y3: 548,
        note: "Can reduce cost by caching + using HERE Maps as backup"
      },
      {
        name: "Confluent Kafka (Managed)",
        detail: "3-broker managed Kafka for streaming pipeline",
        unit: "₹2 crore/year",
        y1: 200, y2: 250, y3: 300,
        note: "Alternatively run open-source on EC2 — saves 60% but adds ops burden"
      },
      {
        name: "Databricks / ML Platform",
        detail: "Model training, feature store, experiment tracking",
        unit: "₹3 crore/year",
        y1: 300, y2: 350, y3: 400,
        note: "Can use open-source MLflow + Feast instead to cut 80% cost"
      },
      {
        name: "Monitoring Stack (Datadog + PagerDuty)",
        detail: "APM, infrastructure monitoring, alerting",
        unit: "₹1.5 crore/year",
        y1: 150, y2: 200, y3: 250,
        note: "On-prem Prometheus + Grafana is viable alternative at lower scale"
      },
      {
        name: "Security Tools (Cloudflare, Snyk, Vault)",
        detail: "WAF + DDoS, code security scanning, secrets management",
        unit: "₹1 crore/year",
        y1: 100, y2: 120, y3: 140,
        note: "Cloudflare Enterprise for API gateway protection — non-negotiable"
      },
      {
        name: "SUMO Traffic Simulator",
        detail: "Open source — but enterprise support + compute for simulation",
        unit: "₹30L/year (support + infra)",
        y1: 150, y2: 100, y3: 100,
        note: "SUMO is free/open-source; cost is compute for running digital twin"
      },
      {
        name: "Digilocker / VAHAN / mParivahan API",
        detail: "NIC APIs for vehicle DB, Digilocker for enforcement",
        unit: "Government rate card",
        y1: 50, y2: 60, y3: 70,
        note: "Nominal cost; requires MoU with NIC and MoRTH"
      },
      {
        name: "Other SaaS (Jira, GitHub, Figma, etc.)",
        detail: "Dev tooling for 50-120 person engineering org",
        unit: "₹50-80L/year",
        y1: 50, y2: 70, y3: 90,
        note: "Standard engineering tool stack"
      },
    ]
  },
  {
    id: "people",
    label: "People & Talent",
    icon: "👥",
    color: "#F59E0B",
    description: "The largest ongoing cost — and the most critical investment",
    items: [
      {
        name: "ML / AI Engineers (GNN, RL, CV)",
        detail: "8 engineers @ avg ₹40L CTC — senior hires from IISc/Ola/Swiggy",
        unit: "Year 1: 8, Y2: 12, Y3: 16",
        y1: 320, y2: 528, y3: 768,
        note: "GNN + RL expertise is scarce — expect competition from Big Tech"
      },
      {
        name: "Platform & Infrastructure Engineers",
        detail: "Kafka, k8s, Flink specialists — avg ₹35L CTC",
        unit: "10 → 14 → 18 engineers",
        y1: 350, y2: 525, y3: 700,
        note: "Kafka/Flink at this scale requires battle-hardened ops experience"
      },
      {
        name: "Computer Vision Engineers",
        detail: "YOLOv8, ByteTrack, ANPR specialists — avg ₹38L",
        unit: "5 → 7 → 8 engineers",
        y1: 190, y2: 294, y3: 342,
        note: "Must retrain on Indian traffic datasets — autos, cows, handcarts"
      },
      {
        name: "Backend & API Engineers",
        detail: "Go + Python engineers for microservices — avg ₹28L",
        unit: "12 → 18 → 25 engineers",
        y1: 336, y2: 554, y3: 840,
        note: "Largest team — builds API layer, citizen app backend, agency integrations"
      },
      {
        name: "Mobile Engineers (iOS + Android)",
        detail: "React Native team for citizen app — avg ₹30L",
        unit: "4 → 5 → 6 engineers",
        y1: 120, y2: 165, y3: 210,
        note: "Offline-first architecture critical — 4G dead zones in underpasses"
      },
      {
        name: "Data Engineers",
        detail: "dbt, Airflow, Spark — avg ₹28L",
        unit: "6 → 8 → 10 engineers",
        y1: 168, y2: 246, y3: 350,
        note: "Data pipeline reliability = system reliability"
      },
      {
        name: "Security Engineers",
        detail: "Zero-trust, HSM, VAPT specialists — avg ₹45L (premium skill)",
        unit: "3 → 4 → 5 engineers",
        y1: 135, y2: 198, y3: 270,
        note: "Can't compromise here — signal compromise = city-scale attack"
      },
      {
        name: "Traffic Engineering Consultants",
        detail: "RITES / DIMTS / AECOM experts for signal timing, SUMO",
        unit: "4 consultants @ ₹50L avg",
        y1: 200, y2: 250, y3: 300,
        note: "Domain expertise that pure software engineers cannot replace"
      },
      {
        name: "UX Researchers & Designers",
        detail: "Mobility-focused UX for citizen app + agency dashboards",
        unit: "4 → 5 → 6 people",
        y1: 80, y2: 125, y3: 180,
        note: "App adoption lives or dies on UX quality"
      },
      {
        name: "Program Management & Governance",
        detail: "PMO, vendor management, agency coordination leads",
        unit: "8 → 10 → 12 people",
        y1: 320, y2: 450, y3: 600,
        note: "Underestimated in every smart city project. Budget generously."
      },
      {
        name: "Field Operations Team",
        detail: "Sensor health monitoring, maintenance dispatch, installation oversight",
        unit: "10 → 20 → 30 field staff",
        y1: 200, y2: 400, y3: 600,
        note: "30% of sensors malfunction daily. Need fast-response field ops."
      },
    ]
  },
  {
    id: "rd",
    label: "R&D & Model Development",
    icon: "🔬",
    color: "#EC4899",
    description: "Building what doesn't exist yet — Indian traffic AI from scratch",
    items: [
      {
        name: "GPU Training Cluster",
        detail: "8× A100 80GB for GNN + LSTM + RL training runs",
        unit: "₹4L/GPU/month on AWS × 8 × 12",
        y1: 384, y2: 200, y3: 100,
        note: "Biggest cost: 50M step RL training ≈ 3 weeks on 8× A100"
      },
      {
        name: "Indian Traffic Dataset Annotation",
        detail: "Label 500K+ frames — vehicles, pedestrians, violations",
        unit: "₹8/frame annotation + QA",
        y1: 300, y2: 150, y3: 50,
        note: "Western datasets useless — Indian traffic is fundamentally different"
      },
      {
        name: "IISc / IIT Research Partnerships",
        detail: "Joint research on GNN traffic models, RL safety guarantees",
        unit: "₹2 crore/year per institution × 2",
        y1: 400, y2: 400, y3: 400,
        note: "Dual benefit: talent pipeline + legitimacy for government buy-in"
      },
      {
        name: "SUMO Digital Twin Setup",
        detail: "Import Bengaluru OSM + BBMP GIS, calibrate simulation",
        unit: "One-time + annual maintenance",
        y1: 200, y2: 80, y3: 80,
        note: "Road network import + calibration to match real-world behavior"
      },
      {
        name: "Shadow Mode Testing Infrastructure",
        detail: "A/B infra to run RL alongside fixed-timing for comparison",
        unit: "Engineering + infra cost",
        y1: 100, y2: 50, y3: 50,
        note: "Deploy RL, compare outputs for 14+ days before going live"
      },
    ]
  },
  {
    id: "citizen",
    label: "Citizen App & Ecosystem",
    icon: "📱",
    color: "#10B981",
    description: "The behavior change layer — technology is 30%, behavior is 70%",
    items: [
      {
        name: "Citizen App QA & Accessibility",
        detail: "Dedicated QA team, accessibility audit, Kannada/Hindi localisation",
        unit: "Additional to eng team cost",
        y1: 150, y2: 100, y3: 80,
        note: "Localisation non-negotiable — significant % of Bengaluru not English-first"
      },
      {
        name: "User Acquisition & Marketing",
        detail: "Digital campaigns, employer partnerships, RWA outreach",
        unit: "₹5 crore Y1 (launch), ₹3 crore Y2-3",
        y1: 500, y2: 300, y3: 300,
        note: "Without 500K users, behavior change impact is negligible"
      },
      {
        name: "Green Credits Subsidy Pool",
        detail: "Actual cash/credit paid out to citizens for behavior change",
        unit: "₹50 avg × 100K users/month",
        y1: 300, y2: 800, y3: 1200,
        note: "This IS the incentive. If this pool is tiny, nobody changes behavior."
      },
      {
        name: "Partner Integrations (Swiggy, Zepto, Metro)",
        detail: "Technical + commercial partnerships for credits redemption",
        unit: "Integration cost + revenue share",
        y1: 100, y2: 80, y3: 80,
        note: "Partners get customer acquisition; BUTS gets credible rewards"
      },
      {
        name: "Developer Ecosystem & Hackathons",
        detail: "Quarterly hackathons, API docs, SDKs, sandbox environment",
        unit: "₹1 crore/year + ₹50L prize pool/hackathon",
        y1: 200, y2: 200, y3: 200,
        note: "Open ecosystem multiplies value — startups build what we haven't"
      },
    ]
  },
  {
    id: "security",
    label: "Security & Compliance",
    icon: "🔐",
    color: "#EF4444",
    description: "City-scale system = city-scale attack surface. No shortcuts.",
    items: [
      {
        name: "HSM (Hardware Security Modules)",
        detail: "For signing all signal commands — Thales/nCipher",
        unit: "₹25L/unit × 6 units",
        y1: 150, y2: 50, y3: 50,
        note: "Signal commands signed with HSM private key. No HSM = no trust."
      },
      {
        name: "Quarterly Penetration Testing",
        detail: "External red team by CERT-In empanelled firm",
        unit: "₹50L/quarter",
        y1: 200, y2: 200, y3: 200,
        note: "City infrastructure. Must be attacked by professionals before criminals do."
      },
      {
        name: "Bug Bounty Program",
        detail: "HackerOne platform, ₹50K-₹20L per valid finding",
        unit: "Platform + expected payouts",
        y1: 100, y2: 150, y3: 150,
        note: "Crowdsourced security — cheapest way to find real vulnerabilities"
      },
      {
        name: "DPDP Act 2023 Compliance",
        detail: "DPO appointment, consent framework, audit trail, legal",
        unit: "Legal fees + DPO salary + tooling",
        y1: 150, y2: 100, y3: 100,
        note: "India's new data protection law — non-compliance = operations shutdown"
      },
      {
        name: "SOC Operations (24×7)",
        detail: "Security Operations Center, SIEM (Splunk), incident response",
        unit: "₹1.5 crore/year",
        y1: 150, y2: 200, y3: 250,
        note: "Can outsource to managed SOC provider to reduce cost by 40%"
      },
    ]
  },
  {
    id: "governance",
    label: "Governance & Legal",
    icon: "🏛️",
    color: "#6366F1",
    description: "The invisible but decisive 70% of the problem",
    items: [
      {
        name: "Agency MoU & Legal Framework",
        detail: "Legal team to draft MoUs with BBMP, BTP, BMTC, BMRCL, NHAI",
        unit: "Law firm fees + IAS coordination",
        y1: 150, y2: 50, y3: 50,
        note: "Each MoU requires months of negotiation — start Day 1"
      },
      {
        name: "Independent Technical Audit",
        detail: "Annual audit of ML models for bias, accuracy, fairness",
        unit: "₹50L/year",
        y1: 50, y2: 75, y3: 100,
        note: "Enforcement system must be auditable. Wrong fines = public backlash."
      },
      {
        name: "Urban Mobility Policy Consultants",
        detail: "Ex-DIMTS/WRI India advisors for policy design",
        unit: "₹1.5 crore/year",
        y1: 150, y2: 150, y3: 150,
        note: "Technology without policy = expensive toy"
      },
      {
        name: "Public Communication & Outreach",
        detail: "Citizen awareness, media, multilingual communication",
        unit: "₹80L/year",
        y1: 80, y2: 100, y3: 100,
        note: "Public opposition killed Stockholm congestion pricing — then it came back after referendum showed support"
      },
    ]
  },
  {
    id: "contingency",
    label: "Contingency & Escalation",
    icon: "🛡️",
    color: "#78716C",
    description: "Every infra project at this scale runs over. Budget for it explicitly.",
    items: [
      {
        name: "Hardware Cost Escalation (15%)",
        detail: "Import duties, supply chain, global semiconductor pricing",
        unit: "15% of hardware budget",
        y1: 1500, y2: 800, y3: 500,
        note: "Camera + sensor components are import-dependent. Rupee depreciation risk."
      },
      {
        name: "Civil Works Overruns",
        detail: "Road cutting permits, BBMP delays, utility strikes",
        unit: "20% of civil works estimate",
        y1: 800, y2: 500, y3: 240,
        note: "Every smart city project in India underestimates civil works by 2x"
      },
      {
        name: "Staff Attrition Buffer",
        detail: "Backfill + recruitment cost for expected 20% annual attrition",
        unit: "20% headcount × ₹5L recruitment",
        y1: 100, y2: 160, y3: 240,
        note: "Hot market for ML/infra talent. Budget for counter-offers."
      },
      {
        name: "Scope Creep Reserve",
        detail: "New requirements from agencies, political changes, new corridors",
        unit: "10% of total annual budget",
        y1: 1000, y2: 1200, y3: 1500,
        note: "Non-negotiable in government projects. Spend it or return it."
      },
    ]
  },
];

function lakhs(val) {
  if (val >= 10000) return `₹${(val / 10000).toFixed(1)}Cr`;
  return `₹${val.toLocaleString()}L`;
}


function BUTSBudgetView() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [activePhase, setActivePhase] = useState("all");
  const [showDetails, setShowDetails] = useState({});

  const getTotal = (cat, phase) => {
    const items = cat.items;
    if (phase === "all") return items.reduce((s, i) => s + i.y1 + i.y2 + i.y3, 0);
    if (phase === "Y1") return items.reduce((s, i) => s + i.y1, 0);
    if (phase === "Y2") return items.reduce((s, i) => s + i.y2, 0);
    if (phase === "Y3") return items.reduce((s, i) => s + i.y3, 0);
  };

  const grandTotal = CATEGORIES.reduce((s, cat) => s + getTotal(cat, activePhase), 0);

  const catTotal = (cat) => getTotal(cat, activePhase);

  const phaseGrandTotal = (phase) =>
    CATEGORIES.reduce((s, cat) => s + getTotal(cat, phase), 0);

  const filtered = activeCategory
    ? CATEGORIES.filter((c) => c.id === activeCategory)
    : CATEGORIES;

  return (
    <>
      <style>{`
        ${FONT_BUDGET}
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0a0a0f; }
        .budget-root {
          font-family: 'DM Sans', sans-serif;
          background: #0a0a0f;
          min-height: 100vh;
          color: #e2e8f0;
        }
        .mono { font-family: 'JetBrains Mono', monospace; }
        .syne { font-family: 'Syne', sans-serif; }
        
        .hero {
          background: linear-gradient(135deg, #0a0a0f 0%, #111128 50%, #0a0a0f 100%);
          border-bottom: 1px solid #1e1e3a;
          padding: 40px 48px 32px;
          position: relative;
          overflow: hidden;
        }
        .hero::before {
          content: '';
          position: absolute;
          top: -80px; right: -80px;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .hero-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: #FF6B35;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .hero-title {
          font-family: 'Syne', sans-serif;
          font-size: 38px;
          font-weight: 800;
          color: #fff;
          line-height: 1.1;
          margin-bottom: 8px;
        }
        .hero-sub {
          color: #64748b;
          font-size: 15px;
          max-width: 520px;
        }
        
        .summary-bar {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: #1e1e3a;
          border-bottom: 1px solid #1e1e3a;
        }
        .summary-cell {
          background: #0d0d1a;
          padding: 20px 28px;
          transition: background 0.2s;
        }
        .summary-cell:hover { background: #12122a; }
        .summary-cell-label {
          font-size: 11px;
          color: #475569;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-family: 'JetBrains Mono', monospace;
          margin-bottom: 6px;
        }
        .summary-cell-val {
          font-family: 'Syne', sans-serif;
          font-size: 28px;
          font-weight: 800;
          color: #FF6B35;
        }
        .summary-cell-sub {
          font-size: 12px;
          color: #475569;
          margin-top: 3px;
        }

        .controls {
          padding: 20px 48px;
          display: flex;
          gap: 8px;
          align-items: center;
          border-bottom: 1px solid #1a1a30;
          flex-wrap: wrap;
        }
        .ctrl-label {
          font-size: 11px;
          color: #475569;
          font-family: 'JetBrains Mono', monospace;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-right: 8px;
        }
        .pill {
          padding: 6px 14px;
          border-radius: 4px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          border: 1px solid transparent;
          transition: all 0.15s;
          font-family: 'DM Sans', sans-serif;
        }
        .pill-active {
          background: #FF6B35;
          color: #fff;
          border-color: #FF6B35;
        }
        .pill-inactive {
          background: #0d0d1a;
          color: #64748b;
          border: 1px solid #1e1e3a;
        }
        .pill-inactive:hover { border-color: #FF6B35; color: #FF6B35; }
        
        .divider { width: 1px; height: 24px; background: #1e1e3a; margin: 0 4px; }
        
        .body { padding: 32px 48px; }
        
        .cat-block {
          margin-bottom: 24px;
          border: 1px solid #1a1a30;
          border-radius: 8px;
          overflow: hidden;
        }
        .cat-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px;
          cursor: pointer;
          transition: background 0.15s;
        }
        .cat-header:hover { background: #0d0d1a; }
        .cat-title-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .cat-icon {
          font-size: 20px;
          width: 36px; height: 36px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 6px;
          background: #111128;
        }
        .cat-name {
          font-family: 'Syne', sans-serif;
          font-size: 17px;
          font-weight: 700;
          color: #fff;
        }
        .cat-desc {
          font-size: 12px;
          color: #475569;
          margin-top: 2px;
        }
        .cat-total {
          font-family: 'JetBrains Mono', monospace;
          font-size: 22px;
          font-weight: 600;
          text-align: right;
        }
        .cat-pct {
          font-size: 11px;
          color: #475569;
          text-align: right;
          margin-top: 2px;
          font-family: 'JetBrains Mono', monospace;
        }
        
        .cat-bar-wrap { padding: 0 24px 12px; }
        .cat-bar-bg {
          height: 4px;
          background: #1a1a30;
          border-radius: 2px;
          overflow: hidden;
        }
        .cat-bar-fill {
          height: 4px;
          border-radius: 2px;
          transition: width 0.4s ease;
        }
        
        .items-table {
          width: 100%;
          border-collapse: collapse;
        }
        .item-row {
          border-top: 1px solid #111128;
          cursor: pointer;
          transition: background 0.1s;
        }
        .item-row:hover { background: #0d0d16; }
        .item-cell {
          padding: 12px 24px;
          font-size: 14px;
          vertical-align: top;
        }
        .item-name { color: #cbd5e1; font-weight: 500; }
        .item-detail { color: #475569; font-size: 12px; margin-top: 3px; }
        .item-unit { 
          color: #334155; 
          font-size: 11px; 
          font-family: 'JetBrains Mono', monospace;
          margin-top: 3px;
        }
        .item-note-row { 
          background: #0a0a12;
          border-top: 1px dashed #1a1a30;
        }
        .item-note {
          padding: 8px 24px 10px 60px;
          font-size: 12px;
          color: #4B5563;
          font-style: italic;
        }
        .item-num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          font-weight: 600;
          text-align: right;
          white-space: nowrap;
        }
        .item-phase-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 4px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          text-align: right;
        }
        .ph { color: #334155; }
        .col-h {
          padding: 8px 24px;
          font-size: 11px;
          color: #334155;
          font-family: 'JetBrains Mono', monospace;
          text-transform: uppercase;
          letter-spacing: 1px;
          background: #080810;
          border-top: 1px solid #111128;
        }

        .grand-footer {
          background: #080810;
          border: 1px solid #FF6B35;
          border-radius: 8px;
          padding: 24px 32px;
          margin-top: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .grand-label {
          font-family: 'Syne', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: #fff;
        }
        .grand-sub { font-size: 13px; color: #475569; margin-top: 4px; }
        .grand-val {
          font-family: 'JetBrains Mono', monospace;
          font-size: 40px;
          font-weight: 600;
          color: #FF6B35;
        }
        
        .roi-section {
          margin-top: 32px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .roi-card {
          background: #0d0d1a;
          border: 1px solid #1a1a30;
          border-radius: 8px;
          padding: 20px 24px;
        }
        .roi-card-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 14px;
          color: #94a3b8;
          margin-bottom: 14px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .roi-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
          border-bottom: 1px solid #111128;
          font-size: 13px;
        }
        .roi-row:last-child { border-bottom: none; }
        .roi-key { color: #64748b; }
        .roi-val { font-family: 'JetBrains Mono', monospace; font-weight: 600; color: #10B981; }
        .roi-val-neg { font-family: 'JetBrains Mono', monospace; font-weight: 600; color: #EF4444; }
        

        @media (max-width: 1024px) {
          .summary-bar { grid-template-columns: repeat(2, 1fr) !important; }
          .hero { padding: 24px !important; }
          .hero-title { font-size: 26px !important; }
          .controls { padding: 10px 16px !important; flex-wrap: wrap !important; }
          .body { padding: 14px 16px 80px !important; }
          .grand-footer { flex-direction: column; gap: 10px; text-align: center; }
          .grand-val { font-size: 28px !important; }
          .roi-section { grid-template-columns: 1fr !important; }
          .cat-header { flex-direction: column; gap: 10px; align-items: flex-start !important; }
          .cat-header .cat-right { align-self: flex-end; }
        }
        @media (max-width: 640px) {
          .summary-bar { grid-template-columns: 1fr 1fr !important; }
          .summary-cell { padding: 14px 16px !important; }
          .summary-cell-val { font-size: 20px !important; }
          .cat-header { padding: 14px 16px !important; }
          .cat-bar-wrap { padding: 0 16px 10px !important; }
          .item-cell { padding: 10px 14px !important; }
          .col-h { padding: 6px 14px !important; }
          .pill { padding: 5px 10px !important; font-size: 11px !important; }
          .cat-name { font-size: 15px !important; }
          .items-table { font-size: 12px !important; }
          .cat-total { font-size: 18px !important; }
        }

      `}</style>

      <div className="budget-root">
        {/* HERO */}
        <div className="hero">
          <div className="hero-label">// Senior Engineering Estimate v1.0</div>
          <div className="hero-title">BUTS Budget Estimator</div>
          <div className="hero-sub">
            Bengaluru Unified Traffic System — Full 3-year capital and operational cost model.
            All figures in Indian Lakhs (L) / Crores (Cr). Not a consultant's padding exercise.
          </div>
        </div>

        {/* SUMMARY BAR */}
        <div className="summary-bar">
          {[
            { label: "3-Year Total", val: cr(phaseGrandTotal("all")), sub: "Full programme cost" },
            { label: "Year 1 (Capital Heavy)", val: cr(phaseGrandTotal("Y1")), sub: "Hardware + team build-up" },
            { label: "Year 2 (Scale)", val: cr(phaseGrandTotal("Y2")), sub: "Deploy + optimise" },
            { label: "Year 3 (Operate)", val: cr(phaseGrandTotal("Y3")), sub: "City-wide + sustain" },
          ].map((s, i) => (
            <div className="summary-cell" key={i}>
              <div className="summary-cell-label">{s.label}</div>
              <div className="summary-cell-val">{s.val}</div>
              <div className="summary-cell-sub">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* CONTROLS */}
        <div className="controls">
          <span className="ctrl-label">View</span>
          {[
            { id: "all", label: "All 3 Years" },
            { id: "Y1", label: "Year 1" },
            { id: "Y2", label: "Year 2" },
            { id: "Y3", label: "Year 3" },
          ].map((p) => (
            <button
              key={p.id}
              className={`pill ${activePhase === p.id ? "pill-active" : "pill-inactive"}`}
              onClick={() => setActivePhase(p.id)}
            >
              {p.label}
            </button>
          ))}
          <div className="divider" />
          <span className="ctrl-label">Filter</span>
          <button
            className={`pill ${activeCategory === null ? "pill-active" : "pill-inactive"}`}
            onClick={() => setActiveCategory(null)}
          >
            All Categories
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              className={`pill ${activeCategory === c.id ? "pill-active" : "pill-inactive"}`}
              onClick={() => setActiveCategory(activeCategory === c.id ? null : c.id)}
              style={activeCategory === c.id ? { background: c.color, borderColor: c.color } : {}}
            >
              {c.icon} {c.label}
            </button>
          ))}
        </div>

        {/* BODY */}
        <div className="body">
          {filtered.map((cat) => {
            const total = catTotal(cat);
            const pct = ((total / grandTotal) * 100).toFixed(1);
            const isExpanded = activeCategory === cat.id || activeCategory === null;

            return (
              <div className="cat-block" key={cat.id}>
                {/* CATEGORY HEADER */}
                <div
                  className="cat-header"
                  style={{ background: activeCategory === cat.id ? "#0d0d1a" : "transparent" }}
                  onClick={() =>
                    setActiveCategory(activeCategory === cat.id ? null : cat.id)
                  }
                >
                  <div className="cat-title-row">
                    <div className="cat-icon">{cat.icon}</div>
                    <div>
                      <div className="cat-name">{cat.label}</div>
                      <div className="cat-desc">{cat.description}</div>
                    </div>
                  </div>
                  <div>
                    <div className="cat-total" style={{ color: cat.color }}>{cr(total)}</div>
                    <div className="cat-pct">{pct}% of total</div>
                  </div>
                </div>

                {/* PROGRESS BAR */}
                <div className="cat-bar-wrap">
                  <div className="cat-bar-bg">
                    <div
                      className="cat-bar-fill"
                      style={{ width: `${pct}%`, background: cat.color }}
                    />
                  </div>
                </div>

                {/* ITEMS TABLE */}
                {isExpanded && (
                  <div>
                    <table className="items-table">
                      <thead>
                        <tr>
                          <th className="col-h" style={{ textAlign: "left" }}>Line Item</th>
                          {activePhase === "all" ? (
                            <>
                              <th className="col-h">Year 1</th>
                              <th className="col-h">Year 2</th>
                              <th className="col-h">Year 3</th>
                              <th className="col-h">Total</th>
                            </>
                          ) : (
                            <th className="col-h">{activePhase} Cost</th>
                          )}
                        </tr>
                      </thead>
                      <tbody>
                        {cat.items.map((item, idx) => {
                          const key = `${cat.id}-${idx}`;
                          const showing = showDetails[key];
                          const phaseVal =
                            activePhase === "Y1" ? item.y1 :
                            activePhase === "Y2" ? item.y2 :
                            activePhase === "Y3" ? item.y3 :
                            item.y1 + item.y2 + item.y3;

                          return (
                            <>
                              <tr
                                className="item-row"
                                key={key}
                                onClick={() =>
                                  setShowDetails((p) => ({ ...p, [key]: !p[key] }))
                                }
                              >
                                <td className="item-cell">
                                  <div className="item-name">{item.name}</div>
                                  <div className="item-detail">{item.detail}</div>
                                  <div className="item-unit mono">{item.unit}</div>
                                </td>
                                {activePhase === "all" ? (
                                  <>
                                    <td className="item-cell item-num ph">{lakhs(item.y1)}</td>
                                    <td className="item-cell item-num ph">{lakhs(item.y2)}</td>
                                    <td className="item-cell item-num ph">{lakhs(item.y3)}</td>
                                    <td className="item-cell item-num" style={{ color: cat.color }}>
                                      {lakhs(item.y1 + item.y2 + item.y3)}
                                    </td>
                                  </>
                                ) : (
                                  <td className="item-cell item-num" style={{ color: cat.color }}>
                                    {lakhs(phaseVal)}
                                  </td>
                                )}
                              </tr>
                              {showing && (
                                <tr className="item-note-row" key={key + "-note"}>
                                  <td colSpan={activePhase === "all" ? 5 : 2} className="item-note">
                                    💡 {item.note}
                                  </td>
                                </tr>
                              )}
                            </>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })}

          {/* GRAND TOTAL */}
          <div className="grand-footer">
            <div>
              <div className="grand-label">
                {activePhase === "all" ? "Total Programme Budget" : `${activePhase} Budget`}
              </div>
              <div className="grand-sub">
                {activePhase === "all"
                  ? "3-year total across all categories · Click any item for engineering rationale"
                  : `Single year view · ${filtered.length} categories shown`}
              </div>
            </div>
            <div className="grand-val">{cr(grandTotal)}</div>
          </div>

          {/* ROI SECTION */}
          <div className="roi-section">
            <div className="roi-card">
              <div className="roi-card-title">📈 Annual Value Generated (Year 3)</div>
              {[
                ["Productivity recovery (168hr × 10M workers)", "₹8,400 Cr"],
                ["Fuel savings (reduced idle time ~18%)", "₹2,200 Cr"],
                ["Accident reduction (target 30% fewer)", "₹1,500 Cr"],
                ["BMTC efficiency gains", "₹400 Cr"],
                ["Pollution reduction (health cost)", "₹600 Cr"],
                ["BUTS licensing to other cities", "₹300 Cr"],
              ].map(([k, v], i) => (
                <div className="roi-row" key={i}>
                  <span className="roi-key">{k}</span>
                  <span className="roi-val">{v}</span>
                </div>
              ))}
              <div className="roi-row" style={{ marginTop: 8 }}>
                <span style={{ fontWeight: 700, color: "#fff", fontSize: 14 }}>Total Annual Benefit</span>
                <span className="roi-val" style={{ fontSize: 16 }}>₹13,400 Cr</span>
              </div>
            </div>

            <div className="roi-card">
              <div className="roi-card-title">💡 Comparable Projects & Benchmarks</div>
              {[
                ["Pittsburgh SURTRAC adaptive signals (50 junctions)", "₹12 Cr"],
                ["Stockholm congestion pricing (full system)", "₹900 Cr"],
                ["Helsinki MaaS Whim app (mobility-as-a-service)", "₹60 Cr"],
                ["Singapore ITS (full city, 1990s-present)", "₹12,000 Cr+"],
                ["Bengaluru Metro Phase 2 (42 km)", "₹15,000 Cr"],
                ["BUTS 3-year programme (our estimate)", "₹1,150 Cr"],
              ].map(([k, v], i) => (
                <div className="roi-row" key={i}>
                  <span className="roi-key">{k}</span>
                  <span className={i === 5 ? "roi-val" : "roi-val-neg"}>{v}</span>
                </div>
              ))}
              <div className="roi-row" style={{ marginTop: 8 }}>
                <span style={{ fontWeight: 700, color: "#fff", fontSize: 14 }}>Payback Period</span>
                <span className="roi-val" style={{ fontSize: 16 }}>&lt; 12 months</span>
              </div>
            </div>
          </div>

          {/* FOOTNOTE */}
          <div style={{ marginTop: 24, padding: "16px 24px", background: "#080810", borderRadius: 8, border: "1px solid #111128" }}>
            <div style={{ fontFamily: "JetBrains Mono", fontSize: 11, color: "#334155", lineHeight: 1.8 }}>
              // ESTIMATION METHODOLOGY: Bottom-up per line item. Hardware: vendor quotes (AXIS, Bosch, NVIDIA, Dell). Cloud: AWS calculator. People: Bengaluru market rates (2025). Click any line item to see the engineering rationale behind the number. All values in Indian Rupees. 1 Crore = ₹10,000,000. Figures do not include GST (add ~18% for most hardware/software). Excludes land acquisition, metro integration capital, and political transition costs. Government tendering typically adds 20-30% to hardware costs vs market rate — accounted for in contingency.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
const FONT_REVENUE = `@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;600&display=swap');`;

// ─── REVENUE STREAMS ───────────────────────────────────────────────────────────
const STREAMS = [
  {
    id: "enforcement",
    label: "Traffic Enforcement",
    icon: "📸",
    color: "#FF4444",
    tagline: "Violations become revenue, not corruption",
    desc: "AI-automated challan generation via ANPR cameras linked to VAHAN/DigiLocker. Zero human involvement = zero bribery leakage.",
    streams: [
      { name: "Signal Jumping Fines", unit: "₹500/violation", volume: "3,00,000/month Y1 → 8,00,000/month Y3", y1: 1800, y2: 3600, y3: 4800, logic: "Bengaluru has ~2M violations/day currently; capture rate starts at 5% Y1, scales to 25% Y3 with full camera deployment" },
      { name: "Wrong-Side Driving", unit: "₹1,000/violation", volume: "50,000/month Y1 → 2,00,000/month Y3", y1: 600, y2: 1500, y3: 2400, logic: "High-confidence detection only (>92%); starts at key corridors. Single biggest dangerous violation in Bengaluru" },
      { name: "No Helmet (2-Wheeler)", unit: "₹500/violation", volume: "2,00,000/month Y1 → 6,00,000/month Y3", y1: 1200, y2: 2400, y3: 3600, logic: "65% of Bengaluru traffic is 2-wheelers. YOLOv8 helmet classifier at 88% confidence. Repeat offenders penalised 2x" },
      { name: "Bus Lane Violations", unit: "₹2,000/violation", volume: "20,000/month Y1 → 80,000/month Y3", y1: 480, y2: 960, y3: 1920, logic: "Dedicated bus lanes enforced once physically painted on ORR, Hosur Rd. Premium fine = strong deterrence" },
      { name: "Overloaded Heavy Vehicles", unit: "₹2,000–₹5,000/violation", volume: "10,000/month Y1 → 30,000/month Y3", y1: 360, y2: 900, y3: 1800, logic: "Piezoelectric strips detect weight vs VAHAN registered GVW. Significant road damage cost recovery" },
      { name: "Wrong Parking / Blocking Flow", unit: "₹500 + towing ₹2,000", volume: "30,000/month Y1 → 80,000/month Y3", y1: 750, y2: 1500, y3: 2400, logic: "Auto-dispatch tow trucks. Towing fee recovers operational cost. CBD parking blockers targeted first" },
      { name: "Repeat Offender Multiplier", unit: "1.5x–3x on base fines", volume: "5% of total violations", y1: 259, y2: 543, y3: 846, logic: "ML tracks repeat offenders by license plate. 3x multiplier after 3 violations in 365 days = strong deterrence" },
    ]
  },
  {
    id: "api",
    label: "Open Data API",
    icon: "🔌",
    color: "#3B82F6",
    tagline: "Build once, license forever",
    desc: "Real-time traffic data is extremely valuable to logistics companies, ride-hailing platforms, insurance companies, and urban developers. BUTS becomes Bengaluru's mobility data OS.",
    streams: [
      { name: "API Tier — Startup (Free → Paid)", unit: "₹2,999/month", volume: "500 startups Y1 → 2,000 Y3", y1: 120, y2: 360, y3: 720, logic: "Free tier drives adoption (100 calls/hr). Paid tier unlocks historical data + higher rate limits. 20% free→paid conversion" },
      { name: "API Tier — Enterprise (Logistics)", unit: "₹2.5L/month", volume: "20 companies Y1 → 80 Y3", y1: 600, y2: 1200, y3: 2400, logic: "Amazon, Swiggy, Zomato, BigBasket, Shadowfax all need real-time corridor data for ETA accuracy. ₹2.5L = fraction of their logistics cost savings" },
      { name: "API Tier — Insurance (Telematics)", unit: "₹10L/month", volume: "5 insurers Y1 → 15 Y3", y1: 600, y2: 900, y3: 1800, logic: "Bajaj Allianz, HDFC Ergo use traffic risk data for dynamic premium pricing. High-risk corridor data = actuarially valuable" },
      { name: "API Tier — Real Estate / Developers", unit: "₹5L/month", volume: "10 cos Y1 → 40 Y3", y1: 600, y2: 1200, y3: 2400, logic: "Prestige, Brigade, Sobha, Embassy REIT price properties on commute quality. 'Connectivity score' per pin code = product" },
      { name: "Historical Data Bulk License", unit: "₹50L one-time per year of data", volume: "10 clients Y1 → 30 Y3", y1: 500, y2: 750, y3: 1500, logic: "Academic institutions, urban planners, World Bank, ADB pay for longitudinal data sets. One-time per data batch." },
      { name: "Fleet Route Optimization API", unit: "₹1.5L/month per fleet", volume: "30 fleets Y1 → 150 Y3", y1: 540, y2: 1620, y3: 3240, logic: "BMTC, school buses, corporate shuttles, last-mile delivery optimize routes using live + predicted data. High stickiness." },
    ]
  },
  {
    id: "saas",
    label: "SaaS Dashboards",
    icon: "📊",
    color: "#8B5CF6",
    tagline: "Every agency pays for their own intelligence",
    desc: "White-labelled operational dashboards for each government agency, corporate campus, and urban developer. BUTS becomes the Salesforce of urban mobility.",
    streams: [
      { name: "Agency Operational Dashboard (BBMP/BTP/BMTC)", unit: "₹15L/month per agency", volume: "3 agencies Y1 → 8 Y3", y1: 540, y2: 900, y3: 1440, logic: "Each agency gets a KPI-driven ops dashboard they can't live without once live. BBMP: signal health, pothole heatmap. BTP: patrol deployment, incident stats." },
      { name: "IT Park / SEZ Mobility Dashboard", unit: "₹5L/month per campus", volume: "20 campuses Y1 → 80 Y3", y1: 1200, y2: 2400, y3: 4800, logic: "Manyata Tech Park, Bagmane, Whitefield IT parks all want commute quality dashboards for employee retention. ESG reporting." },
      { name: "Urban Developer Analytics Suite", unit: "₹10L/month per project", volume: "15 projects Y1 → 50 Y3", y1: 1800, y2: 3000, y3: 6000, logic: "Before a new township is approved, developer needs traffic impact analysis. Ongoing subscription for project lifetime." },
      { name: "Employer Commute Intelligence", unit: "₹2L/month per employer", volume: "50 cos Y1 → 200 Y3", y1: 1200, y2: 2400, y3: 4800, logic: "TCS, Infosys, Wipro, Goldman Sachs Bengaluru pay for employee commute analytics to plan WFH policies, shuttle routes, staggered shifts." },
    ]
  },
  {
    id: "congestion",
    label: "Congestion Pricing",
    icon: "🚗",
    color: "#F59E0B",
    tagline: "Price the road. Fund the city.",
    desc: "Dynamic congestion charge on CBD entry during peak hours. Proven in London, Stockholm, Singapore. Revenue ring-fenced for public transit improvement — politically defensible.",
    streams: [
      { name: "CBD Entry Charge (MG Road / UB City Zone)", unit: "₹75–₹150/vehicle/entry (peak)", volume: "Starts Y2: 50K vehicles/day", y1: 0, y2: 2738, y3: 4563, logic: "Modelled on Singapore ERP. 50K vehicles × ₹100 avg × 250 working days = ₹125 Cr/year. Pilot Y2 on 3km CBD zone." },
      { name: "ORR Peak Zone Charge", unit: "₹50/vehicle during peak", volume: "Starts Y2: 1.5L vehicles/day", y1: 0, y2: 0, y3: 1875, logic: "Year 3 expansion to ORR. 1.5L vehicles × ₹50 × 250 days. Revenue directly funds ORR bus lane infrastructure." },
      { name: "Exemptions (Electric Vehicles)", unit: "50% discount", volume: "EV adoption drives uptake", y1: 0, y2: -200, y3: -300, logic: "EV exemption is a policy incentive, reduces gross revenue but accelerates EV adoption. Net positive for city." },
    ]
  },
  {
    id: "parking",
    label: "Smart Parking",
    icon: "🅿️",
    color: "#10B981",
    tagline: "28% of CBD traffic is people looking for parking. Charge them to stop looking.",
    desc: "Dynamic pricing on BBMP-managed parking lots. Pre-booking via app. Real-time availability = less circling = less congestion. Revenue from scarcity pricing.",
    streams: [
      { name: "Dynamic Parking Fee Premium", unit: "1.5x–2x during peak", volume: "5,000 BBMP lots × peak hours", y1: 480, y2: 960, y3: 1440, logic: "BBMP currently charges flat ₹20-40/hour. Dynamic pricing increases to ₹60-80 at peak. 50,000 bay × 4hr avg × ₹40 premium × 250 days" },
      { name: "Pre-Booking Commission (App)", unit: "10% commission per booking", volume: "1L bookings/month Y1 → 5L Y3", y1: 72, y2: 216, y3: 600, logic: "Reserve parking via BUTS app. Reduces circling. 10% commission on avg ₹120 booking = ₹12/booking. High margin." },
      { name: "Private Parking Aggregation Commission", unit: "8% commission", volume: "Mall/office parking inventory", y1: 120, y2: 360, y3: 720, logic: "Forum Mall, Phoenix, Orion, corporate campuses list unused parking on BUTS app. Commission on each booking." },
      { name: "EV Charging Stations (at smart parking)", unit: "₹12/kWh margin over BESCOM rate", volume: "500 chargers Y1 → 2000 Y3", y1: 120, y2: 480, y3: 1920, logic: "Install fast chargers at smart parking lots. ₹12/kWh margin × 20 kWh avg session × 500 chargers × 200 sessions/month" },
    ]
  },
  {
    id: "licensing",
    label: "City Licensing & Replication",
    icon: "🏙️",
    color: "#EC4899",
    tagline: "Build once in Bengaluru. License to 50 cities.",
    desc: "The real long-term revenue model. Once BUTS works in Bengaluru, every Indian city with a traffic problem (all of them) will pay to license the platform rather than build from scratch.",
    streams: [
      { name: "Platform License — Tier 2 Cities (Pune, Ahmedabad)", unit: "₹80 Cr one-time + ₹15 Cr/year", volume: "2 cities Y2, 5 cities Y3", y1: 0, y2: 1600, y3: 4000, logic: "Pune and Mumbai ranked 4th and 6th globally for congestion. State govts pay ₹80 Cr vs ₹1,200 Cr to build from scratch. 93% savings." },
      { name: "Platform License — Metro Cities (Mumbai, Delhi, Chennai)", unit: "₹200 Cr one-time + ₹40 Cr/year", volume: "1 city Y2, 2 cities Y3", y1: 0, y2: 2000, y3: 4000, logic: "Delhi alone has worse congestion than Bengaluru. NDMC + MCD combined traffic authority would pay. Huge political ROI." },
      { name: "Annual Maintenance + Support (AMS)", unit: "15% of license value/year", volume: "Cumulative from Year 2", y1: 0, y2: 540, y3: 1800, logic: "Standard enterprise software AMS contract. Recurring revenue that compounds as more cities license." },
      { name: "International Export (SE Asia, Africa, Middle East)", unit: "₹400 Cr+ per city deal", volume: "1 city deal Y3+", y1: 0, y2: 0, y3: 4000, logic: "Jakarta, Nairobi, Cairo, Dhaka all have comparable congestion. World Bank / ADB typically funds these deals. India as smart city exporter." },
    ]
  },
  {
    id: "ads",
    label: "Ethical Advertising",
    icon: "📺",
    color: "#06B6D4",
    tagline: "VMS signs + app = Bengaluru's highest-attention media",
    desc: "VMS signs have captive, high-attention audiences. The citizen app reaches 2M+ commuters. Contextual, non-intrusive, location-relevant advertising. Strictly regulated — no surveillance-based targeting.",
    streams: [
      { name: "VMS Contextual Advertising (off-peak only)", unit: "₹50K/day per busy sign", volume: "60 signs × 4 non-peak hrs/day", y1: 120, y2: 240, y3: 360, logic: "ONLY when no traffic alerts active. Location-relevant ads (petrol pump 500m, hospital nearby). Govt must approve. Off-peak only." },
      { name: "Citizen App — Contextual Ads (Parking, Services)", unit: "₹15 CPM", volume: "2M MAU × 5 impressions/day", y1: 360, y2: 900, y3: 1800, logic: "No behavioural tracking. Purely location + time contextual (near petrol pump at low fuel time, near restaurant at lunch). Hard limit: 5 ads/day/user." },
      { name: "Sponsored Green Credits (Brand Redemption)", unit: "Revenue share with brand partner", volume: "Swiggy, Zepto, BESCOM", y1: 60, y2: 180, y3: 360, logic: "Brands pay BUTS to be the redemption venue for Green Credits. Swiggy pays ₹0.70 per credit redeemed (vs ₹1 face value) = net cost to BUTS ₹0.30/credit, covered by behaviour change ROI." },
    ]
  },
  {
    id: "fintech",
    label: "Mobility FinTech",
    icon: "💳",
    color: "#84CC16",
    tagline: "The mobility wallet nobody has built for Indian cities yet",
    desc: "A unified payment layer across metro, bus, auto, cab, parking, tolls. BUTS holds float, earns interchange, issues credit based on commute data.",
    streams: [
      { name: "BUTS Mobility Wallet (MDR / Interchange)", unit: "0.3% MDR on transactions", volume: "₹500 Cr/month transaction vol Y3", y1: 60, y2: 240, y3: 1800, logic: "Unified payment for Metro + Bus + Parking + Tolls. 3M users × ₹500 avg monthly spend = ₹1,500 Cr GMV. 0.3% MDR = ₹4.5 Cr/month at scale." },
      { name: "Transit Credit (BNPL for commuters)", unit: "2-3% interest equivalent", volume: "1L users Y2 → 5L users Y3", y1: 0, y2: 120, y3: 600, logic: "Monthly transit pass BNPL. Commuter pays for Jan pass in Feb. 2.5% monthly interest. Low default risk (employment-verified via corporate SSO)." },
      { name: "Float Income (Wallet Balances)", unit: "6-7% on float", volume: "₹50 Cr float Y2 → ₹200 Cr Y3", y1: 0, y2: 325, y3: 1400, logic: "RBI permits interest on prepaid wallet float at repo rate. At ₹200 Cr float, 7% annual = ₹14 Cr/year." },
    ]
  },
];

const COST_SUMMARY = { y1: 380, y2: 320, y3: 270 }; // Operating cost in Crores per year (not capex)

function cr(val) {
  if (val < 0) return `-₹${Math.abs(val / 100).toFixed(1)} Cr`;
  if (val >= 10000) return `₹${(val / 10000).toFixed(1)}K Cr`;
  return `₹${(val / 100).toFixed(1)} Cr`;
}

function crNum(val) {
  return (val / 100).toFixed(0);
}

const PHASE_KEYS = ["y1", "y2", "y3"];
const PHASE_LABELS = { y1: "Year 1", y2: "Year 2", y3: "Year 3" };

function BUTSRevenueView() {
  const [activeStream, setActiveStream] = useState(null);
  const [expandedItems, setExpandedItems] = useState({});
  const [phase, setPhase] = useState("all");
  const [animTick, setAnimTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setAnimTick(p => (p + 1) % 100), 60);
    return () => clearInterval(t);
  }, []);

  const getPhaseVal = (item, ph) => {
    if (ph === "all") return item.y1 + item.y2 + item.y3;
    return item[ph];
  };

  const streamTotal = (stream, ph) =>
    stream.streams.reduce((s, i) => s + getPhaseVal(i, ph), 0);

  const grandTotal = (ph) =>
    STREAMS.reduce((s, st) => s + streamTotal(st, ph), 0);

  const y1Total = grandTotal("y1");
  const y2Total = grandTotal("y2");
  const y3Total = grandTotal("y3");
  const allTotal = y1Total + y2Total + y3Total;

  const opexTotal = COST_SUMMARY.y1 + COST_SUMMARY.y2 + COST_SUMMARY.y3;

  const filtered = activeStream ? STREAMS.filter(s => s.id === activeStream) : STREAMS;

  return (
    <>
      <style>{`
        ${FONT_REVENUE}
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { background: #050508; min-height: 100%; }

        .root {
          font-family: 'Space Grotesk', sans-serif;
          background: #050508;
          min-height: 100vh;
          color: #dde3f0;
        }
        .mono { font-family: 'IBM Plex Mono', monospace; }
        .outfit { font-family: 'Outfit', sans-serif; }

        /* ── HERO ─────────────────────────────────── */
        .hero {
          padding: 44px 52px 36px;
          border-bottom: 1px solid #12122a;
          position: relative;
          background: linear-gradient(160deg, #080816 0%, #05050e 60%);
          overflow: hidden;
        }
        .hero-bg {
          position: absolute; inset: 0; pointer-events: none;
          background: 
            radial-gradient(ellipse 600px 300px at 80% 50%, rgba(16,185,129,0.06) 0%, transparent 70%),
            radial-gradient(ellipse 400px 400px at 10% 80%, rgba(59,130,246,0.05) 0%, transparent 60%);
        }
        .hero-eyebrow {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px; letter-spacing: 3px; color: #10B981;
          text-transform: uppercase; margin-bottom: 14px;
        }
        .hero-h1 {
          font-family: 'Outfit', sans-serif;
          font-size: 46px; font-weight: 900; line-height: 1.05;
          color: #fff; margin-bottom: 10px;
        }
        .hero-h1 span { color: #10B981; }
        .hero-sub { color: #4B5563; font-size: 15px; max-width: 600px; line-height: 1.6; }

        /* ── KPI BAR ──────────────────────────────── */
        .kpi-bar {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          border-bottom: 1px solid #0f0f22;
          background: #030307;
        }
        .kpi-cell {
          padding: 18px 24px;
          border-right: 1px solid #0f0f22;
          transition: background 0.2s;
        }
        .kpi-cell:last-child { border-right: none; }
        .kpi-cell:hover { background: #08081a; }
        .kpi-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px; color: #374151; letter-spacing: 2px;
          text-transform: uppercase; margin-bottom: 6px;
        }
        .kpi-val {
          font-family: 'Outfit', sans-serif;
          font-size: 22px; font-weight: 800; color: #10B981;
        }
        .kpi-sub { font-size: 11px; color: #374151; margin-top: 3px; }
        .kpi-neg { color: #EF4444; }
        .kpi-neutral { color: #F59E0B; }

        /* ── CONTROLS ─────────────────────────────── */
        .controls {
          padding: 16px 52px;
          display: flex; gap: 8px; align-items: center;
          border-bottom: 1px solid #0f0f22;
          flex-wrap: wrap;
          background: #030307;
        }
        .c-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px; color: #374151;
          letter-spacing: 2px; text-transform: uppercase; margin-right: 4px;
        }
        .chip {
          padding: 5px 14px; border-radius: 3px;
          font-size: 12px; font-weight: 600;
          cursor: pointer; border: 1px solid transparent;
          transition: all 0.15s; font-family: 'Space Grotesk', sans-serif;
        }
        .chip-on { background: #10B981; color: #000; border-color: #10B981; }
        .chip-off { background: transparent; color: #4B5563; border: 1px solid #1a1a35; }
        .chip-off:hover { border-color: #10B981; color: #10B981; }
        .sep { width: 1px; height: 20px; background: #1a1a35; margin: 0 4px; }

        /* ── MAIN BODY ────────────────────────────── */
        .body { padding: 32px 52px 60px; }

        /* ── STREAM BLOCK ─────────────────────────── */
        .stream-block {
          margin-bottom: 20px;
          border: 1px solid #0f0f22;
          border-radius: 10px;
          overflow: hidden;
          transition: border-color 0.2s;
        }
        .stream-block:hover { border-color: #1e1e45; }
        .stream-header {
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 18px 28px;
          cursor: pointer;
          transition: background 0.15s;
          background: #07070f;
        }
        .stream-header:hover { background: #0a0a18; }
        .stream-left { display: flex; align-items: center; gap: 14px; }
        .stream-icon {
          width: 42px; height: 42px;
          border-radius: 8px; background: #0f0f22;
          display: flex; align-items: center; justify-content: center;
          font-size: 20px;
        }
        .stream-name {
          font-family: 'Outfit', sans-serif;
          font-size: 18px; font-weight: 700; color: #e2e8f0;
        }
        .stream-tagline { font-size: 12px; color: #374151; margin-top: 3px; }

        .stream-right { text-align: right; }
        .stream-total {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 24px; font-weight: 600;
        }
        .stream-pct { font-size: 11px; color: #374151; margin-top: 2px; font-family: 'IBM Plex Mono', monospace; }

        .bar-track { height: 3px; background: #0f0f22; margin: 0 28px 0; }
        .bar-fill { height: 3px; transition: width 0.5s ease; }

        /* ── LINE ITEMS ───────────────────────────── */
        .items-section { padding: 8px 0 0; }
        .col-header-row {
          display: grid;
          grid-template-columns: 1fr auto;
          padding: 8px 28px;
          border-top: 1px solid #0a0a18;
          background: #04040c;
        }
        .col-h {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px; color: #1f2937;
          text-transform: uppercase; letter-spacing: 2px;
        }
        .col-h-right { text-align: right; }

        .item-row {
          display: grid;
          grid-template-columns: 1fr auto;
          padding: 12px 28px;
          border-top: 1px solid #08081a;
          cursor: pointer;
          transition: background 0.1s;
          align-items: start;
        }
        .item-row:hover { background: #07071a; }
        .item-name { font-size: 14px; font-weight: 500; color: #cbd5e1; }
        .item-unit { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: #1f2937; margin-top: 3px; }
        .item-vol { font-size: 11px; color: #374151; margin-top: 2px; }
        .item-val {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 15px; font-weight: 600;
          text-align: right; white-space: nowrap;
        }
        .item-logic {
          grid-column: 1 / -1;
          padding: 8px 0 6px 16px;
          font-size: 12px; color: #374151;
          border-left: 2px solid #1a1a35;
          margin: 6px 0 4px 0;
          font-style: italic; line-height: 1.5;
        }
        .year-breakdown {
          display: flex; gap: 24px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
        }
        .yr-item { text-align: right; }
        .yr-label { color: #1f2937; }
        .yr-val { color: #64748b; }

        /* ── GRAND TOTAL ──────────────────────────── */
        .grand {
          margin-top: 32px;
          padding: 28px 36px;
          background: #07070f;
          border: 1px solid #10B981;
          border-radius: 10px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .grand-lhs {}
        .grand-label {
          font-family: 'Outfit', sans-serif;
          font-size: 22px; font-weight: 800; color: #fff;
        }
        .grand-sub { font-size: 13px; color: #374151; margin-top: 4px; }
        .grand-val {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 48px; font-weight: 600; color: #10B981;
        }

        /* ── PROFIT TABLE ─────────────────────────── */
        .pnl-section {
          margin-top: 28px;
          display: grid; grid-template-columns: 3fr 2fr; gap: 16px;
        }
        .pnl-card {
          background: #06060f;
          border: 1px solid #0f0f22;
          border-radius: 10px;
          overflow: hidden;
        }
        .pnl-title {
          padding: 14px 24px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px; color: #374151;
          text-transform: uppercase; letter-spacing: 2px;
          border-bottom: 1px solid #0f0f22;
          background: #04040c;
        }
        .pnl-row {
          display: flex; justify-content: space-between; align-items: center;
          padding: 10px 24px;
          border-bottom: 1px solid #08081a;
          font-size: 13px;
        }
        .pnl-row:last-child { border-bottom: none; }
        .pnl-key { color: #4B5563; }
        .pnl-green { font-family: 'IBM Plex Mono', monospace; font-weight: 600; color: #10B981; }
        .pnl-red { font-family: 'IBM Plex Mono', monospace; font-weight: 600; color: #EF4444; }
        .pnl-yellow { font-family: 'IBM Plex Mono', monospace; font-weight: 600; color: #F59E0B; }
        .pnl-white { font-family: 'IBM Plex Mono', monospace; font-weight: 700; color: #fff; font-size: 15px; }
        .pnl-divider { height: 1px; background: #1a1a35; margin: 4px 0; }

        .pie-card {
          display: flex; flex-direction: column;
        }
        .pie-items { padding: 8px 0; }
        .pie-item {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 24px;
          border-bottom: 1px solid #08081a;
          font-size: 13px;
        }
        .pie-item:last-child { border-bottom: none; }
        .pie-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .pie-name { color: #4B5563; flex: 1; }
        .pie-val { font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: #94a3b8; }
        .pie-pct { font-family: 'IBM Plex Mono', monospace; font-size: 12px; min-width: 40px; text-align: right; }

        /* ── INSIGHT BAR ──────────────────────────── */
        .insight-bar {
          margin-top: 20px;
          padding: 16px 28px;
          background: #04040c;
          border: 1px solid #0f0f22;
          border-radius: 8px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px; color: #1f2937; line-height: 1.8;
        }
        .insight-bar span { color: #374151; }


        @media (max-width: 1024px) {
          .kpi-bar { grid-template-columns: repeat(3, 1fr) !important; }
          .hero { padding: 28px 24px !important; }
          .hero-h1 { font-size: 30px !important; }
          .controls { padding: 12px 16px !important; }
          .body { padding: 16px 16px 80px !important; }
          .pnl-section { grid-template-columns: 1fr !important; }
          .grand-val { font-size: 32px !important; }
          .grand { flex-direction: column !important; gap: 12px !important; }
        }
        @media (max-width: 640px) {
          .kpi-bar { grid-template-columns: repeat(2, 1fr) !important; }
          .kpi-cell { padding: 12px 14px !important; }
          .kpi-val { font-size: 16px !important; }
          .hero-h1 { font-size: 22px !important; }
          .stream-header { padding: 12px 16px !important; }
          .stream-name { font-size: 14px !important; }
          .stream-total { font-size: 16px !important; }
          .item-cell, .item-row { padding: 10px 14px !important; }
          .chip { padding: 4px 8px !important; font-size: 11px !important; }
          .body { padding: 12px 12px 80px !important; }
          .grand-val { font-size: 24px !important; }
          .stream-tagline { display: none !important; }
          .col-header-row { padding: 6px 14px !important; }
          .year-breakdown { gap: 10px !important; flex-wrap: wrap !important; }
        }

      `}</style>

      <div className="root">

        {/* ── HERO ─────────────────────────────── */}
        <div className="hero">
          <div className="hero-bg" />
          <div className="hero-eyebrow">// BUTS Revenue Architecture v1.0 — 8 Income Streams</div>
          <h1 className="hero-h1">How BUTS <span>Pays For Itself</span><br />and Then Some</h1>
          <p className="hero-sub">
            Every rupee spent on BUTS infrastructure generates multiple revenue streams.
            This is not a cost centre — it's a platform. Here's the full 3-year money model.
          </p>
        </div>

        {/* ── KPI BAR ──────────────────────────── */}
        <div className="kpi-bar">
          {[
            { label: "3-Yr Gross Revenue", val: cr(allTotal), sub: "All 8 streams", cls: "" },
            { label: "Year 1 Revenue", val: cr(y1Total), sub: "Enforcement-led", cls: "" },
            { label: "Year 2 Revenue", val: cr(y2Total), sub: "API + SaaS scaling", cls: "" },
            { label: "Year 3 Revenue", val: cr(y3Total), sub: "Licensing explosive", cls: "" },
            { label: "3-Yr Operating Cost", val: cr(opexTotal * 100), sub: "Excl. capex", cls: "kpi-neg" },
            { label: "Net 3-Yr Profit", val: cr(allTotal - opexTotal * 100), sub: "After opex (pre-capex recovery)", cls: "" },
          ].map((k, i) => (
            <div className="kpi-cell" key={i}>
              <div className="kpi-label">{k.label}</div>
              <div className={`kpi-val ${k.cls}`}>{k.val}</div>
              <div className="kpi-sub">{k.sub}</div>
            </div>
          ))}
        </div>

        {/* ── CONTROLS ─────────────────────────── */}
        <div className="controls">
          <span className="c-label">Year</span>
          {[["all","All 3 Yrs"],["y1","Year 1"],["y2","Year 2"],["y3","Year 3"]].map(([id,lbl]) => (
            <button key={id} className={`chip ${phase === id ? "chip-on":"chip-off"}`} onClick={() => setPhase(id)}>{lbl}</button>
          ))}
          <div className="sep" />
          <span className="c-label">Stream</span>
          <button className={`chip ${!activeStream ? "chip-on":"chip-off"}`} onClick={() => setActiveStream(null)}>All</button>
          {STREAMS.map(s => (
            <button key={s.id}
              className={`chip ${activeStream===s.id?"chip-on":"chip-off"}`}
              style={activeStream===s.id ? {background:s.color,borderColor:s.color,color:"#000"} : {}}
              onClick={() => setActiveStream(activeStream===s.id ? null : s.id)}>
              {s.icon} {s.label}
            </button>
          ))}
        </div>

        {/* ── BODY ─────────────────────────────── */}
        <div className="body">

          {filtered.map(stream => {
            const total = streamTotal(stream, phase);
            const gTotal = grandTotal(phase);
            const pct = gTotal > 0 ? ((total / gTotal) * 100).toFixed(1) : "0";
            const isExpanded = activeStream === stream.id || true;

            return (
              <div className="stream-block" key={stream.id}>
                <div className="stream-header" onClick={() => setActiveStream(activeStream===stream.id?null:stream.id)}>
                  <div className="stream-left">
                    <div className="stream-icon">{stream.icon}</div>
                    <div>
                      <div className="stream-name">{stream.label}</div>
                      <div className="stream-tagline">"{stream.tagline}"</div>
                    </div>
                  </div>
                  <div className="stream-right">
                    <div className="stream-total mono" style={{ color: stream.color }}>{cr(total)}</div>
                    <div className="stream-pct">{pct}% of {PHASE_LABELS[phase] || "3-yr"} revenue</div>
                  </div>
                </div>

                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${pct}%`, background: stream.color }} />
                </div>

                {isExpanded && (
                  <div className="items-section">
                    <div className="col-header-row">
                      <span className="col-h">Line Item · Unit Economics · Volume</span>
                      <span className="col-h col-h-right">Revenue</span>
                    </div>

                    {stream.streams.map((item, idx) => {
                      const key = `${stream.id}-${idx}`;
                      const val = getPhaseVal(item, phase);
                      const showing = expandedItems[key];

                      return (
                        <div key={key}>
                          <div className="item-row" onClick={() => setExpandedItems(p => ({ ...p, [key]: !p[key] }))}>
                            <div>
                              <div className="item-name">{item.name}</div>
                              <div className="item-unit mono">{item.unit}</div>
                              <div className="item-vol">{item.volume}</div>
                            </div>
                            <div>
                              <div className="item-val" style={{ color: val < 0 ? "#EF4444" : stream.color }}>
                                {cr(val)}
                              </div>
                              {phase === "all" && (
                                <div className="year-breakdown">
                                  {["y1","y2","y3"].map(y => (
                                    <div className="yr-item" key={y}>
                                      <div className="yr-label">{PHASE_LABELS[y].replace("Year","Y")}</div>
                                      <div className="yr-val">{cr(item[y])}</div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                          {showing && (
                            <div className="item-row" style={{ cursor: "default", background: "#04040c" }}>
                              <div className="item-logic">💡 {item.logic}</div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {/* ── GRAND TOTAL ────────────────────── */}
          <div className="grand">
            <div className="grand-lhs">
              <div className="grand-label">
                {phase === "all" ? "Total 3-Year Gross Revenue" : `${PHASE_LABELS[phase]} Gross Revenue`}
              </div>
              <div className="grand-sub">
                {phase === "all"
                  ? "8 revenue streams · Click any line item for unit economics logic"
                  : `Filtered to ${PHASE_LABELS[phase]} only · ${filtered.length} streams shown`}
              </div>
            </div>
            <div className="grand-val">{cr(grandTotal(phase))}</div>
          </div>

          {/* ── P&L TABLE ──────────────────────── */}
          <div className="pnl-section">
            <div className="pnl-card">
              <div className="pnl-title">// 3-Year P&L Summary (Revenue vs Costs)</div>

              {[
                { label: "Gross Revenue — All Streams", val: cr(allTotal), cls: "pnl-green" },
                null,
                { label: "Operating Cost (Opex, 3yr)", val: `-₹${opexTotal} Cr`, cls: "pnl-red" },
                { label: "Capital Recovery (Capex, 3yr)", val: "-₹1,150 Cr", cls: "pnl-red" },
                null,
                { label: "Net 3-Year Profit", val: cr(allTotal - opexTotal * 100 - 115000), cls: "pnl-white" },
                null,
                { label: "Year 1 Net (investment year)", val: `${cr(y1Total - COST_SUMMARY.y1*100 - 38000)}`, cls: "pnl-yellow" },
                { label: "Year 2 Net (break-even year)", val: `${cr(y2Total - COST_SUMMARY.y2*100 - 45000)}`, cls: y2Total - COST_SUMMARY.y2*100 - 45000 >= 0 ? "pnl-green" : "pnl-yellow" },
                { label: "Year 3 Net (profit year)", val: `${cr(y3Total - COST_SUMMARY.y3*100 - 32000)}`, cls: "pnl-green" },
                null,
                { label: "ROI Payback Period", val: "~26 months", cls: "pnl-green" },
                { label: "20-year NPV @ 10% discount", val: "₹18,000+ Cr", cls: "pnl-green" },
              ].map((row, i) => row === null
                ? <div key={i} className="pnl-divider" />
                : (
                  <div className="pnl-row" key={i}>
                    <span className="pnl-key">{row.label}</span>
                    <span className={row.cls}>{row.val}</span>
                  </div>
                )
              )}
            </div>

            <div className="pnl-card pie-card">
              <div className="pnl-title">// Revenue Mix — 3 Year Breakdown</div>
              <div className="pie-items">
                {STREAMS.map(stream => {
                  const t = streamTotal(stream, "all");
                  const pct = ((t / allTotal) * 100).toFixed(1);
                  return (
                    <div className="pie-item" key={stream.id}>
                      <div className="pie-dot" style={{ background: stream.color }} />
                      <span className="pie-name">{stream.label}</span>
                      <span className="pie-val">{cr(t)}</span>
                      <span className="pie-pct" style={{ color: stream.color }}>{pct}%</span>
                    </div>
                  );
                })}
                <div className="pie-item" style={{ borderTop: "1px solid #1a1a35", marginTop: 4 }}>
                  <div className="pie-dot" style={{ background: "#10B981" }} />
                  <span className="pie-name" style={{ color: "#fff", fontWeight: 600 }}>TOTAL</span>
                  <span className="pie-val" style={{ color: "#10B981" }}>{cr(allTotal)}</span>
                  <span className="pie-pct" style={{ color: "#10B981" }}>100%</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── FOOTNOTES ──────────────────────── */}
          <div className="insight-bar">
            <span style={{color:"#10B981"}}>// KEY ASSUMPTIONS: </span>
            Revenue projections use conservative capture rates (5–25% of detected violations Y1→Y3). 
            API enterprise pricing benchmarked against HERE Maps, TomTom, and HERE Traffic enterprise contracts. 
            Congestion pricing modelled on Singapore ERP Phase 2 unit economics. 
            City licensing deals modelled as MSIL-type per-city contracts with 18-month sales cycle. 
            All figures pre-GST and pre-corporate tax. Government entity may be structured as SPV under BBMP — 
            tax treatment to be determined with CA / legal. <span>Click any line item to see the unit economics logic behind each number.</span>
          </div>

        </div>
      </div>
    </>
  );
}

// ═══════════════════════════════════════════════════════════════
//  ROOT APP — Navigation between the three modules
// ═══════════════════════════════════════════════════════════════

const NAV_TABS = [
  { id: "architecture", label: "🏗️ Architecture", sub: "Technical Deep Dive" },
  { id: "budget",       label: "💰 Budget",       sub: "₹1,150 Cr Investment" },
  { id: "revenue",      label: "📈 Revenue",      sub: "8 Income Streams" },
];

export default function BUTSApp() {
  const [tab, setTab] = useState("architecture");
  const { isMobile, isTablet } = useViewport();

  const TAB_ICONS = { architecture: "🏗️", budget: "💰", revenue: "📈" };

  return (
    <div style={{ fontFamily: "sans-serif", display: "flex", flexDirection: "column", height: "100vh", background: "#050508", overflow: "hidden" }}>

      {/* ── TOP HEADER (all sizes) ── */}
      <div style={{
        display: "flex", alignItems: "center",
        background: "#06060f", borderBottom: "1px solid #12122a",
        flexShrink: 0, minHeight: isMobile ? 48 : 56,
      }}>
        {/* Brand */}
        <div style={{ padding: isMobile ? "10px 14px" : "12px 24px", borderRight: "1px solid #12122a", flexShrink: 0 }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: isMobile ? 15 : 18, color: "#fff", letterSpacing: -0.5 }}>BUTS</div>
          {!isMobile && <div style={{ fontSize: 9, color: "#374151", fontFamily: "monospace", letterSpacing: 2, textTransform: "uppercase" }}>Bengaluru</div>}
        </div>

        {/* Desktop/Tablet tabs inline */}
        {!isMobile && NAV_TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            padding: isTablet ? "10px 18px" : "12px 28px",
            background: tab === t.id ? "#0d0d22" : "transparent",
            border: "none",
            borderBottom: tab === t.id ? "2px solid #10B981" : "2px solid transparent",
            borderRight: "1px solid #12122a",
            cursor: "pointer", textAlign: "left", transition: "all 0.15s", flexShrink: 0,
          }}>
            <div style={{ fontSize: isTablet ? 12 : 14, fontWeight: 700, color: tab === t.id ? "#fff" : "#4B5563" }}>{t.label}</div>
            {!isTablet && <div style={{ fontSize: 10, color: tab === t.id ? "#10B981" : "#374151", marginTop: 2, fontFamily: "monospace" }}>{t.sub}</div>}
          </button>
        ))}

        {/* Status badge (desktop only) */}
        {!isMobile && !isTablet && (
          <div style={{ marginLeft: "auto", padding: "8px 20px", flexShrink: 0 }}>
            <span style={{ background: "#10B98120", color: "#10B981", border: "1px solid #10B98140", borderRadius: 4, padding: "4px 10px", fontSize: 11, fontFamily: "monospace", letterSpacing: 1 }}>
              ● SENIOR DEV MODE
            </span>
          </div>
        )}

        {/* Mobile: current tab indicator */}
        {isMobile && (
          <div style={{ flex: 1, padding: "0 12px" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{NAV_TABS.find(t2 => t2.id === tab)?.label}</div>
            <div style={{ fontSize: 10, color: "#374151", fontFamily: "monospace" }}>{NAV_TABS.find(t2 => t2.id === tab)?.sub}</div>
          </div>
        )}
      </div>

      {/* PAGE CONTENT */}
      <div style={{ flex: 1, overflow: "hidden", paddingBottom: isMobile ? 56 : 0 }}>
        {tab === "architecture" && <BUTSDeepDive />}
        {tab === "budget"       && <BUTSBudgetView />}
        {tab === "revenue"      && <BUTSRevenueView />}
      </div>

      {/* ── MOBILE BOTTOM TAB BAR ── */}
      {isMobile && (
        <div style={{
          position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 200,
          display: "flex", background: "#06060f",
          borderTop: "1px solid #12122a",
          height: 56,
        }}>
          {NAV_TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
              justifyContent: "center", gap: 3,
              background: tab === t.id ? "#0d0d22" : "transparent",
              border: "none",
              borderTop: tab === t.id ? "2px solid #10B981" : "2px solid transparent",
              cursor: "pointer", transition: "all 0.15s",
            }}>
              <span style={{ fontSize: 18 }}>{TAB_ICONS[t.id]}</span>
              <span style={{ fontSize: 9, fontWeight: 700, color: tab === t.id ? "#10B981" : "#374151", letterSpacing: 0.5, textTransform: "uppercase", fontFamily: "monospace" }}>
                {t.id === "architecture" ? "Arch" : t.id.charAt(0).toUpperCase() + t.id.slice(1)}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}