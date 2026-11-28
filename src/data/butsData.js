export const HERO_METRICS = [
  { label: "Current Congestion", value: "74.4%", sub: "2nd worst globally · 36m / 10km", color: "#ef4444" },
  { label: "Target Cut (3 Yrs)", value: "-40%", sub: "18 min / 10km green wave", color: "#10b981" },
  { label: "Commuter Time Saved", value: "168 hrs", sub: "Per person / year · ₹8,000 Cr+ ROI", color: "#06b6d4" },
];

export const JOINT_DISCIPLINES = [
  {
    id: "swe",
    badge: "SENIOR SYSTEMS ARCHITECT",
    color: "#06b6d4",
    title: "Distributed, Fault-Tolerant Compute",
    summary:
      "City-scale traffic cannot run on a fragile cloud monolith. Every intersection is an edge node with local sub-200ms inference, synced over Kafka RF=3 and Apache Flink.",
    pillars: [
      {
        label: "Edge-First Inference",
        detail: "YOLOv8 + ByteTrack on MEC nodes at 120 complex junctions; works even if fiber backhaul drops.",
      },
      {
        label: "Graph Neural Net + RL",
        detail: "Spatio-temporal GNN models downstream spillover; Multi-Agent RL tunes signal phase splits every 15s.",
      },
      {
        label: "Zero-Bribery Automation",
        detail: "ANPR violations hit VAHAN & DigiLocker via signed HSM pipelines—zero manual discretion.",
      },
    ],
  },
  {
    id: "btp",
    badge: "BENGALURU TRAFFIC OPS (BTP / BBMP)",
    color: "#f59e0b",
    title: "Ground-Truth Road & Signal Reality",
    summary:
      "Algorithms fail when they ignore Indian road physics: 65% two-wheelers, monsoon waterlogging, unscheduled BBMP road-cuts, and emergency/VIP convoys.",
    pillars: [
      {
        label: "Two-Wheeler & Pedestrian Physics",
        detail: "3D LiDAR pods + hard min-green pedestrian constraints prevent RL from starving crosswalks.",
      },
      {
        label: "BMTC Bus & Ambulance Priority",
        detail: "DSRC 5.9GHz transponders trigger <20ms green corridors for 108 ambulances and delayed BMTC buses.",
      },
      {
        label: "BBMP Permit & Rain Guardrails",
        detail: "Road-work webhooks and IMD rainfall feeds auto-reroute corridors before Silk Board gridlocks.",
      },
    ],
  },
];

