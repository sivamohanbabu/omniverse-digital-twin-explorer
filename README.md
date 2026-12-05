# NVIDIA Omniverse Digital Twin — Official Output & Repository Explorer

An interactive web explorer built with the official NVIDIA dark-mode palette (`#76B900` NVIDIA Green on `#000000` / `#141414` charcoal surfaces) to showcase **10 NVIDIA Omniverse & Digital Twin research/innovation projects** across **NVIDIA DGX Spark (`linux-aarch64`, GB10 128 GB unified memory)** and **NVIDIA RTX Workstations (`x86_64`)**.

## Features

- **Best Visibility & Readiness Quadrant**: Interactive scatter plot + sorted ranking comparing documented visual demo impact vs. build readiness across all 10 projects.
- **Authentic Official Repository Visuals (`assets/`)**: Real screenshots, architecture diagrams, and animated GIF rollouts pulled directly from official NVIDIA GitHub repositories (`isaac-sim/IsaacLab`, `NVIDIA/physicsnemo`, `NVIDIA-Omniverse-blueprints`, `NVIDIA-AI-Blueprints`, `NVIDIA/cosmos`, `NVIDIA/earth2studio`, `NVIDIA-Omniverse/kit-app-template`, and more).
- **Verified Repository Code & Tree Explorer**: Inspect real `.py`, `.yaml`, and `.kit` source snippets and file structures from `repo_facts.json` with 1-click **Copy Code** and **Copy `git clone`** buttons.
- **UX Controls**:
  - Live sidebar search (`Search project, repo, physics, USD...`)
  - Hardware filter chips (`All 10`, `DGX Spark`, `RTX / Hybrid`, `Top Visibility >= 90`)
  - Full-screen Lightbox viewer (`Esc` / `←` / `→` navigation) and `↑` / `↓` project switching

## Run Locally

```bash
python -m http.server 8765 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8765](http://127.0.0.1:8765) in your browser.

## Documentation & Research Guides (`docs/`)

- **[Omniverse Digital Twin.pdf](docs/Omniverse%20Digital%20Twin.pdf)** — Printable/searchable PDF guide covering DGX Spark vs. RTX compatibility, 10 project ideas for researchers & innovators, and clickable GitHub links.
- **[Omniverse Digital Twin.docx](docs/Omniverse%20Digital%20Twin.docx)** — Editable Microsoft Word version of the guide.
- **[nvidia-omniverse-dgx-spark-rtx-projects.md](docs/nvidia-omniverse-dgx-spark-rtx-projects.md)** — Markdown catalog indexed for GitHub search.

## Included 10 Projects

1. **Humanoid & Dexterous Robot Policy Training** — `isaac-sim/IsaacSim`, `isaac-sim/IsaacLab`, `NVIDIA/Isaac-GR00T`, `newton-physics/newton`
2. **Real-Time AI Aerodynamics & Thermal Surrogate** — `NVIDIA-Omniverse-blueprints/digital-twins-for-fluid-simulation`, `NVIDIA/physicsnemo`, `NVIDIA/warp`
3. **AI Data Center / Lab Cluster Power & Cooling Twin** — `NVIDIA-Omniverse-blueprints/omniverse-dsx-blueprint-for-ai-factories`, `NVIDIA-Omniverse/aif-pipeline-samples`
4. **Multi-Agent Autonomous Warehouse & Fleet Twin** — `NVIDIA-AI-Blueprints/Multi-Agent-Intelligent-Warehouse`, `isaac-sim/IsaacSim`
5. **6G / AI-RAN Site-Specific Wireless RF Twin** — `puloktarafder/SionnaRTStudio`, `AnubhabBanerjee/sionna-munich-ai-ran`, `NVlabs/sionna`
6. **Patient-Specific Physiological & Surgical Twin** — `Project-MONAI/monai-physio`, `NVIDIA/warp`, `NVIDIA/BioNeMo`
7. **World-Model Synthetic Data & Edge-to-Twin Loop** — `NVIDIA/cosmos`, `nvidia-cosmos/cosmos-predict1`
8. **Regional Weather & Urban Microclimate Twin** — `NVIDIA/earth2studio`, `NVIDIA-Omniverse/OpenUSD-plugin-samples`
9. **Real-to-Sim Spatial Reconstruction & Physics Mesh** — `NVIDIA-Omniverse/usd-exchange-samples`, `newton-physics/newton`
10. **Natural-Language Co-Pilot for OpenUSD Web Viewers** — `NVIDIA-Omniverse/kit-app-template`, `NVIDIA-Omniverse/kit-usd-agents`, `NVIDIA-Omniverse/kit-extension-sample-ui-scene`
