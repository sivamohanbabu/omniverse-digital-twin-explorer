# NVIDIA Digital Twin & Omniverse Project List (DGX Spark + RTX)

A structured reference of NVIDIA Omniverse, Physical AI, and Digital Twin projects categorized by whether they run natively on **NVIDIA DGX Spark (`linux-aarch64` / GB10)**, on **NVIDIA RTX Workstations (`x86_64` Windows/Linux)**, or in a **Hybrid DGX Spark + RTX** setup.

---

## 1. Hardware Compatibility Overview

| Platform | Architecture & Compute | Memory | Best Digital Twin Role | Key Constraints |
| :--- | :--- | :--- | :--- | :--- |
| **NVIDIA DGX Spark** | GB10 Grace Blackwell Superchip (20-core Armv9 CPU + Blackwell GPU w/ 5th-gen Tensor & 4th-gen RT Cores), DGX OS (`linux-aarch64`) | 128 GB coherent unified LPDDR5x | Local Isaac Sim/Lab (`aarch64`), PhysicsNeMo surrogate training, Cosmos/LLM agent orchestration, headless SDG, neural reconstruction | Third-party x86-only CAD converters (`dgn_core`, `hoops_core`, `jt_core`) do **not** run on `aarch64`; convert CAD to `.usd` on an `x86_64` RTX machine first |
| **RTX PRO 6000 (Blackwell)** | `x86_64` Workstation / Server, RT Cores + ECC | 96 GB GDDR7 | Full production industrial/AI-factory digital twins, massive OpenUSD scenes, CAD-to-USD ingestion, XR spatial streaming | Requires host workstation (16+ CPU cores, 128–256 GB RAM recommended) |
| **GeForce RTX 5090 / RTX 6000 Ada** | `x86_64` Windows/Linux, RT Cores | 32 GB GDDR7 (5090) / 48 GB (6000 Ada) | Single-user Omniverse Kit/USD Composer authoring, Fluid Simulation lite profile, local Isaac Sim prototyping | 32 GB VRAM cap on RTX 5090 limits ultra-dense production plant stages |

> **Core Omniverse Rule:** Hardware **RT Cores** are required for Omniverse RTX rendering and Isaac Sim sensor simulation (pure compute GPUs like A100/H100 cannot drive interactive RTX viewports natively).

---

## 2. Runnable on DGX Spark (`linux-aarch64`) & RTX

These projects and frameworks support `linux-aarch64` (DGX Spark) natively or via official NVIDIA ARM64 containers/playbooks, as well as `x86_64` RTX systems.