export const CORRIDORS = [
  {
    id: "silk-board",
    name: "Central Silk Board",
    code: "BLR-JNC-001",
    severity: "CRITICAL",
    severityColor: "#ef4444",
    currentDelay: "28–42 min peak queue",
    projectedCut: "-44% wait time",
    trafficReality:
      "Convergence of Hosur Rd, ORR, and BTM Layout with heavy BMTC bus bays, flyover merge bottlenecks, and unregulated auto-rickshaw curb stops.",
    sensors: ["12× 4MP PTZ CCTV", "4× 3D LiDAR Pods", "24× Inductive Loops", "DSRC Bus Priority"],
    aiPolicy:
      "Upstream gating on HSR & BTM arms prevents intersection box-lock; dedicated BMTC phase extension (+12s) when bus occupancy > 70%.",
    kpis: [
      { label: "Queue Length", before: "1.8 km", after: "0.9 km" },
      { label: "Bus Throughput", before: "38/hr", after: "62/hr" },
      { label: "Signal Cycle", before: "Fixed 180s", after: "Dynamic 65–130s" },
    ],
  },
  {
    id: "orr-bellandur",
    name: "ORR (Bellandur – Marathahalli)",
    code: "BLR-COR-014",
    severity: "HIGH",
    severityColor: "#f59e0b",
    currentDelay: "35 min for 6.5 km",
    projectedCut: "-38% travel time",
    trafficReality:
      "IT park tidal surges (Ecospace, RMZ, Cessna) dump 45,000+ vehicles onto service roads at 9:30 AM and 6:30 PM; single breakdown stalls 12 km.",
    sensors: ["84× RFID Gantries", "YOLOv8 Incident Cam", "Piezo Weight Strips", "IT Park Gate API"],
    aiPolicy:
      "Reversible tidal green-wave + automated bus-lane ANPR enforcement (₹2,000 fine) + staggered corporate shuttle dispatch via Employer SaaS.",
    kpis: [
      { label: "Avg Speed", before: "11 km/h", after: "21 km/h" },
      { label: "Incident Clear", before: "48 min", after: "11 min" },
      { label: "Bus Lane Compliance", before: "31%", after: "92%" },
    ],
  },
  {
    id: "hebbal",
    name: "Hebbal Flyover & Ring Rd",
    code: "BLR-JNC-089",
    severity: "HIGH",
    severityColor: "#f59e0b",
    currentDelay: "22–32 min merge bottleneck",
    projectedCut: "-35% merge delay",
    trafficReality:
      "Airport expressway traffic collides with ORR loop ramps and Manyata Tech Park exits; overloaded night freight trucks degrade asphalt.",
    sensors: ["Piezo Axle Strips", "Airport Shuttle GPS", "4MP ANPR Array", "VMS Dynamic Boards"],
    aiPolicy:
      "Ramp metering on ORR loops + real-time VMS diversion to Nagawara/Thanisandra + automated overweight truck flagging.",
    kpis: [
      { label: "Ramp Merge Speed", before: "14 km/h", after: "26 km/h" },
      { label: "Overload Capture", before: "4%", after: "95%" },
      { label: "VMS Response", before: "Manual", after: "< 3 sec" },
    ],
  },
  {
    id: "kr-circle",
    name: "KR Circle & CBD Zone",
    code: "BLR-CBD-004",
    severity: "PILOT DAY-90",
    severityColor: "#10b981",
    currentDelay: "28% traffic = parking search",
    projectedCut: "-42% circling traffic",
    trafficReality:
      "High pedestrian density around Vidhana Soudha, Majestic & MG Road, mixed with 28% of vehicles circling for scarce street parking.",
    sensors: ["Smart Parking Bays", "LiDAR Crosswalks", "ANPR CBD Cordon", "Metro Gate Feed"],
    aiPolicy:
      "Phase 0 Day-90 flagship: RL adaptive signals + Smart Parking Oracle pre-booking + dynamic CBD peak pricing (ring-fenced for transit).",
    kpis: [
      { label: "Parking Search", before: "19 min", after: "3 min" },
      { label: "Pedestrian Safety", before: "Fixed 15s", after: "LiDAR Adaptive" },
      { label: "Day-90 Target", before: "Baseline", after: "Live Pilot" },
    ],
  },
  {
    id: "whitefield",
    name: "Whitefield / Tin Factory",
    code: "BLR-COR-027",
    severity: "HIGH",
    severityColor: "#f59e0b",
    currentDelay: "30+ min bottleneck",
    projectedCut: "-36% corridor delay",
    trafficReality:
      "Purple Line Metro station spillover meets narrow arterial chokepoints, uncoordinated BMTC feeder stops, and monsoon waterlogging.",
    sensors: ["BMRCL Crowd Feed", "IMD Rain & Flood IoT", "Bluetooth MAC Probes", "Edge CV Nodes"],
    aiPolicy:
      "Metro train-arrival synced signal clearance + rain-adjusted braking/phase buffers + Green Credits incentivizing off-peak travel.",
    kpis: [
      { label: "Metro First-Mile", before: "Unlinked", after: "Synced 30s" },
      { label: "Rain Gridlock", before: "+65% delay", after: "+18% delay" },
      { label: "Green Credit Shift", before: "0%", after: "12% off-peak" },
    ],
  },
];

