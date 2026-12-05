import { PROJECTS } from "./projects.js";

const YOUTUBE_QUERIES = {
  1: "NVIDIA Isaac Lab GR00T Newton Physics Omniverse demo",
  2: "NVIDIA Omniverse Blueprint Digital Twins Fluid Simulation PhysicsNeMo",
  3: "NVIDIA Omniverse DSX Blueprint AI Factories",
  4: "NVIDIA Multi-Agent Intelligent Warehouse Omniverse Mega Isaac Sim",
  5: "NVIDIA Sionna RT wireless digital twin 6G AI-RAN",
  6: "NVIDIA MONAI Physio Omniverse medical digital twin",
  7: "NVIDIA Cosmos world foundation models Omniverse physical AI",
  8: "NVIDIA Earth-2 Earth2Studio digital twin weather",
  9: "NVIDIA Omniverse NuRec OpenUSD neural reconstruction",
  10: "NVIDIA Omniverse kit-app-template Chat USD agent"
};

const HARDWARE_NOTES = {
  1: "Runs natively on DGX Spark (linux-aarch64) via the Isaac Sim & Isaac Lab playbook. Proprietary CAD converters are x86_64-only; convert CAD to .usd on RTX first.",
  2: "Hybrid recommended: PhysicsNeMo surrogate training/inference suits DGX Spark (128 GB unified memory); interactive Omniverse Kit CAE viewport runs on RTX workstations.",
  3: "Hybrid recommended: RTX PRO Blackwell workstation handles heavy SimReady CAD/USD layouts and rendering; DGX Spark runs local Chat USD / NIM agent microservices.",
  4: "DGX Spark runs MAIW Nemotron/MCP agents smoothly in 128 GB unified memory; Isaac Sim multi-robot warehouse fleet rendering runs on RTX or headless aarch64.",
  5: "GPU ray-traced RF propagation (Sionna RT / Mitsuba) runs on RTX workstations and CUDA-enabled Spark environments with 3D OpenUSD building geometry.",
  6: "DGX Spark's 128 GB coherent unified memory accommodates large 3D/4D DICOM volumes for MONAI segmentation alongside Warp soft-tissue simulation.",
  7: "Ideal flagship workload for DGX Spark (128 GB unified memory) running Cosmos World Foundation Models + headless ovrtx/Isaac Sim SDG.",
  8: "Earth2Studio prognostic ensembles run cleanly on DGX Spark; interactive 3D OpenUSD geospatial streaming views run on RTX workstations.",
  9: "NuRec neural reconstruction runs locally on DGX Spark or RTX; USD Exchange convex hull conversion and SimReady export run on both platforms.",
  10: "Kit App Streaming (USD Viewer) runs best on x86_64 RTX GPUs (or la64-compatible extensions on Spark), paired with local Chat USD MCP servers."
};

const state = {
  filter: "all",
  search: "",
  activeId: 2,
  mediaIdx: 0,
  codeIdx: 0,
  repoFacts: {},
  bubbleHits: []
};

