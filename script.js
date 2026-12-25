/* =========================================================
   AJITH A G — PORTFOLIO DATA & INTERACTIVE ANIMATIONS
   Update your future Experience, Projects, and Skills below!
   ========================================================= */

const PORTFOLIO_DATA = {
  profile: {
    name: "Ajith A G",
    email: "ajithag.official016@gmail.com",
    github: "https://github.com/Ajith-A-G-016",
    linkedin: "https://www.linkedin.com/in/ajith-a-g/",
    resume:
      "https://docs.google.com/document/d/1VUndU6c0Z8XXFxdkYcMvJLucCABwoxCOqJmzT7zekQs/edit?usp=sharing",
  },

  /* Add new skills here anytime */
  skills: [
    {
      index: "01 / Language",
      name: "Python",
      tag: "Core Programming",
      icon: `
        <svg class="skill-svg" viewBox="0 0 64 64" fill="none">
          <path d="M31.6 8c-11.2 0-10.5 4.8-10.5 4.8v5h10.8v1.6H16.8S9.6 18.6 9.6 29.8c0 11.2 6.3 10.8 6.3 10.8h3.8v-5.2s-.2-6.3 6.2-6.3h10.7s6 .1 6-5.8V13.8S43.5 8 31.6 8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
          <circle cx="25.6" cy="14" r="1.8" fill="currentColor" />
          <path d="M32.4 56c11.2 0 10.5-4.8 10.5-4.8v-5H32.1v-1.6h15.1s7.2.8 7.2-10.4c0-11.2-6.3-10.8-6.3-10.8h-3.8v5.2s.2 6.3-6.2 6.3H27.4s-6-.1-6 5.8v9.5S20.5 56 32.4 56Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
          <circle cx="38.4" cy="50" r="1.8" fill="currentColor" />
        </svg>`,
    },
    {
      index: "02 / Language",
      name: "Java",
      tag: "Object-Oriented Development",
      icon: `
        <svg class="skill-svg" viewBox="0 0 64 64" fill="none">
          <path d="M18 30h24v12a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10V30Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
          <path d="M42 33h4a5 5 0 0 1 0 10h-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          <path d="M13 54h34" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          <path d="M25 24c0-4 4-4 4-8s-4-4-4-8" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          <path d="M35 24c0-4 4-4 4-8s-4-4-4-8" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>`,
    },
  ],

  /* Replace placeholder entries with real internships / roles later (top = older, bottom = current/next) */
  experience: [
    {
      index: "01",
      status: "Earlier Slot",
      title: "Previous Experience",
      organization: "Organization / Team Name",
      date: "Earlier",
      description:
        "This alternating timeline slot is ready for your earlier internship, research role, or engineering experience — including highlights, impact metrics, and technologies used.",
      tags: ["Placeholder", "Timeline Ready"],
      placeholder: true,
    },
    {
      index: "02",
      status: "Current / Next",
      title: "Current / Next Role",
      organization: "Organization / Team Name",
      date: "Present / Next",
      description:
        "Add your current or upcoming experience entry here by setting placeholder: false and supplying your role title, organization, date range, and bullet summary in script.js.",
      tags: ["Placeholder", "Easy to Update"],
      placeholder: true,
    },
  ],

  /* Replace placeholder entries with real projects later */
  projects: [
    {
      index: "Project 01",
      status: "Coming Soon",
      title: "Upcoming Build",
      summary: "Reserved slot for a featured software project, architecture notes, and repository link.",
      tags: ["Python / Java", "Case Study"],
      placeholder: true,
    },
    {
      index: "Project 02",
      status: "Coming Soon",
      title: "Upcoming Build",
      summary: "Reserved slot for an academic or personal engineering project with live preview details.",
      tags: ["Software Eng.", "Upcoming"],
      placeholder: true,
    },
    {
      index: "Project 03",
      status: "Coming Soon",
      title: "Upcoming Build",
      summary: "Reserved slot for a future full-stack, automation, or systems build.",
      tags: ["In Planning", "Upcoming"],
      placeholder: true,
    },
  ],
};

