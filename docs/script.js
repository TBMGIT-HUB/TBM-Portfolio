const DEFAULT_REPO = "TBMGIT-HUB/TBM-Portfolio";
const PAGES = ["profile", "mechanical", "hardware", "software"];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- PAGE NAVIGATION & DYNAMIC THEME ---------- */
function setPage(name, push = true) {
  if (!PAGES.includes(name)) name = "profile";
  document.body.dataset.theme = name;

  $$(".page").forEach(p => p.classList.toggle("active", p.id === name));
  $$(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === name));

  if (push) history.replaceState(null, "", "#" + name);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

$$(".nav-btn").forEach(btn =>
  btn.addEventListener("click", () => setPage(btn.dataset.tab))
);

$$("[data-goto]").forEach(btn =>
  btn.addEventListener("click", () => setPage(btn.dataset.goto))
);

$$("[data-nav]").forEach(link =>
  link.addEventListener("click", e => {
    e.preventDefault();
    setPage(link.dataset.nav);
  })
);

addEventListener("hashchange", () => setPage(location.hash.slice(1), false));

/* ---------- CENTERED PORTRAIT + EXPANDABLE CV DRAWER ---------- */
const showcase = $("#showcase");
const cvToggle = $("#cv-toggle");
const cvClose = $("#cv-close");
const cvDrawer = $("#cv-drawer");
const footerCvBtn = $("#footer-cv-btn");

function setCvOpen(open) {
  showcase.classList.toggle("cv-open", open);
  cvToggle.setAttribute("aria-expanded", String(open));
  cvDrawer.setAttribute("aria-hidden", String(!open));
}

cvToggle.addEventListener("click", () => {
  setCvOpen(!showcase.classList.contains("cv-open"));
});

cvClose.addEventListener("click", () => setCvOpen(false));

footerCvBtn.addEventListener("click", () => {
  setPage("profile");
  setCvOpen(true);
});

/* ---------- CV PDF DETECTION ---------- */
fetch("assets/cv.pdf", { method: "HEAD" })
  .then(r => {
    if (r.ok) {
      $("#cv-pdf-note").textContent = "PDF attached (assets/cv.pdf)";
    } else {
      $("#cv-pdf-note").textContent = "CV PDF coming soon";
      $("#cv-pdf-link").addEventListener("click", e => {
        e.preventDefault();
        $("#cv-pdf-note").textContent = "CV PDF will be added soon (docs/assets/cv.pdf).";
      });
    }
  })
  .catch(() => {});

/* ---------- GITHUB LIVE FILE BROWSER FOR EACH PROJECT ---------- */
const fmtBytes = n =>
  n > 1e6 ? (n / 1e6).toFixed(1) + " MB" :
  n > 1e3 ? Math.round(n / 1e3) + " KB" :
  n + " B";

async function loadFolder(drawer) {
  const repo = drawer.dataset.repoOverride || DEFAULT_REPO;
  const path = drawer.dataset.repoPath || "";
  const listEl = drawer.querySelector(".drawer-list");
  const countEl = drawer.querySelector(".drawer-count");

  listEl.innerHTML = `<li><a href="https://github.com/${repo}/tree/main/${encodeURI(path)}" target="_blank" rel="noopener"><span>Loading files from GitHub…</span><small>↗</small></a></li>`;

  try {
    const url = `https://api.github.com/repos/${repo}/contents/${encodeURI(path)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("GitHub API unavailable");
    const items = (await res.json()).filter(i => i.name !== ".gitkeep");
    countEl.textContent = `${items.length} item${items.length === 1 ? "" : "s"}`;

    if (!items.length) {
      listEl.innerHTML = `<li><a href="https://github.com/${repo}/tree/main/${encodeURI(path)}" target="_blank" rel="noopener"><span>View folder on GitHub</span><small>↗</small></a></li>`;
      return;
    }

    listEl.innerHTML = items.map(item => {
      const icon = item.type === "dir" ? "📁" : "📄";
      const meta = item.type === "dir" ? "dir" : fmtBytes(item.size);
      return `<li><a href="${item.html_url}" target="_blank" rel="noopener"><span>${icon} ${item.name}</span><small>${meta}</small></a></li>`;
    }).join("");
  } catch {
    countEl.textContent = "GitHub";
    listEl.innerHTML = `<li><a href="https://github.com/${repo}/tree/main/${encodeURI(path)}" target="_blank" rel="noopener"><span>Browse ${path || repo} on GitHub</span><small>↗</small></a></li>`;
  }
}

$$(".file-drawer").forEach(drawer => {
  const repo = drawer.dataset.repoOverride || DEFAULT_REPO;
  const path = drawer.dataset.repoPath || "";
  drawer.innerHTML = `
    <button type="button" class="drawer-btn" aria-expanded="false">
      <span>📂 Inspect Repository Files</span>
      <span class="drawer-count">Open ▾</span>
    </button>
    <div class="drawer-body">
      <div>
        <ul class="drawer-list">
          <li><a href="https://github.com/${repo}/tree/main/${encodeURI(path)}" target="_blank" rel="noopener"><span>Open on GitHub</span><small>↗</small></a></li>
        </ul>
      </div>
    </div>
  `;

  const btn = drawer.querySelector(".drawer-btn");
  let loaded = false;
  btn.addEventListener("click", () => {
    const open = drawer.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
    if (open && !loaded) {
      loaded = true;
      loadFolder(drawer);
    }
  });
});

setPage(location.hash.slice(1) || "profile", false);