const els = {
  projectList: document.getElementById("project-list"),
  projectCount: document.getElementById("project-count"),
  searchInput: document.getElementById("search-input"),
  visibilityPanel: document.getElementById("visibility-panel"),
  visibilityChart: document.getElementById("visibility-chart"),
  rankingList: document.getElementById("ranking-list"),
  simBadges: document.getElementById("sim-badges"),
  simTitle: document.getElementById("sim-title"),
  simDesc: document.getElementById("sim-desc"),
  hwNotes: document.getElementById("hw-notes"),
  btnCopyClone: document.getElementById("btn-copy-clone"),
  btnCopyCode: document.getElementById("btn-copy-code"),
  btnYoutube: document.getElementById("btn-youtube-search"),
  btnOpenRaw: document.getElementById("btn-open-raw"),
  btnExpandMedia: document.getElementById("btn-expand-media"),
  mediaCaption: document.getElementById("media-caption"),
  mediaCounter: document.getElementById("media-counter"),
  mediaSourceRepo: document.getElementById("media-source-repo"),
  heroMedia: document.getElementById("hero-media"),
  thumbStrip: document.getElementById("thumb-strip"),
  codeFileBadge: document.getElementById("code-file-badge"),
  codeTabs: document.getElementById("code-tabs"),
  codeViewer: document.getElementById("code-viewer"),
  treeFiles: document.getElementById("tree-files"),
  kpiGrid: document.getElementById("kpi-grid"),
  pipelineFlow: document.getElementById("pipeline-flow"),
  visibilityBreakdown: document.getElementById("visibility-breakdown"),
  videoLinks: document.getElementById("video-links"),
  githubLinks: document.getElementById("github-links"),
  btnCompare: document.getElementById("btn-compare-view"),
  btnCloseMatrix: document.getElementById("btn-close-matrix"),
  lightbox: document.getElementById("lightbox"),
  lbImg: document.getElementById("lb-img"),
  lbCaption: document.getElementById("lb-caption"),
  lbPrev: document.getElementById("lb-prev"),
  lbNext: document.getElementById("lb-next"),
  lbClose: document.getElementById("lb-close"),
  toast: document.getElementById("toast")
};

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 2400);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    showToast("Copy unavailable in this browser context");
  }
}