/* ---------- Dynamic Renderers ---------- */
function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;

  grid.innerHTML = PORTFOLIO_DATA.skills
    .map(
      (skill, i) => `
      <article class="skill-card spotlight-card tilt-card reveal" style="--d: ${i * 100}ms;">
        <div class="skill-card-content">
          <div class="skill-text">
            <span class="skill-num">${skill.index}</span>
            <h3 class="skill-name">${skill.name}</h3>
            <span class="skill-tag">${skill.tag}</span>
          </div>
          <div class="skill-icon-wrap" aria-hidden="true">${skill.icon}</div>
        </div>
        <span class="card-accent-bar" aria-hidden="true"></span>
      </article>`
    )
    .join("");
}

function renderExperience() {
  const container = document.getElementById("experienceTimeline");
  if (!container) return;

  const track = container.querySelector(".timeline-track");
  container.innerHTML = "";
  if (track) container.appendChild(track);

  PORTFOLIO_DATA.experience.forEach((exp, i) => {
    const isLeft = i % 2 === 0;
    const item = document.createElement("article");
    item.className = `timeline-item ${isLeft ? "is-left" : "is-right"} reveal`;
    item.dataset.revealSide = isLeft ? "left" : "right";

    const cardMarkup = `
      <div
        class="timeline-card spotlight-card ${exp.placeholder ? "timeline-card-placeholder" : ""}"
        ${exp.placeholder ? `role="button" tabindex="0" data-modal-type="experience" data-modal-index="${i}"` : ""}
      >
        <div class="timeline-card-head">
          <span class="timeline-index">Experience ${exp.index}</span>
          <span class="timeline-badge">${exp.status}</span>
        </div>
        <h3 class="timeline-org">${exp.title}</h3>
        <p class="timeline-role">${exp.organization}</p>
        ${
          exp.placeholder
            ? `
          <div class="placeholder-lines" aria-hidden="true">
            <span class="placeholder-line w-85"></span>
            <span class="placeholder-line w-68"></span>
            <span class="placeholder-line w-42"></span>
          </div>
          <span class="placeholder-cta">Preview slot details &#8599;</span>`
            : `
          <p class="timeline-role">${exp.description}</p>
          <div class="timeline-meta-row">
            ${exp.tags.map((t) => `<span class="meta-pill">${t}</span>`).join("")}
          </div>`
        }
        <span class="card-accent-bar" aria-hidden="true"></span>
      </div>`;

    const markerMarkup = `
      <div class="timeline-marker" aria-hidden="true">
        <span class="timeline-dot"></span>
      </div>`;

    const dateMarkup = `<div class="timeline-date">${exp.date}</div>`;

    item.innerHTML = isLeft
      ? cardMarkup + markerMarkup + dateMarkup
      : dateMarkup + markerMarkup + cardMarkup;

    container.appendChild(item);
  });
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  grid.innerHTML = PORTFOLIO_DATA.projects
    .map(
      (proj, i) => `
      <article
        class="project-card spotlight-card tilt-card reveal"
        style="--d: ${i * 100}ms;"
        role="button"
        tabindex="0"
        data-modal-type="project"
        data-modal-index="${i}"
      >
        <div class="project-wireframe" aria-hidden="true">
          <div class="wf-topbar">
            <span class="wf-dots"><span></span><span></span><span></span></span>
            <span class="wf-pill"></span>
          </div>
          <div class="wf-hero"></div>
          <div class="wf-row"><span></span><span></span><span></span></div>
        </div>
        <div class="project-info">
          <div class="project-head">
            <span class="project-num">${proj.index}</span>
            <span class="project-status">${proj.status}</span>
          </div>
          <h3 class="project-title">${proj.title}</h3>
          <p class="project-desc">${proj.summary}</p>
          <div class="project-footer">
            <span>${proj.placeholder ? "Preview Slot" : "View Details"}</span>
            <svg class="icon-arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25" />
            </svg>
          </div>
        </div>
        <span class="card-accent-bar" aria-hidden="true"></span>
      </article>`
    )
    .join("");
}

/* ---------- Header, Scroll Progress & Timeline Line Fill ---------- */
function setupScrollEffects() {
  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("scrollProgress");
  const timelines = document.querySelectorAll("[data-timeline]");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  let ticking = false;

  const update = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio})`;
    }
    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 24);
    }

    // Draw vertical timeline fill line smoothly based on viewport position
    const triggerY = window.innerHeight * 0.72;
    timelines.forEach((tl) => {
      const rect = tl.getBoundingClientRect();
      const fill = tl.querySelector(".timeline-fill");
      if (!fill) return;
      const progress = Math.min(1, Math.max(0, (triggerY - rect.top) / rect.height));
      fill.style.setProperty("--progress", progress.toFixed(4));
    });

    // Highlight active nav link (always lands on Contact at bottom of page)
    let activeId = "";
    const nearBottom =
      scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40;
    if (nearBottom) {
      activeId = "contact";
    } else {
      const probe = scrollY + window.innerHeight * 0.34;
      sections.forEach((sec) => {
        if (probe >= sec.offsetTop) activeId = sec.id;
      });
    }
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("is-active", href === `#${activeId}`);
    });

    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
}