export const ARCHITECTURE_LAYERS = [
  {
    id: "L1",
    name: "L1 · Data Ingestion",
    role: "The City Nervous System",
    latency: "< 50ms – 200ms",
    stack: ["5,200 Smart CCTVs", "8,400 Inductive Loops", "120 LiDAR Pods", "Apache Kafka RF=3", "MQTT / gRPC TLS 1.3"],
    sweSpec:
      "High-throughput edge-to-core ingestion normalizing RTSP video, RS-485 loop pulses, 84 RFID gantries, plus external partner streams (BMTC MQTT, BMRCL Metro, IMD weather, BBMP road-work webhooks).",
    deptRule:
      "Zero PII stored at ingestion: ride-hailing GPS & Bluetooth MACs are SHA-256 salted at the edge before leaving the junction.",
  },
  {
    id: "L2",
    name: "L2 · AI Brain & Signal RL",
    role: "Adaptive Control Core",
    latency: "15s control loop",
    stack: ["YOLOv8 + ByteTrack", "PyTorch Geometric GNN", "Multi-Agent RL", "OR-Tools Routing", "Feast Feature Store"],
    sweSpec:
      "Spatio-temporal Graph Neural Network models 2,800 interconnected junctions. Multi-Agent RL optimizes green splits while preventing downstream spillover.",
    deptRule:
      "Hard safety guardrails in firmware: RL can never violate minimum pedestrian crossing times or trigger conflicting green phases.",
  },
  {
    id: "L3",
    name: "L3 · Prediction & Digital Twin",
    role: "15–60 Min Horizon Simulator",
    latency: "5-min forecast refresh",
    stack: ["SUMO Digital Twin", "LSTM Demand Forecaster", "InfluxDB", "Apache Flink", "What-If Permit Engine"],
    sweSpec:
      "Continuous 15/30/60-minute congestion forecasting. Before BBMP approves a metro barricade or road cut, the Digital Twin simulates corridor impact in <10 minutes.",
    deptRule:
      "BTP officers get proactive incident & crowd-surge alerts before queues back up across adjacent flyovers.",
  },
  {
    id: "L4",
    name: "L4 · Citizen & Green Credits",
    role: "Demand Shaping Layer",
    latency: "Real-time mobile sync",
    stack: ["React Native App", "Parking Oracle", "GNN Carpool Matcher", "Green Credits Wallet", "VMS Sign API"],
    sweSpec:
      "Unifies Metro, BMTC, smart parking pre-booking, and verified carpool matching. Off-peak or transit riders earn Green Credits redeemable with BESCOM & brand partners.",
    deptRule:
      "28% of CBD traffic is parking search—live bay availability cuts circling without needing a single new flyover.",
  },
  {
    id: "L5",
    name: "L5 · Edge & Cloud Infra",
    role: "Hybrid MEC + Sovereign Cloud",
    latency: "99.99% Signal Uptime",
    stack: ["120 MEC Edge Racks", "Kubernetes (EKS/On-Prem)", "S3 Data Lake", "Redis Cluster", "PostgreSQL"],
    sweSpec:
      "Compute lives at the intersection where milliseconds matter; training & historical analytics run in sovereign cloud clusters with automated failover.",
    deptRule:
      "If cloud connectivity drops completely, every edge controller falls back seamlessly to local adaptive or BTP-approved time-of-day plans.",
  },
  {
    id: "L6",
    name: "L6 · Multi-Agency Governance",
    role: "Unified Command Authority",
    latency: "Single Pane of Glass",
    stack: ["BTP Console", "BBMP Signal & Pothole Ops", "BMTC Fleet View", "BMRCL Sync", "Open Data Portal"],
    sweSpec:
      "Federated RBAC dashboards give each agency its own KPI cockpit while sharing one source of truth—eliminating the BBMP-BTP-BMTC coordination gap.",
    deptRule:
      "Every automated challan, signal override, and road-work permit has an immutable audit trail.",
  },
  {
    id: "L7",
    name: "L7 · Security & Privacy",
    role: "Zero-Trust Urban Defense",
    latency: "mTLS + HSM Signed",
    stack: ["Zero-Trust Mesh", "HSM Key Signing", "DPDP Act Compliance", "VAHAN / DigiLocker", "CERT-In Audited"],
    sweSpec:
      "End-to-end mTLS between junction boxes and control plane. Signal commands require hardware-signed tokens to prevent spoofing.",
    deptRule:
      "Strict DPDP compliance: ANPR plates are retained only for verified violations; non-offending vehicles are purged in <60 seconds.",
  },
  {
    id: "L8",
    name: "L8 · Deployment & SRE",
    role: "CI/CD for City Hardware",
    latency: "Canary Rollouts",
    stack: ["GitOps / ArgoCD", "Prometheus + Grafana", "OTA Edge Updates", "Shadow Mode RL", "Automated Rollback"],
    sweSpec:
      "New RL models run in Shadow Mode against live traffic before taking actuation control, with instant automated rollback if queue delay spikes.",
    deptRule:
      "24/7 joint SRE + Traffic Control Room war-room during monsoon and festival peaks.",
  },
  {
    id: "L9",
    name: "L9 · Edge Cases & Fail-Safes",
    role: "Built for Real Bengaluru",
    latency: "< 20ms Pre-emption",
    stack: ["DSRC 5.9GHz Ambulances", "Rain/Flood Mode", "Power Outage UPS", "Manual Officer Override", "Festival Presets"],
    sweSpec:
      "Dedicated playbooks for power grid brownouts (LiFePO4 junction backups), flooded underpasses, and simultaneous emergency dispatches.",
    deptRule:
      "Field traffic police always retain a physical/tablet 1-tap override for VIP movements or on-ground accidents.",
  },
];

export const BUDGET_SUMMARY = [
  { category: "Hardware & Sensors (CCTVs, Loops, LiDAR, RFID)", y1: 81.8, y2: 42.8, y3: 27.3, total: 151.9, color: "#ef4444" },
  { category: "Edge Compute (MEC) & Cloud Data Plane", y1: 112.0, y2: 96.0, y3: 84.0, total: 292.0, color: "#06b6d4" },
  { category: "AI/ML Engineering, Digital Twin & Citizen Apps", y1: 94.0, y2: 88.0, y3: 72.0, total: 254.0, color: "#8b5cf6" },
  { category: "Field Ops, Civil Works, Security & Contingency", y1: 152.2, y2: 153.2, y3: 146.7, total: 452.1, color: "#f59e0b" },
];