function getFilteredProjects() {
  const q = state.search.trim().toLowerCase();
  return PROJECTS.filter((p) => {
    if (state.filter === "spark" && !p.hardware.includes("spark")) return false;
    if (state.filter === "rtx" && !p.hardware.includes("rtx")) return false;
    if (state.filter === "top" && p.visibilityScore < 90) return false;
    if (q) {
      const hay = `${p.shortName} ${p.title} ${p.category} ${p.desc} ${p.github.map((g) => g.label).join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderSidebar() {
  const list = getFilteredProjects();
  els.projectCount.textContent = `${list.length} shown`;
  els.projectList.innerHTML = "";

  for (const p of list) {
    const facts = state.repoFacts[String(p.id)];
    const mediaCount = facts?.media?.length || 0;
    const item = document.createElement("div");
    item.className = `proj-item ${p.id === state.activeId ? "active" : ""}`;
    item.innerHTML = `
      <div class="proj-item-top">
        <span class="proj-num">#${p.id} · ${p.category}</span>
        <span class="vis-score">Vis ${p.visibilityScore}</span>
      </div>
      <div class="proj-item-title">${p.shortName}</div>
      <div class="proj-item-tags">
        ${p.hardware.includes("spark") ? '<span class="tag spark">DGX Spark</span>' : ""}
        ${p.hardware.includes("rtx") ? '<span class="tag rtx">RTX</span>' : ""}
        <span class="tag">${mediaCount} visuals</span>
      </div>
    `;
    item.addEventListener("click", () => selectProject(p.id));
    els.projectList.appendChild(item);
  }
}

function renderRankingList() {
  const sorted = [...PROJECTS].sort((a, b) => b.visibilityScore - a.visibilityScore);
  els.rankingList.innerHTML = "";
  sorted.forEach((p, idx) => {
    const row = document.createElement("div");
    row.className = "rank-row";
    row.innerHTML = `
      <span class="rank-num">${idx + 1}</span>
      <div>
        <div><strong>#${p.id} ${p.shortName}</strong> <span class="muted">(${p.hwLabel.split(" ")[0]})</span></div>
        <div class="rank-bar-bg"><div class="rank-bar-fill" style="width:${p.visibilityScore}%"></div></div>
      </div>
      <span class="rank-val">${p.visibilityScore}</span>
    `;
    row.addEventListener("click", () => selectProject(p.id));
    els.rankingList.appendChild(row);
  });
}

function renderQuadrantChart() {
  const canvas = els.visibilityChart;
  const ctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  const padL = 52, padR = 24, padT = 26, padB = 40;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  ctx.fillStyle = "#080808";
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "rgba(118, 185, 0, 0.1)";
  ctx.fillRect(padL + plotW * 0.5, padT, plotW * 0.5, plotH * 0.5);

  ctx.strokeStyle = "#2c2c2c";
  ctx.lineWidth = 1;
  ctx.strokeRect(padL, padT, plotW, plotH);

  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(padL + plotW * 0.5, padT);
  ctx.lineTo(padL + plotW * 0.5, padT + plotH);
  ctx.moveTo(padL, padT + plotH * 0.5);
  ctx.lineTo(padL + plotW, padT + plotH * 0.5);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#76b900";
  ctx.font = "700 10.5px sans-serif";
  ctx.fillText("BEST VISIBILITY + HIGH READINESS", padL + plotW * 0.5 + 10, padT + 16);

  ctx.fillStyle = "#999999";
  ctx.font = "600 11px sans-serif";
  ctx.fillText("Implementation Readiness (75 -> 100)", padL + plotW * 0.34, h - 12);

  ctx.save();
  ctx.translate(16, padT + plotH * 0.72);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText("Visual Output Score (85 -> 100)", 0, 0);
  ctx.restore();

  state.bubbleHits = [];
  for (const p of PROJECTS) {
    const x = padL + ((p.readinessScore - 75) / 25) * plotW;
    const y = padT + (1 - (p.visibilityScore - 85) / 15) * plotH;
    const active = p.id === state.activeId;
    const r = active ? 13 : 9.5;

    ctx.fillStyle = active ? "#76b900" : "#b3b3b3";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (active) {
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.fillStyle = active ? "#76b900" : "#e5e5e5";
    ctx.font = "700 10px ui-monospace, monospace";
    ctx.fillText(`#${p.id} ${p.shortName.split(" ")[0]}`, x + 12, y + 4);
    state.bubbleHits.push({ id: p.id, x, y, r: 16 });
  }
}

function renderMediaGallery(facts) {
  const media = facts?.media || [];
  if (!media.length) {
    els.heroMedia.removeAttribute("src");
    els.mediaCaption.textContent = "No downloaded media found";
    els.mediaCounter.textContent = "0 / 0";
    els.mediaSourceRepo.textContent = "GitHub";
    els.thumbStrip.innerHTML = "";
    return;
  }
  const idx = Math.min(state.mediaIdx, media.length - 1);
  const current = media[idx];

  els.heroMedia.src = current.local_path;
  els.heroMedia.alt = current.alt || "Official GitHub Visual Output";
  els.mediaCaption.textContent = current.alt || "Official Repository Output";
  els.mediaCounter.textContent = `${idx + 1} / ${media.length}`;
  els.mediaSourceRepo.textContent = current.source_repo;
  els.btnOpenRaw.href = current.source_url;

  if (!els.lightbox.classList.contains("hidden")) {
    els.lbImg.src = current.local_path;
    els.lbCaption.textContent = `${current.alt} — ${current.source_repo}`;
  }

  els.thumbStrip.innerHTML = "";
  media.forEach((m, i) => {
    const btn = document.createElement("button");
    btn.className = `thumb-btn ${i === idx ? "active" : ""}`;
    btn.innerHTML = `
      <img src="${m.local_path}" alt="${m.alt}" />
      <div style="overflow:hidden">
        <div class="thumb-meta">${m.alt || "Output " + (i + 1)}</div>
        <div class="thumb-repo">${m.source_repo.split("/")[1]}</div>
      </div>
    `;
    btn.addEventListener("click", () => {
      state.mediaIdx = i;
      renderMediaGallery(facts);
    });
    els.thumbStrip.appendChild(btn);
  });
}

function renderCodeExplorer(facts) {
  const samples = facts?.code_samples || [];
  const repos = facts?.repos || [];

  els.codeTabs.innerHTML = "";
  if (samples.length) {
    const idx = Math.min(state.codeIdx, samples.length - 1);
    const activeSample = samples[idx];
    els.codeFileBadge.textContent = `${activeSample.repo} · ${activeSample.path}`;
    els.codeViewer.textContent = activeSample.snippet;

    samples.forEach((s, i) => {
      const btn = document.createElement("button");
      btn.className = `code-tab ${i === idx ? "active" : ""}`;
      btn.textContent = `${s.repo.split("/")[1]}/${s.path.split("/").pop()}`;
      btn.addEventListener("click", () => {
        state.codeIdx = i;
        renderCodeExplorer(facts);
      });
      els.codeTabs.appendChild(btn);
    });

    const linkBtn = document.createElement("a");
    linkBtn.className = "code-tab";
    linkBtn.href = activeSample.url;
    linkBtn.target = "_blank";
    linkBtn.rel = "noopener noreferrer";
    linkBtn.textContent = "Open File on GitHub ->";
    els.codeTabs.appendChild(linkBtn);
  } else {
    els.codeFileBadge.textContent = "No code snippet";
    els.codeViewer.textContent = "// Inspect repository directly via GitHub links on the right.";
  }

  const allFiles = repos.flatMap((r) =>
    (r.tree_files_sample || []).slice(0, 6).map((f) => `${r.repo.split("/")[1]}: ${f}`)
  );
  els.treeFiles.innerHTML = allFiles
    .slice(0, 12)
    .map((f) => `<span class="tree-pill">${f}</span>`)
    .join("");
}

function renderInspector(p, facts) {
  els.simBadges.innerHTML = `
    <span class="tag">${p.category}</span>
    <span class="tag spark">${p.hwLabel}</span>
    <span class="tag rtx">Visibility Score: ${p.visibilityScore}/100</span>
  `;
  els.simTitle.textContent = p.title;
  els.simDesc.textContent = p.desc;
  els.hwNotes.textContent = HARDWARE_NOTES[p.id] || "";

  const ytQuery = encodeURIComponent(YOUTUBE_QUERIES[p.id] || p.shortName);
  els.btnYoutube.href = `https://www.youtube.com/results?search_query=${ytQuery}`;

  const repos = facts?.repos || [];
  const primary = repos[0] || {};
  const totalStars = repos.reduce((acc, r) => acc + (r.stars || 0), 0);

  const kpis = [
    { label: "Primary Repo Stars", value: primary.stars != null ? primary.stars.toLocaleString() : "N/A" },
    { label: "Combined Ecosystem Stars", value: totalStars ? totalStars.toLocaleString() : "N/A" },
    { label: "Primary Language", value: primary.language || "Python" },
    { label: "Default Branch", value: primary.branch || "main" }
  ];
  els.kpiGrid.innerHTML = kpis
    .map(
      (k) => `
      <div class="kpi-box">
        <div class="kpi-label">${k.label}</div>
        <div class="kpi-val">${k.value}</div>
      </div>`
    )
    .join("");

  els.pipelineFlow.innerHTML = p.pipeline
    .map((step, i) => `<div class="pipe-step"><span class="pipe-idx">${i + 1}</span><span>${step}</span></div>`)
    .join("");

  const metrics = [
    ["Visual Demo Impact", p.demoImpact],
    ["DGX Spark (aarch64) Fit", p.sparkFit],
    ["RTX Workstation Fit", p.rtxFit],
    ["Build Readiness", p.readinessScore]
  ];
  els.visibilityBreakdown.innerHTML = metrics
    .map(
      ([lbl, val]) => `
      <div>
        <div class="vis-metric-row"><span>${lbl}</span><strong>${val}/100</strong></div>
        <div class="rank-bar-bg"><div class="rank-bar-fill" style="width:${val}%"></div></div>
      </div>`
    )
    .join("");

  const videos = facts?.videos || [];
  const ytCardLink = `<a class="gh-link" href="https://www.youtube.com/results?search_query=${ytQuery}" target="_blank" rel="noopener noreferrer">YouTube: ${p.shortName} Official Demos<span>Search &rarr;</span></a>`;
  const repoVidLinks = videos
    .map((v, i) => {
      const name = v.split("/").pop().split("?")[0] || `Demo Asset ${i + 1}`;
      return `<a class="gh-link" href="${v}" target="_blank" rel="noopener noreferrer">Repo Video/GIF: ${name}<span>Open &rarr;</span></a>`;
    })
    .join("");
  els.videoLinks.innerHTML = ytCardLink + repoVidLinks;

  els.githubLinks.innerHTML = p.github
    .map(
      (g) => `
      <a class="gh-link" href="${g.url}" target="_blank" rel="noopener noreferrer">
        ${g.label}
        <span>GitHub &rarr;</span>
      </a>`
    )
    .join("");
}

function selectProject(id) {
  state.activeId = id;
  state.mediaIdx = 0;
  state.codeIdx = 0;
  const p = PROJECTS.find((item) => item.id === id) || PROJECTS[0];
  const facts = state.repoFacts[String(p.id)] || {};
  renderSidebar();
  renderQuadrantChart();
  renderMediaGallery(facts);
  renderCodeExplorer(facts);
  renderInspector(p, facts);
}

function openLightbox() {
  const facts = state.repoFacts[String(state.activeId)] || {};
  const media = facts.media || [];
  if (!media.length) return;
  const current = media[Math.min(state.mediaIdx, media.length - 1)];
  els.lbImg.src = current.local_path;
  els.lbCaption.textContent = `${current.alt} — ${current.source_repo}`;
  els.lightbox.classList.remove("hidden");
}

function stepMedia(delta) {
  const facts = state.repoFacts[String(state.activeId)] || {};
  const media = facts.media || [];
  if (!media.length) return;
  state.mediaIdx = (state.mediaIdx + delta + media.length) % media.length;
  renderMediaGallery(facts);
}

// Event Wiring
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.filter = btn.dataset.hw;
    renderSidebar();
  });
});

