export const PROJECTS = [
  {
    id: 1,
    shortName: "Humanoid Policy Twin",
    title: "1. Humanoid & Dexterous Robot Policy Training ('Digital Cousins')",
    category: "Robotics & Embodied AI",
    hardware: ["spark", "rtx"],
    hwLabel: "DGX Spark (aarch64) + RTX",
    visibilityScore: 95,
    readinessScore: 92,
    demoImpact: 97,
    sparkFit: 94,
    rtxFit: 95,
    bestFor: "Showcase Demos, Embodied AI Research",
    desc: "Parallel physics-accurate robot environments running Isaac Sim, Isaac Lab, GR00T policies, and Newton solvers to train & visualize locomotion and grasping in real time.",
    pipeline: [
      "OpenUSD Robot + Scene Assets (URDF/USD)",
      "Newton / PhysX Parallel GPU Simulation",
      "Isaac Lab RL + GR00T Policy Inference",
      "Live Contact Forces & Joint Trajectory Output"
    ],
    github: [
      { label: "isaac-sim/IsaacSim", url: "https://github.com/isaac-sim/IsaacSim" },
      { label: "isaac-sim/IsaacLab", url: "https://github.com/isaac-sim/IsaacLab" },
      { label: "NVIDIA/Isaac-GR00T", url: "https://github.com/NVIDIA/Isaac-GR00T" },
      { label: "newton-physics/newton", url: "https://github.com/newton-physics/newton" },
      { label: "NVIDIA/dgx-spark-playbooks", url: "https://github.com/NVIDIA/dgx-spark-playbooks" }
    ]
  },
  {
    id: 2,
    shortName: "Real-Time Fluid CFD",
    title: "2. Real-Time AI Aerodynamics & Thermal Surrogate Digital Twin",
    category: "Physics-AI & CAE",
    hardware: ["rtx", "spark"],
    hwLabel: "Hybrid (RTX Viewport + Spark PhysicsNeMo)",
    visibilityScore: 96,
    readinessScore: 86,
    demoImpact: 98,
    sparkFit: 84,
    rtxFit: 96,
    bestFor: "Executive & Engineering Demos, SciML Papers",
    desc: "Interactive wind-tunnel airflow and pressure surrogate powered by PhysicsNeMo and NVIDIA Warp, replacing multi-hour CFD runs with instant visual streamlines.",
    pipeline: [
      "CAD / Airfoil Mesh -> OpenUSD Geometry",
      "CUDA-X Solver Training Data",
      "PhysicsNeMo Surrogate Neural Inference",
      "Real-Time Streamlines & Pressure Heatmap"
    ],
    github: [
      { label: "digital-twins-for-fluid-simulation", url: "https://github.com/NVIDIA-Omniverse-blueprints/digital-twins-for-fluid-simulation" },
      { label: "NVIDIA/physicsnemo", url: "https://github.com/NVIDIA/physicsnemo" },
      { label: "NVIDIA/warp", url: "https://github.com/NVIDIA/warp" }
    ]
  },
  {
    id: 3,
    shortName: "AI Factory DSX Twin",
    title: "3. AI Data Center / Lab Cluster Power & Cooling Digital Twin",
    category: "Infrastructure & Energy",
    hardware: ["rtx", "spark"],
    hwLabel: "Hybrid (RTX PRO + DGX Spark Agents)",
    visibilityScore: 93,
    readinessScore: 84,
    demoImpact: 95,
    sparkFit: 86,
    rtxFit: 94,
    bestFor: "Enterprise Pilots, Infrastructure Architecture",
    desc: "Live GB200/GB300 rack layout twin modeling electrical load, hot-aisle thermal plumes, coolant loop efficiency, and Chat USD agent hotspot remediation.",
    pipeline: [
      "SimReady Rack & Cooling USD Stage",
      "Power & Thermal CFD Telemetry Stream",
      "Kit USD Agents (Chat USD) Anomaly Detection",
      "Interactive Rack Load & PUE Optimization"
    ],
    github: [
      { label: "omniverse-dsx-blueprint-for-ai-factories", url: "https://github.com/NVIDIA-Omniverse-blueprints/omniverse-dsx-blueprint-for-ai-factories" },
      { label: "NVIDIA-Omniverse/aif-pipeline-samples", url: "https://github.com/NVIDIA-Omniverse/aif-pipeline-samples" },
      { label: "NVIDIA-Omniverse/kit-usd-agents", url: "https://github.com/NVIDIA-Omniverse/kit-usd-agents" }
    ]
  },
  {
    id: 4,
    shortName: "Multi-Agent Warehouse",
    title: "4. Multi-Agent Autonomous Warehouse & Fleet Operations Twin",
    category: "Logistics & Multi-Agent AI",
    hardware: ["spark", "rtx"],
    hwLabel: "DGX Spark (MAIW Agents) + RTX (Fleet Sim)",
    visibilityScore: 94,
    readinessScore: 89,
    demoImpact: 94,
    sparkFit: 91,
    rtxFit: 93,
    bestFor: "Startup MVPs, Logistics Automation",
    desc: "Couples autonomous mobile robots (AMRs) in Isaac Sim with Nemotron/MCP SOP agents (Equipment, Wave, Safety) that dynamically reroute around aisle disruptions.",
    pipeline: [
      "Warehouse OpenUSD Layout + Fleet Spawner",
      "Dynamic A* Pathing & Collision Avoidance",
      "MAIW State Graph + Nemotron/MCP Agents",
      "Live Throughput & Safety Policy Output"
    ],
    github: [
      { label: "Multi-Agent-Intelligent-Warehouse", url: "https://github.com/NVIDIA-AI-Blueprints/Multi-Agent-Intelligent-Warehouse" },
      { label: "isaac-sim/IsaacSim", url: "https://github.com/isaac-sim/IsaacSim" }
    ]
  },
  {
    id: 5,
    shortName: "6G Wireless RF Twin",
    title: "5. 6G / AI-RAN Site-Specific Wireless RF Digital Twin",
    category: "Telecom & Smart City",
    hardware: ["rtx", "spark"],
    hwLabel: "RTX Workstation / DGX Spark",
    visibilityScore: 91,
    readinessScore: 88,
    demoImpact: 93,
    sparkFit: 82,
    rtxFit: 92,
    bestFor: "6G Research, Smart Campus RF Planning",
    desc: "GPU ray-traced RF propagation on 3D city blocks modeling line-of-sight, multipath building reflections, beam steering, and live SINR coverage maps.",
    pipeline: [
      "3D Urban Building Geometry (OpenUSD)",
      "Sionna RT GPU Ray-Tracing Engine",
      "AI-RAN Beamforming & Channel Estimation",
      "Live SINR Heatmap & Multipath Ray Output"
    ],
    github: [
      { label: "puloktarafder/SionnaRTStudio", url: "https://github.com/puloktarafder/SionnaRTStudio" },
      { label: "AnubhabBanerjee/sionna-munich-ai-ran", url: "https://github.com/AnubhabBanerjee/sionna-munich-ai-ran" },
      { label: "OpenUSD-plugin-samples", url: "https://github.com/NVIDIA-Omniverse/OpenUSD-plugin-samples" }
    ]
  },
  {
    id: 6,
    shortName: "Physiological Medical Twin",
    title: "6. Patient-Specific Physiological & Surgical Digital Twin",
    category: "Healthcare & Bio-Sim",
    hardware: ["spark", "rtx"],
    hwLabel: "DGX Spark (128 GB Volumes) / RTX",
    visibilityScore: 89,
    readinessScore: 79,
    demoImpact: 92,
    sparkFit: 88,
    rtxFit: 90,
    bestFor: "Biomedical Research, Surgical Planning",
    desc: "Transforms 3D/4D CT/MRI scans via MONAI into interactive anatomical meshes with soft-tissue deformation and real-time hemodynamic pressure-volume waveforms.",
    pipeline: [
      "3D/4D DICOM Scans -> MONAI Segmentation",
      "OpenUSD Anatomical Mesh Extraction",
      "Warp / Newton Soft-Tissue Physics",
      "Live Deformation & Hemodynamic Output"
    ],
    github: [
      { label: "Project-MONAI/monai-physio", url: "https://github.com/Project-MONAI/monai-physio" },
      { label: "NVIDIA/warp", url: "https://github.com/NVIDIA/warp" },
      { label: "NVIDIA/BioNeMo", url: "https://github.com/NVIDIA/BioNeMo" }
    ]
  },
  {
    id: 7,
    shortName: "Cosmos Edge-to-Twin SDG",
    title: "7. World-Model Synthetic Data & Edge-to-Twin Physical AI Loop",
    category: "World Models & Synthetic Data",
    hardware: ["spark"],
    hwLabel: "DGX Spark (128 GB Unified Memory)",
    visibilityScore: 88,
    readinessScore: 85,
    demoImpact: 89,
    sparkFit: 96,
    rtxFit: 85,
    bestFor: "DGX Spark Flagship, VLA Dataset Generation",
    desc: "Streams live edge observations into Cosmos World Foundation Models and headless ovrtx/Isaac Sim to synthesize weather-augmented, labeled training frames.",
    pipeline: [
      "Edge Camera Stream -> State Encoding",
      "Cosmos WFM Future Rollout Generation",
      "Headless ovrtx / Isaac Sim Grounding",
      "Live RGB + Depth + 3D Bounding Boxes"
    ],
    github: [
      { label: "NVIDIA/cosmos", url: "https://github.com/NVIDIA/cosmos" },
      { label: "NVIDIA-Omniverse (Core Libs)", url: "https://github.com/NVIDIA-Omniverse" },
      { label: "isaac-sim/IsaacSim", url: "https://github.com/isaac-sim/IsaacSim" }
    ]
  },
  {
    id: 8,
    shortName: "Climate & Weather Twin",
    title: "8. Regional Weather & Urban Microclimate Command Center Twin",
    category: "Climate & Geospatial",
    hardware: ["spark", "rtx"],
    hwLabel: "DGX Spark (Ensembles) + RTX (3D View)",
    visibilityScore: 90,
    readinessScore: 83,
    demoImpact: 91,
    sparkFit: 89,
    rtxFit: 88,
    bestFor: "Climate Science, Urban Resilience",
    desc: "Runs Earth2Studio ensemble forecasting to visualize real-time wind vectors, storm pressure cells, and coastal flood-risk elevation contours over 3D terrain.",
    pipeline: [
      "ERA5 / Initial Atmospheric State",
      "Earth2Studio Prognostic Ensemble Models",
      "OpenUSD Geospatial Scene Index",
      "Live Wind Advection & Flood Contour Output"
    ],
    github: [
      { label: "NVIDIA/earth2studio", url: "https://github.com/NVIDIA/earth2studio" },
      { label: "NVIDIA-Omniverse/kit-app-template", url: "https://github.com/NVIDIA-Omniverse/kit-app-template" },
      { label: "OpenUSD-plugin-samples", url: "https://github.com/NVIDIA-Omniverse/OpenUSD-plugin-samples" }
    ]
  },
  {
    id: 9,
    shortName: "Real-to-Sim NuRec Twin",
    title: "9. Real-to-Sim Spatial Reconstruction & Physics-Ready Factory Twin",
    category: "3D Vision & Real-to-Sim",
    hardware: ["spark", "rtx"],
    hwLabel: "DGX Spark (NuRec) + RTX (USD Exchange)",
    visibilityScore: 87,
    readinessScore: 82,
    demoImpact: 90,
    sparkFit: 87,
    rtxFit: 89,
    bestFor: "3D Vision Labs, Brownfield Robotics",
    desc: "Progressively converts raw camera/LiDAR point clouds via NuRec neural reconstruction into watertight OpenUSD collision hulls and validated robot navmeshes.",
    pipeline: [
      "Multi-View RGB-D / LiDAR Capture",
      "NuRec Neural Surface Reconstruction",
      "USD Exchange Convex Hull Decomposition",
      "Live Collision Mesh & NavMesh Validation"
    ],
    github: [
      { label: "NVIDIA-Omniverse/usd-exchange-samples", url: "https://github.com/NVIDIA-Omniverse/usd-exchange-samples" },
      { label: "USD-Tutorials-And-Examples", url: "https://github.com/NVIDIA-Omniverse/USD-Tutorials-And-Examples" }
    ]
  },
  {
    id: 10,
    shortName: "Chat USD Web Co-Pilot",
    title: "10. Natural-Language Co-Pilot for Custom OpenUSD Web Viewers",
    category: "Developer Tools & Kit Apps",
    hardware: ["rtx", "spark"],
    hwLabel: "RTX (WebRTC Stream) + Spark (LLM/MCP)",
    visibilityScore: 92,
    readinessScore: 94,
    demoImpact: 91,
    sparkFit: 85,
    rtxFit: 96,
    bestFor: "Fastest Working MVP, SaaS/PLM Builders",
    desc: "Interactive 3D OpenUSD assembly viewer coupled to a Chat USD / MCP agent that executes natural-language commands (variants, exploded views, collision checks).",
    pipeline: [
      "Kit App Template (USD Viewer Profile)",
      "Chat USD + MCP Tool Calling Server",
      "Real-Time OpenUSD Scene Graph Mutation",
      "Live 3D Viewport + WebRTC Stream Metrics"
    ],
    github: [
      { label: "NVIDIA-Omniverse/kit-app-template", url: "https://github.com/NVIDIA-Omniverse/kit-app-template" },
      { label: "NVIDIA-Omniverse/kit-usd-agents", url: "https://github.com/NVIDIA-Omniverse/kit-usd-agents" },
      { label: "kit-extension-sample-ui-scene", url: "https://github.com/NVIDIA-Omniverse/kit-extension-sample-ui-scene" }
    ]
  }
];