| Project / Framework | Repository / Portal | Primary Use Case | DGX Spark (`aarch64`) Status | RTX (`x86_64`) Status |
| :--- | :--- | :--- | :--- | :--- |
| **NVIDIA Isaac Sim** | [isaac-sim/IsaacSim](https://github.com/isaac-sim/IsaacSim) | Physics-accurate robotics & physical AI digital twins on OpenUSD | **Supported** (native `linux-aarch64` builds/containers; exclude x86-only CAD converter extensions) | **Supported** (full extension set incl. CAD converters) |
| **NVIDIA Isaac Lab** | [isaac-sim/IsaacLab](https://github.com/isaac-sim/IsaacLab) | Robot RL, imitation learning, motion planning on Isaac Sim | **Supported** (official DGX Spark playbook: *Set Up Isaac Sim and Isaac Lab*) | **Supported** |
| **DGX Spark Playbooks** | [NVIDIA/dgx-spark-playbooks](https://github.com/NVIDIA/dgx-spark-playbooks) / [build.nvidia.com/spark](https://build.nvidia.com/spark) | Step-by-step Spark recipes: Isaac Sim/Lab, multi-node ConnectX-7 ring clustering, local AI servers, ML interatomic potentials | **Native Target** | Reference only (Spark-specific) |
| **NVIDIA PhysicsNeMo** | [NVIDIA/physicsnemo](https://github.com/NVIDIA/physicsnemo) | Physics-AI & SciML surrogate models (CFD, structural GNNs, thermal modeling) for real-time digital twins | **Supported** (128 GB unified memory fits large surrogate models) | **Supported** |
| **NVIDIA Warp** | [NVIDIA/warp](https://github.com/NVIDIA/warp) | GPU-accelerated Python kernels for spatial computing, physics solvers, and robotics | **Supported** | **Supported** |
| **NVIDIA Earth2Studio** | [NVIDIA/earth2studio](https://github.com/NVIDIA/earth2studio) | AI weather & climate digital twin forecasting and ensemble simulations | **Supported** | **Supported** |
| **NVIDIA Cosmos** | [NVIDIA/cosmos](https://github.com/NVIDIA/cosmos) | World Foundation Models (WFMs) for synthetic physical AI worlds, robotics, AVs, and smart spaces | **Supported** (local inference / evaluation on 128 GB unified memory) | **Supported** (VRAM-bound by model size) |
| **Omniverse Core Libraries** (`ovrtx`, `ovphysx`, `ovstorage`, `ovstage`, `ovstream`) | [NVIDIA-Omniverse](https://github.com/NVIDIA-Omniverse) | Embeddable C++/Python libraries for headless SDG, PhysX + DLPack, USD storage, and WebRTC viewport streaming | **Supported** (for `la64`-compiled targets) | **Supported** |
| **Omniverse Kit App Template** | [NVIDIA-Omniverse/kit-app-template](https://github.com/NVIDIA-Omniverse/kit-app-template) | Build custom OpenUSD apps and streaming USD Viewers (`./repo.sh template new`) | **Supported with caveats** (only extensions with `la64` binaries load; x86-only plugins fail) | **Full Support** |
| **Kit USD Agents (`Chat USD`)** | [NVIDIA-Omniverse/kit-usd-agents](https://github.com/NVIDIA-Omniverse/kit-usd-agents) | Natural-language USD scene generation/editing and MCP servers for Kit, OmniUI, and Isaac Sim | **Supported** (pairs well with Spark local LLMs) | **Supported** |

---

## 3. Official NVIDIA Digital Twin Blueprints (RTX / Hybrid DGX Spark + RTX)

Reference architectures hosted under [NVIDIA-Omniverse-blueprints](https://github.com/NVIDIA-Omniverse-blueprints), [NVIDIA-AI-Blueprints](https://github.com/NVIDIA-AI-Blueprints), and [build.nvidia.com](https://build.nvidia.com).

| Blueprint | Repository / Source | Domain & Stack | Recommended Hardware Pattern |
| :--- | :--- | :--- | :--- |
| **Omniverse DSX Blueprint for AI Factories** | [NVIDIA-Omniverse-blueprints/omniverse-dsx-blueprint-for-ai-factories](https://github.com/NVIDIA-Omniverse-blueprints/omniverse-dsx-blueprint-for-ai-factories) | Gigawatt-scale AI data center planning & operations (power, GB200/GB300 NVL72 racks, CFD thermal cooling, SimReady USD) | **Hybrid:** RTX PRO Blackwell Workstation for CAD prep & heavy RTX viewport + DGX Spark for local AI agents, NIMs & microservices |
| **Digital Twins for Fluid Simulation (Real-Time CAE)** | [NVIDIA-Omniverse-blueprints/digital-twins-for-fluid-simulation](https://github.com/NVIDIA-Omniverse-blueprints/digital-twins-for-fluid-simulation) | Real-time external aerodynamic CFD combining CUDA-X solvers, PhysicsNeMo inference, and Omniverse RTX rendering | **RTX Workstation / Multi-GPU** (ships with multi-GPU live inference & single-GPU lite Docker Compose profiles; PhysicsNeMo training/inference also suits Spark) |
| **Mega NVIDIA Omniverse Blueprint** | NVIDIA Omniverse Blueprints | Warehouse & factory multi-robot fleet digital twins (AMRs, humanoids, WMS/FMS + Isaac Sim synthetic sensors) | **Hybrid:** Isaac Sim fleet sim on RTX / DGX Spark + FMS/agent orchestration |
| **AI Factory Digital Twin Pipeline Samples** | [NVIDIA-Omniverse/aif-pipeline-samples](https://github.com/NVIDIA-Omniverse/aif-pipeline-samples) | Scripts & presets for CAD ingestion, USD optimization, metadata tagging, and SimReady validation | **Split:** CAD conversion (`x86_64` RTX) -> USD optimization/validation (`x86_64` RTX or `aarch64` DGX Spark) |
| **NVIDIA Blueprint for Smart City AI** | NVIDIA Developer / Blueprints | City-scale sensor simulation, traffic optimization, and municipal safety digital twins | **Hybrid:** RTX servers for 3D city rendering + DGX Spark / edge nodes for Metropolis/AI analytics |
| **Multi-Agent Intelligent Warehouse (`MAIW`)** | [NVIDIA-AI-Blueprints/Multi-Agent-Intelligent-Warehouse](https://github.com/NVIDIA-AI-Blueprints/Multi-Agent-Intelligent-Warehouse) | Agentic warehouse operations (Nemotron, MCP, state graph, safety/policy validation for Equipment, Labor, Wave, Safety) | **DGX Spark** (ideal for local Nemotron/agent execution) paired with Omniverse warehouse twin |
| **Video Search & Summarization (`VSS`)** | [NVIDIA-AI-Blueprints/video-search-and-summarization](https://github.com/NVIDIA-AI-Blueprints/video-search-and-summarization) | Spatial AI behavior analytics and video stream processing for smart city & warehouse digital twins | **DGX Spark or RTX** (runs well on Spark's 128 GB unified memory) |

---

## 4. Related RTX Workstation & Spatial Omniverse Projects

| Project / Tool | Target Platform | Purpose in Digital Twin Pipelines |
| :--- | :--- | :--- |
| **Omniverse USD Composer** | `x86_64` RTX (Windows / Ubuntu 22.04–24.04) & Linux ARM64 paths (R580+ driver) | Interactive OpenUSD scene assembly, lighting, materials, and path-traced digital twin authoring |
| **Omniverse Kit App Streaming — USD Viewer** (NGC Container) | RTX Server / Workstation -> WebRTC Browser | Stream real-time RTX path-traced USD digital twins to lightweight web clients |
| **Omniverse NuRec / Neural Reconstruction** | DGX Spark (`aarch64`) & RTX Workstations | Reconstruct real-world spatial captures into physics-ready OpenUSD collision meshes |
| **Spatial XR Streaming (Apple Vision Pro / iPad Pro)** | Dual RTX 6000-class `x86_64` Host | Multi-view real-time rendering and encoding for spatial digital twin reviews |

---

## 5. Practical Starter Stack for DGX Spark + RTX

1. **On an `x86_64` RTX Machine (RTX 5090 / RTX PRO 6000):**
   - Run CAD-to-USD conversion (`aif-pipeline-samples` / USD Composer) for any `.jt`, `.dgn`, or proprietary CAD files.
   - Author heavy path-traced scenes in **USD Composer** or **kit-app-template** and run **digital-twins-for-fluid-simulation** Docker Compose profiles.
2. **On DGX Spark (`linux-aarch64`, 128 GB Unified Memory):**
   - Clone `NVIDIA/dgx-spark-playbooks` and follow the **Isaac Sim & Isaac Lab** playbook for local robotics simulation, RL, and synthetic data generation.
   - Run **PhysicsNeMo** surrogate models, **Cosmos** / **Nemotron** agents (`kit-usd-agents`, `Multi-Agent-Intelligent-Warehouse`), and **NuRec** spatial reconstruction locally without hitting 24–32 GB VRAM limits.
3. **Combined (Hybrid Workflow):**
   - Use DGX Spark as the **Physical AI, Agent, and Simulation Compute Node** and the RTX Workstation as the **CAD Ingestion & Interactive Path-Traced Viewport Node** over shared OpenUSD (`ovstorage` / Nucleus / Git LFS).