/* ---------- Reveal Observer ---------- */
function setupRevealObserver() {
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -48px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ---------- Interactive Spotlight, Tilt, Magnetic Buttons & 3D Hero Parallax ---------- */
function setupPointerInteractions() {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!finePointer) return;

  // Radial spotlight tracking on cards
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // Gentle 3D tilt on skill & project cards
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  // Magnetic pull on primary pills
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
      el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });

  // Subtle custom cursor ring
  const cursor = document.getElementById("cursorRing");
  if (cursor) {
    let cx = 0;
    let cy = 0;
    let tx = 0;
    let ty = 0;
    let active = false;

    const animate = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      cursor.style.left = `${cx}px`;
      cursor.style.top = `${cy}px`;
      if (active) requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      cursor.classList.add("is-visible");
      if (!active) {
        active = true;
        cx = tx;
        cy = ty;
        requestAnimationFrame(animate);
      }
      const interactive = e.target.closest("a, button, [role='button']");
      cursor.classList.toggle("is-active", Boolean(interactive));
    });

    document.addEventListener("pointerleave", () => {
      cursor.classList.remove("is-visible");
    });
  }
}

/* ---------- Theme Toggle (Obsidian Dark <-> Warm Cream) ---------- */
function setupThemeToggle() {
  const toggle = document.getElementById("themeToggle");
  const root = document.documentElement;
  if (!toggle) return;

  try {
    const saved = localStorage.getItem("ajith-portfolio-theme-v2");
    if (saved === "cream" || saved === "dark") {
      root.setAttribute("data-theme", saved);
    }
  } catch {
    // ignore storage restrictions
  }

  toggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "cream" ? "dark" : "cream";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ajith-portfolio-theme-v2", next);
    } catch {
      // ignore storage restrictions
    }
    showToast(next === "cream" ? "Cream Gallery mode" : "Obsidian Dark mode");
  });
}