els.searchInput.addEventListener("input", () => {
  state.search = els.searchInput.value;
  renderSidebar();
});

els.btnCompare.addEventListener("click", () => {
  els.visibilityPanel.classList.toggle("hidden");
});

els.btnCloseMatrix.addEventListener("click", () => {
  els.visibilityPanel.classList.add("hidden");
});

els.btnCopyClone.addEventListener("click", () => {
  const p = PROJECTS.find((item) => item.id === state.activeId) || PROJECTS[0];
  const repoUrl = p.github[0]?.url;
  if (repoUrl) copyText(`git clone ${repoUrl}.git`, `Copied: git clone ${repoUrl}.git`);
});

els.btnCopyCode.addEventListener("click", () => {
  copyText(els.codeViewer.textContent, "Copied repository code snippet!");
});

els.heroMedia.addEventListener("click", openLightbox);
els.btnExpandMedia.addEventListener("click", openLightbox);
els.lbClose.addEventListener("click", () => els.lightbox.classList.add("hidden"));
els.lightbox.querySelector(".lightbox-backdrop").addEventListener("click", () => els.lightbox.classList.add("hidden"));
els.lbPrev.addEventListener("click", () => stepMedia(-1));
els.lbNext.addEventListener("click", () => stepMedia(1));

window.addEventListener("keydown", (e) => {
  if (document.activeElement === els.searchInput) return;
  if (!els.lightbox.classList.contains("hidden")) {
    if (e.key === "Escape") els.lightbox.classList.add("hidden");
    if (e.key === "ArrowLeft") stepMedia(-1);
    if (e.key === "ArrowRight") stepMedia(1);
    return;
  }
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    const list = getFilteredProjects();
    if (!list.length) return;
    const idx = list.findIndex((p) => p.id === state.activeId);
    const nextIdx = e.key === "ArrowDown" ? (idx + 1) % list.length : (idx - 1 + list.length) % list.length;
    selectProject(list[nextIdx].id);
  }
});

els.visibilityChart.addEventListener("click", (e) => {
  const rect = els.visibilityChart.getBoundingClientRect();
  const sx = ((e.clientX - rect.left) / rect.width) * els.visibilityChart.width;
  const sy = ((e.clientY - rect.top) / rect.height) * els.visibilityChart.height;
  for (const hit of state.bubbleHits) {
    if (Math.hypot(sx - hit.x, sy - hit.y) <= hit.r) {
      selectProject(hit.id);
      break;
    }
  }
});

async function init() {
  try {
    const resp = await fetch("repo_facts.json");
    state.repoFacts = await resp.json();
  } catch (err) {
    console.error("Failed to load repo_facts.json", err);
  }
  renderRankingList();
  selectProject(2);
}

init();
