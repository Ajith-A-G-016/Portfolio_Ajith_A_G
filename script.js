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

  /* Replace placeholder entries with real internships / roles later */
  experience: [
    {
      index: "01",
      status: "Upcoming Slot",
      title: "Upcoming Role",
      organization: "Organization / Team Name",
      date: "TBD",
      description:
        "This alternating timeline slot is ready for your first internship, research role, or engineering experience — including highlights, impact metrics, and technologies used.",
      tags: ["Placeholder", "Timeline Ready"],
      placeholder: true,
    },
    {
      index: "02",
      status: "Coming Soon",
      title: "Future Experience",
      organization: "Organization / Team Name",
      date: "TBD",
      description:
        "Add your next experience entry here by setting placeholder: false and supplying your role title, organization, date range, and bullet summary in script.js.",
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

    // Highlight active nav link
    let activeId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (scrollY >= top) activeId = sec.id;
    });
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

  // Subtle parallax on 3D hero ring sculpture
  const sculpture = document.querySelector(".sculpture-core");
  const hero = document.querySelector(".hero");
  if (sculpture && hero) {
    hero.addEventListener("pointermove", (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      sculpture.style.setProperty("--rx", `${(18 - y * 14).toFixed(2)}deg`);
      sculpture.style.setProperty("--ry", `${(-22 + x * 18).toFixed(2)}deg`);
    });
    hero.addEventListener("pointerleave", () => {
      sculpture.style.setProperty("--rx", "18deg");
      sculpture.style.setProperty("--ry", "-22deg");
    });
  }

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
    const saved = localStorage.getItem("ajith-portfolio-theme");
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
      localStorage.setItem("ajith-portfolio-theme", next);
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

/* ---------- Initialize ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderSkills();
  renderExperience();
  renderProjects();
  setupScrollEffects();
  setupRevealObserver();
  setupPointerInteractions();
  setupThemeToggle();
  setupMobileMenu();
  setupModal();
  setupCopyEmail();
});