/* ---------- Mobile Drawer ---------- */
function setupMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggle || !drawer) return;

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu();
    } else {
      toggle.setAttribute("aria-expanded", "true");
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

/* ---------- Detail Modal for Experience / Project Slots ---------- */
function setupModal() {
  const modal = document.getElementById("detailModal");
  const closeBtn = document.getElementById("modalClose");
  const eyebrow = document.getElementById("modalEyebrow");
  const title = document.getElementById("modalTitle");
  const body = document.getElementById("modalBody");
  const tags = document.getElementById("modalTags");
  if (!modal || !closeBtn) return;

  let lastTrigger = null;

  const openModal = (type, index, trigger) => {
    const item =
      type === "experience"
        ? PORTFOLIO_DATA.experience[index]
        : PORTFOLIO_DATA.projects[index];
    if (!item) return;

    lastTrigger = trigger;
    eyebrow.textContent = type === "experience" ? `Experience ${item.index} · ${item.status}` : `${item.index} · ${item.status}`;
    title.textContent = item.title;
    body.textContent = type === "experience" ? item.description : item.summary;
    tags.innerHTML = item.tags.map((t) => `<span class="meta-pill">${t}</span>`).join("");

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (lastTrigger) lastTrigger.focus();
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-modal-type]");
    if (trigger) {
      openModal(trigger.dataset.modalType, Number(trigger.dataset.modalIndex), trigger);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
    const focused = document.activeElement;
    if ((e.key === "Enter" || e.key === " ") && focused && focused.matches("[data-modal-type]")) {
      e.preventDefault();
      openModal(focused.dataset.modalType, Number(focused.dataset.modalIndex), focused);
    }
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

/* ---------- Copy Email & Toast ---------- */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-show"), 2200);
}

function setupCopyEmail() {
  const btn = document.getElementById("copyEmailBtn");
  if (!btn) return;

  btn.addEventListener("click", async () => {
    const email = btn.dataset.email || PORTFOLIO_DATA.profile.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email copied to clipboard");
    } catch {
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      showToast("Email copied to clipboard");
    }
  });
}

/* ---------- Photorealistic 3D Satin-Black Interlocking Torus Sculpture (WebGL SDF) ---------- */
function initObsidianRings3D() {
  const canvas = document.getElementById("ringsCanvas");
  if (!canvas) return;

  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    powerPreference: "high-performance",
  });
  if (!gl) return;

  const vertSrc = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const fragSrc = `
    precision highp float;

    varying vec2 vUv;
    uniform vec2 uRes;
    uniform float uTime;
    uniform vec2 uPointer;
    uniform float uTheme; // 0.0 = dark, 1.0 = cream

    mat2 rot(float a) {
      float s = sin(a), c = cos(a);
      return mat2(c, -s, s, c);
    }

    // Smooth plump torus (for center & floating satellite rings)
    float sdTorus(vec3 p, vec2 t) {
      vec2 q = vec2(length(p.xz) - t.x, p.y);
      return length(q) - t.y;
    }

    // Chamfered / beveled band ring (for the two large nested thick rings)
    float sdFlatRing(vec3 p, float R, float halfW, float halfH, float bevel) {
      vec2 q = vec2(length(p.xz) - R, p.y);
      vec2 d = abs(q) - vec2(halfW - bevel, halfH - bevel);
      return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - bevel;
    }

    float mapScene(vec3 p) {
      float t = uTime;

      // Global gentle breathing sway + pointer-driven tilt (only active on hover over model)
      p.yz *= rot(uPointer.y * 0.42 + sin(t * 0.34) * 0.10);
      p.xz *= rot(uPointer.x * 0.56 + t * 0.22);

      // True nested gyroscope radii so NO rings ever intersect or slice each other:
      // Outer ring inner edge:  0.94 - 0.088 = 0.852
      // Inner ring outer edge:  0.71 + 0.080 = 0.790  (clearance = 0.062 everywhere!)
      // Center ring outer edge: 0.36 + 0.108 = 0.468  (clearance = 0.162 everywhere!)

      // 1. Outer large thick chamfered band
      vec3 pA = p;
      pA.xy *= rot(-0.68 + sin(t * 0.26) * 0.12);
      pA.yz *= rot(0.46 + cos(t * 0.22) * 0.10);
      pA.xz *= rot(t * 0.14);
      float ringA = sdFlatRing(pA, 0.94, 0.088, 0.098, 0.028);

      // 2. Inner large thick chamfered band (nested cleanly inside A)
      vec3 pB = p;
      pB.xy *= rot(0.76 + cos(t * 0.24) * 0.12);
      pB.yz *= rot(-0.62 + sin(t * 0.29) * 0.12);
      pB.xz *= rot(-t * 0.18);
      float ringB = sdFlatRing(pB, 0.71, 0.080, 0.092, 0.026);

      // 3. Central plump smooth torus (nested cleanly inside B)
      vec3 pC = p;
      pC.xy *= rot(0.54 - t * 0.26);
      pC.yz *= rot(1.06 + sin(t * 0.40) * 0.20);
      float ringC = sdTorus(pC, vec2(0.36, 0.108));

      // 4. Top-left small floating plump torus (clear outside ringA)
      vec3 pTL = p - vec3(-1.12, 0.86 + sin(t * 0.88) * 0.055, -0.04);
      pTL.xy *= rot(0.66 + t * 0.30);
      pTL.yz *= rot(0.96 + sin(t * 0.48) * 0.18);
      float ringTL = sdTorus(pTL, vec2(0.23, 0.072));

      // 5. Bottom-right small floating plump torus (clear outside ringA)
      vec3 pBR = p - vec3(1.08, -0.90 + cos(t * 0.82) * 0.055, 0.06);
      pBR.xy *= rot(-0.56 - t * 0.28);
      pBR.yz *= rot(1.16 + cos(t * 0.46) * 0.18);
      float ringBR = sdTorus(pBR, vec2(0.22, 0.070));

      float d = min(ringA, ringB);
      d = min(d, ringC);
      d = min(d, ringTL);
      d = min(d, ringBR);
      return d;
    }

    vec3 calcNormal(vec3 p) {
      const float e = 0.0010;
      return normalize(vec3(
        mapScene(p + vec3(e, 0.0, 0.0)) - mapScene(p - vec3(e, 0.0, 0.0)),
        mapScene(p + vec3(0.0, e, 0.0)) - mapScene(p - vec3(0.0, e, 0.0)),
        mapScene(p + vec3(0.0, 0.0, e)) - mapScene(p - vec3(0.0, 0.0, e))
      ));
    }

    float calcAO(vec3 p, vec3 n) {
      float occ = 0.0;
      float sca = 1.0;
      for (int i = 0; i < 6; i++) {
        float h = 0.025 + 0.085 * float(i);
        float d = mapScene(p + h * n);
        occ += (h - d) * sca;
        sca *= 0.70;
      }
      return clamp(1.0 - 1.85 * occ, 0.08, 1.0);
    }

    // Soft studio cast shadow for natural interlocking depth
    float calcSoftShadow(vec3 ro, vec3 rd) {
      float res = 1.0;
      float t = 0.04;
      for (int i = 0; i < 20; i++) {
        float h = mapScene(ro + rd * t);
        if (h < 0.001) return 0.18;
        res = min(res, 7.5 * h / t);
        t += clamp(h, 0.03, 0.22);
        if (t > 2.8) break;
      }
      return clamp(res, 0.18, 1.0);
    }

    // Smooth virtual studio softbox environment reflection (silky anodized obsidian)
    vec3 studioEnv(vec3 r) {
      float boxTop = smoothstep(0.18, 0.88, dot(r, normalize(vec3(0.45, 0.82, 0.35))));
      float boxLeft = smoothstep(0.32, 0.94, dot(r, normalize(vec3(-0.78, 0.42, 0.46))));
      float boxRight = smoothstep(0.38, 0.95, dot(r, normalize(vec3(0.84, 0.14, 0.52))));
      float boxRim = smoothstep(0.28, 0.92, dot(r, normalize(vec3(-0.20, -0.78, -0.58))));
      float horizon = smoothstep(-0.25, 0.55, r.y) * 0.08;
      float intensity = boxTop * 0.62 + boxLeft * 0.38 + boxRight * 0.34 + boxRim * 0.26 + horizon;
      return vec3(0.97, 0.955, 0.935) * intensity;
    }

    vec3 shadeStudio(vec3 p, vec3 n, vec3 v) {
      float ao = calcAO(p, n);
      vec3 r = reflect(-v, n);
      float ndotv = clamp(dot(n, v), 0.0, 1.0);
      float fresnel = pow(1.0 - ndotv, 4.2);

      vec3 lKey = normalize(vec3(0.54, 0.80, 0.52));
      vec3 lFill = normalize(vec3(-0.72, 0.32, 0.54));
      float sh = calcSoftShadow(p + n * 0.012, lKey);

      float diffKey = max(dot(n, lKey), 0.0) * sh;
      float diffFill = max(dot(n, lFill), 0.0);

      // Broad satin specular + subtle silky edge sheen
      float specBroad = pow(max(dot(n, normalize(lKey + v)), 0.0), 18.0) * sh;
      float specCrisp = pow(max(dot(n, normalize(lKey + v)), 0.0), 76.0) * sh;
      float specFill = pow(max(dot(n, normalize(lFill + v)), 0.0), 22.0);

      vec3 env = studioEnv(r);

      // uTheme = 1.0 (Light/Cream mode): velvety satin-black obsidian rings
      vec3 darkAlbedo = vec3(0.024, 0.023, 0.022);
      vec3 blackCol = darkAlbedo * (0.28 + 1.05 * diffKey + 0.42 * diffFill) * ao;
      blackCol += env * mix(0.14, 0.88, fresnel) * (0.48 + 0.52 * ao);
      blackCol += vec3(0.96, 0.95, 0.93) * (specBroad * 0.14 + specCrisp * 0.32 + specFill * 0.09) * ao;
      blackCol += vec3(0.95, 0.94, 0.92) * fresnel * 0.10 * (0.35 + 0.65 * ao);

      // uTheme = 0.0 (Dark mode): silky satin porcelain-white / warm ivory rings
      vec3 lightAlbedo = vec3(0.76, 0.74, 0.71);
      vec3 whiteCol = lightAlbedo * (0.24 + 0.82 * diffKey + 0.28 * diffFill) * mix(0.28, 1.0, ao);
      whiteCol += env * mix(0.08, 0.34, fresnel) * (0.45 + 0.55 * ao);
      whiteCol += vec3(1.0, 0.99, 0.97) * (specBroad * 0.12 + specCrisp * 0.28 + specFill * 0.06) * ao;
      whiteCol += vec3(1.0, 0.99, 0.97) * fresnel * 0.20 * (0.45 + 0.55 * ao);

      vec3 col = mix(whiteCol, blackCol, uTheme);

      // Soft photographic ACES-like tone curve
      col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
      col = pow(clamp(col, 0.0, 1.0), vec3(0.92));
      return col;
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
      // Larger presence while keeping ALL 5 rings 100% unclipped at every rotation angle
      vec3 ro = vec3(0.0, 0.0, 5.40);
      vec3 rd = normalize(vec3(uv * 1.18, -1.55));

      float t = 0.0;
      float hit = 0.0;
      float minDist = 1e5;
      float bestT = 0.0;

      for (int i = 0; i < 112; i++) {
        vec3 p = ro + rd * t;
        float d = mapScene(p);
        if (d < minDist) {
          minDist = d;
          bestT = t;
        }
        if (d < 0.0010) {
          hit = 1.0;
          break;
        }
        t += d * 0.85;
        if (t > 12.0) break;
      }

      if (hit > 0.5) {
        vec3 p = ro + rd * t;
        vec3 n = calcNormal(p);
        vec3 col = shadeStudio(p, n, -rd);
        gl_FragColor = vec4(col, 1.0);
      } else {
        // Razor-crisp narrow anti-aliased edge (no blurry halo)
        float edge = 1.0 - smoothstep(0.0, 0.0042, minDist);
        if (edge > 0.01) {
          vec3 p = ro + rd * bestT;
          vec3 n = calcNormal(p);
          vec3 col = shadeStudio(p, n, -rd);
          gl_FragColor = vec4(col * edge, edge);
        } else {
          gl_FragColor = vec4(0.0);
        }
      }
    }
  `;

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error("WebGL shader error:", gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };

  const vs = compile(gl.VERTEX_SHADER, vertSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );

  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, "uRes");
  const uTime = gl.getUniformLocation(prog, "uTime");
  const uPointer = gl.getUniformLocation(prog, "uPointer");
  const uTheme = gl.getUniformLocation(prog, "uTheme");

  let targetX = 0;
  let targetY = 0;
  let ptrX = 0;
  let ptrY = 0;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  };

  resize();
  window.addEventListener("resize", resize);

  const stage = document.getElementById("sculptureStage") || canvas;

  stage.addEventListener(
    "pointermove",
    (e) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2.0;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2.0;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    },
    { passive: true }
  );

  stage.addEventListener(
    "pointerleave",
    () => {
      targetX = 0;
      targetY = 0;
    },
    { passive: true }
  );

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = performance.now();

  const render = (now) => {
    resize();
    ptrX += (targetX - ptrX) * 0.06;
    ptrY += (targetY - ptrY) * 0.06;

    const elapsed = reducedMotion ? 0.6 : (now - start) * 0.001 + 0.6;
    const isCream = document.documentElement.getAttribute("data-theme") === "cream" ? 1.0 : 0.0;

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, elapsed);
    gl.uniform2f(uPointer, ptrX, ptrY);
    gl.uniform1f(uTheme, isCream);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    if (!reducedMotion) {
      requestAnimationFrame(render);
    }
  };

  requestAnimationFrame(render);
}

/* ---------- Initialize ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderSkills();
  renderExperience();
  renderProjects();
  setupScrollEffects();
  setupRevealObserver();
  setupPointerInteractions();
  initObsidianRings3D();
  setupThemeToggle();
  setupMobileMenu();
  setupModal();
  setupCopyEmail();
});