export const REVENUE_STREAMS = [
  {
    name: "AI Automated Enforcement",
    tag: "VAHAN + DigiLocker",
    color: "#ef4444",
    y1: 54.5,
    y2: 114.0,
    y3: 177.7,
    note: "Signal jumping, wrong-side, no-helmet, bus lane & overweight trucks. Zero human leakage.",
  },
  {
    name: "City Licensing & Export",
    tag: "Pune, Mumbai, Delhi, SE Asia",
    color: "#ec4899",
    y1: 0,
    y2: 41.4,
    y3: 138.0,
    note: "Build once in Bengaluru; license to 50+ cities at 93% savings vs building from scratch.",
  },
  {
    name: "Agency & IT Park SaaS",
    tag: "BTP / BBMP / SEZs",
    color: "#8b5cf6",
    y1: 47.4,
    y2: 87.0,
    y3: 170.4,
    note: "Operational cockpits for agencies, tech parks (Manyata, Bagmane, Whitefield), and developers.",
  },
  {
    name: "Open Data & Fleet APIs",
    tag: "Logistics & Insurers",
    color: "#3b82f6",
    y1: 29.6,
    y2: 60.3,
    y3: 120.6,
    note: "Real-time ETA & telematics feeds for Swiggy, Zomato, Amazon, insurers & fleet operators.",
  },
  {
    name: "CBD & ORR Congestion Pricing",
    tag: "Singapore ERP Model",
    color: "#f59e0b",
    y1: 0,
    y2: 25.4,
    y3: 61.4,
    note: "Peak-hour CBD/ORR entry charge (50% EV discount); revenue ring-fenced for BMTC & bus lanes.",
  },
  {
    name: "Smart Parking & EV Charging",
    tag: "50,000 Bays + Chargers",
    color: "#10b981",
    y1: 7.9,
    y2: 20.2,
    y3: 46.8,
    note: "Dynamic peak parking fees, app pre-booking commission, and BESCOM-margin fast chargers.",
  },
  {
    name: "Mobility FinTech Wallet",
    tag: "Metro + Bus + Tolls",
    color: "#84cc16",
    y1: 0.6,
    y2: 6.9,
    y3: 38.0,
    note: "0.3% MDR across unified transit payments, commuter BNPL passes, and wallet float income.",
  },
  {
    name: "Ethical Contextual VMS Ads",
    tag: "Off-Peak Only",
    color: "#06b6d4",
    y1: 5.4,
    y2: 13.2,
    y3: 25.2,
    note: "Location-contextual off-peak VMS & app slots (hard cap: 5/day, zero behavioral tracking).",
  },
];

export const ROADMAP_PHASES = [
  {
    phase: "DAY 30",
    title: "Data Federation Live",
    color: "#10b981",
    items: [
      "BBMP, BTP & BMTC feeds unified in one live dashboard",
      "Public real-time Bengaluru congestion map URL",
      "Kafka cluster online ingesting first 3 sensor streams",
    ],
  },
  {
    phase: "DAY 60",
    title: "20 Edge Nodes Deployed",
    color: "#06b6d4",
    items: [
      "MEC compute racks live at 20 worst bottlenecks",
      "YOLOv8 + flow-anomaly incident detection active",
      "Citizen app beta (10K Bengaluru commuters)",
    ],
  },
  {
    phase: "DAY 90",
    title: "Adaptive Signals Live",
    color: "#f59e0b",
    items: [
      "RL adaptive signals live at KR Circle + 4 junctions",
      "Automated VMS boards live at 10 corridors",
      "Public before/after queue-time audit published",
    ],
  },
  {
    phase: "YEAR 1 → 3",
    title: "All 2,800 Intersections",
    color: "#8b5cf6",
    items: [
      "35–40% peak congestion cut across major corridors",
      "BMTC ridership +30% & 3M active citizen app users",
      "Platform exported to Pune, Mumbai & Chennai",
    ],
  },
];

export const JOINT_TEAM = [
  { role: "ML Engineers (GNN/RL)", count: "8", source: "IISc, IIT, Swiggy/Ola" },
  { role: "Platform & Infra", count: "10", source: "Kafka, K8s, Flink" },
  { role: "CV & Edge Engineers", count: "5", source: "YOLOv8, ByteTrack, ANPR" },
  { role: "Backend & Data Eng", count: "18", source: "Go, Python, dbt, Spark" },
  { role: "Traffic & Policy Leads", count: "7", source: "BTP, RITES, DIMTS, IAS" },
];
