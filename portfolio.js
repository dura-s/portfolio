"use strict";
/* ==========================================================================
   DURETI SIRAJ — PORTFOLIO INTERACTIONS & GITHUB LIVE SYNC
   ========================================================================== */
const GITHUB_USERNAME = "dura-s";
const THEME_KEY = "ds-portfolio-theme";
const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
// --------------------------------------------------------------------------
// 1. CURATED GITHUB PROJECTS (with optional screenshot paths & live sync)
// --------------------------------------------------------------------------
const PROJECTS = [
    {
        id: "buusaa-gonofaa",
        repoName: "Buusaa-Gonofaa",
        name: "Buusaa-Gonofaa",
        description: "Digital microfinance and Gadaa cooperative solidarity platform for Buusaa Gonofaa Oromiyaa (Adama Branch), supporting trilingual access and member contribution tracking.",
        language: "TypeScript",
        tags: ["Next.js / TS", "Firebase", "Trilingual", "FinTech"],
        githubUrl: "https://github.com/dura-s/Buusaa-Gonofaa",
        demoUrl: "https://buusaa-gonofaa.vercel.app",
        previewImage: "assets/buusaa-gonofaa.png",
        previewIcons: ["ri-translate-2", "ri-shield-check-line", "ri-database-2-line"],
        featured: true,
        details: [
            "Trilingual interface supporting Afaan Oromoo, Amharic, and English with live switcher",
            "Savings accounts, agricultural credit, and weather-indexed crop insurance workflows",
            "Contribution deposit recording backed by Firebase Firestore and branch contact portal",
        ],
    },
    {
        id: "nova",
        repoName: "NOVA",
        name: "NOVA Smart Learning",
        description: "Smart learning web platform uniting teachers and students with role-based access, AI-powered group chat, class schedules, and live-stream classrooms.",
        language: "TypeScript",
        tags: ["TypeScript", "AI Chatbot", "Role-Based UX", "EdTech"],
        githubUrl: "https://github.com/dura-s/NOVA",
        demoUrl: "https://nova-peach-mu.vercel.app",
        previewImage: "assets/nova.png",
        previewIcons: ["ri-graduation-cap-line", "ri-robot-2-line", "ri-live-line"],
        featured: true,
        details: [
            "Dedicated role-based workspaces for teachers and students",
            "Interactive group chat integrated with an AI learning assistant",
            "Class scheduling, announcements, and live-stream session support",
        ],
    },
    {
        id: "currency-app",
        repoName: "currency-app",
        name: "Currency Converter",
        description: "Real-time React currency converter transforming values across USD, EUR, GBP, and JPY — built for the freeCodeCamp Front-End Development Libraries certification.",
        language: "JavaScript",
        tags: ["React", "JavaScript", "freeCodeCamp", "Real-Time"],
        githubUrl: "https://github.com/dura-s/currency-app",
        previewImage: "assets/currency-app.png",
        previewIcons: ["ri-exchange-dollar-line", "ri-reactjs-line", "ri-line-chart-line"],
        stars: 1,
        details: [
            "Instant two-way conversion across major global currencies (USD, EUR, GBP, JPY)",
            "Clean state management and responsive interactive controls in React",
            "Completed as a certified freeCodeCamp Front-End Development Libraries build",
        ],
    },
    {
        id: "music-cart",
        repoName: "Music-Shopping-Cart-Page",
        name: "Music Shopping Cart UI",
        description: "Responsive music e-commerce shopping cart interface crafted with Tailwind CSS, featuring interactive product cards, quantity updates, and live order summaries.",
        language: "HTML / CSS",
        tags: ["Tailwind CSS", "Responsive UI", "E-Commerce"],
        githubUrl: "https://github.com/dura-s/Music-Shopping-Cart-Page",
        previewImage: "assets/music-cart.png",
        previewIcons: ["ri-music-2-line", "ri-shopping-cart-2-line", "ri-layout-grid-line"],
        details: [
            "Product cards with title, unit pricing, quantity controls, and item removal",
            "Sticky order summary card calculating totals and checkout flow",
            "Adaptive layout stacking cleanly on mobile and expanding on desktop",
        ],
    },
    {
        id: "math-toolkit",
        repoName: "math-toolkit",
        name: "Math Toolkit",
        description: "Modular TypeScript & JavaScript mathematical utility library designed for clean, predictable calculations and algorithmic problem-solving.",
        language: "TypeScript",
        tags: ["TypeScript", "Utilities", "Algorithms"],
        githubUrl: "https://github.com/dura-s/math-toolkit",
        previewImage: "assets/math-toolkit.png",
        previewIcons: ["ri-functions", "ri-code-s-slash-line", "ri-cpu-line"],
        details: [
            "Typed helper functions written in TypeScript with clean module exports",
            "Built for reusability across web utilities and academic coursework",
        ],
    },
    {
        id: "women-security",
        repoName: "women-security",
        name: "Women Security",
        description: "Purpose-driven TypeScript web application focused on women’s safety, rapid navigation, and accessible emergency awareness.",
        language: "TypeScript",
        tags: ["TypeScript", "Safety Tech", "Accessible UX"],
        githubUrl: "https://github.com/dura-s/women-security",
        demoUrl: "https://dura-s.github.io/women-security/",
        previewImage: "assets/women-security.png",
        previewIcons: ["ri-shield-user-line", "ri-alarm-warning-line", "ri-compass-3-line"],
        details: [
            "Mission-driven UX prioritizing clarity under urgent scenarios",
            "Simple navigation flow built with TypeScript",
        ],
    },
    {
        id: "dorm-maintenance",
        repoName: "Dorm-Maintenace",
        name: "Dorm Maintenance Portal",
        description: "Campus dormitory maintenance interface enabling students to submit issue tickets and track repair progress cleanly.",
        language: "HTML / CSS",
        tags: ["CSS3", "JavaScript", "Campus UX"],
        githubUrl: "https://github.com/dura-s/Dorm-Maintenace",
        demoUrl: "https://dura-s.github.io/Dorm-Maintenace/",
        previewImage: "assets/dorm-maintenance.png",
        previewIcons: ["ri-tools-line", "ri-home-gear-line", "ri-checkbox-circle-line"],
        details: [
            "Streamlined request submission and maintenance status cards",
            "Consistent visual hierarchy built with semantic HTML, CSS, and JavaScript",
        ],
    },
];
// --------------------------------------------------------------------------
// 2. THEME CONTROLLER (Obsidian Black & Gold <-> Porcelain White & Pink)
// --------------------------------------------------------------------------
const root = document.documentElement;
const themeToggleBtn = document.querySelector("#theme-toggle");
const themeLabel = document.querySelector("#theme-label");
function applyTheme(theme) {
    const isLight = theme === "light";
    root.classList.toggle("theme-light", isLight);
    localStorage.setItem(THEME_KEY, theme);
    if (themeToggleBtn) {
        themeToggleBtn.setAttribute("aria-pressed", String(isLight));
    }
    if (themeLabel) {
        themeLabel.textContent = isLight ? "White & Pink" : "Black & Gold";
    }
}
function initTheme() {
    const paramTheme = new URLSearchParams(window.location.search).get("theme");
    if (paramTheme === "light" || paramTheme === "dark") {
        applyTheme(paramTheme);
        return;
    }
    const stored = localStorage.getItem(THEME_KEY);
    applyTheme(stored === "light" ? "light" : "dark");
}
themeToggleBtn?.addEventListener("click", () => {
    const next = root.classList.contains("theme-light") ? "dark" : "light";
    applyTheme(next);
});
initTheme();
// --------------------------------------------------------------------------
// 3. NAVIGATION, MOBILE DRAWER & SCROLL PROGRESS
// --------------------------------------------------------------------------
const navLinks = document.querySelectorAll("header .nav a[data-section]");
const railDots = document.querySelectorAll(".section-rail a[data-rail]");
const scrollProgress = document.querySelector("#scroll-progress");
const mobileToggle = document.querySelector("#mobile-menu-toggle");
const mobileDrawer = document.querySelector("#mobile-drawer");
function setMobileDrawer(open) {
    if (!mobileToggle || !mobileDrawer)
        return;
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileToggle.setAttribute("aria-expanded", String(open));
}
mobileToggle?.addEventListener("click", () => {
    const isOpen = mobileDrawer?.classList.contains("open") ?? false;
    setMobileDrawer(!isOpen);
});
document.querySelectorAll("a[data-section], a[data-rail]").forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
        const targetId = anchor.dataset.section || anchor.dataset.rail;
        if (!targetId)
            return;
        const target = document.getElementById(targetId);
        if (!target)
            return;
        event.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
        setMobileDrawer(false);
    });
});
function updateScrollProgress() {
    if (!scrollProgress)
        return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
    scrollProgress.style.width = `${pct.toFixed(2)}%`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();
// Highlight active section in header nav & floating rail
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting)
            return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.section === id);
        });
        railDots.forEach((dot) => {
            dot.classList.toggle("active", dot.dataset.rail === id);
        });
    });
}, { threshold: 0.32 });
sections.forEach((sec) => sectionObserver.observe(sec));
// --------------------------------------------------------------------------
// 4. SCROLL REVEAL & COUNTER ANIMATION (0 -> target)
// --------------------------------------------------------------------------
const counterAnimations = new WeakMap();
function animateCounter(el, target, suffix = "", duration = 1300, startFrom = 0) {
    const prevRaf = counterAnimations.get(el);
    if (prevRaf !== undefined) {
        window.cancelAnimationFrame(prevRaf);
    }
    if (prefersReducedMotion || target <= 0) {
        el.textContent = `${target}${suffix}`;
        el.dataset.animated = "true";
        return;
    }
    el.dataset.animated = "true";
    el.classList.remove("counter-pop");
    el.classList.add("counting");
    const startTime = performance.now();
    const delta = target - startFrom;
    const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        // Ease-out quartic for a snappy start and smooth luxury landing
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(startFrom + delta * eased);
        el.textContent = `${current}${suffix}`;
        if (progress < 1) {
            counterAnimations.set(el, window.requestAnimationFrame(step));
        }
        else {
            el.textContent = `${target}${suffix}`;
            el.classList.remove("counting");
            el.classList.add("counter-pop");
            counterAnimations.delete(el);
        }
    };
    counterAnimations.set(el, window.requestAnimationFrame(step));
}
function triggerCounterElement(el, fromZero = true) {
    const target = Number(el.dataset.count ?? "0");
    const suffix = el.dataset.suffix ?? "";
    const duration = Number(el.dataset.duration ?? "1300");
    const currentVal = parseInt(el.textContent || "0", 10) || 0;
    animateCounter(el, target, suffix, duration, fromZero ? 0 : currentVal);
}
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting)
            return;
        const el = entry.target;
        triggerCounterElement(el, true);
        counterObserver.unobserve(el);
    });
}, { threshold: 0.2 });
function initCounters() {
    const viewportLimit = window.innerHeight * 0.98;
    document.querySelectorAll("[data-count]").forEach((el, idx) => {
        if (prefersReducedMotion) {
            triggerCounterElement(el, true);
            return;
        }
        const inHero = Boolean(el.closest("#home"));
        const rect = el.getBoundingClientRect();
        if (inHero || rect.top < viewportLimit) {
            window.setTimeout(() => triggerCounterElement(el, true), 160 + idx * 90);
        }
        else {
            el.textContent = `0${el.dataset.suffix ?? ""}`;
            counterObserver.observe(el);
        }
    });
}
initCounters();
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting)
            return;
        const el = entry.target;
        el.classList.add("is-visible");
        revealObserver.unobserve(el);
    });
}, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
function observeReveals(container = document) {
    const viewportLimit = window.innerHeight * 0.98;
    container.querySelectorAll("[data-reveal]").forEach((el, idx) => {
        if (el.classList.contains("is-visible"))
            return;
        const inHero = Boolean(el.closest("#home"));
        const rect = el.getBoundingClientRect();
        if (inHero || rect.top < viewportLimit) {
            el.classList.add("is-visible");
            return;
        }
        el.style.transitionDelay = `${Math.min((idx % 6) * 60, 260)}ms`;
        revealObserver.observe(el);
    });
}
observeReveals();
window.addEventListener("scroll", () => {
    const limit = window.innerHeight * 0.96;
    document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => {
        if (el.getBoundingClientRect().top < limit) {
            el.classList.add("is-visible");
            revealObserver.unobserve(el);
        }
    });
    document.querySelectorAll("[data-count]:not([data-animated='true'])").forEach((el) => {
        if (el.getBoundingClientRect().top < limit) {
            triggerCounterElement(el, true);
            counterObserver.unobserve(el);
        }
    });
}, { passive: true });
// --------------------------------------------------------------------------
// 5. KINETIC HERO ROLE ROTATOR
// --------------------------------------------------------------------------
const roleRotator = document.querySelector("#role-rotator");
const ROLES = [
    "Frontend Developer",
    "UI/UX Designer",
    "TypeScript Builder",
    "Full-Stack Explorer",
];
if (roleRotator && !prefersReducedMotion) {
    let roleIndex = 0;
    window.setInterval(() => {
        roleRotator.classList.add("switching");
        window.setTimeout(() => {
            roleIndex = (roleIndex + 1) % ROLES.length;
            roleRotator.textContent = ROLES[roleIndex];
            roleRotator.classList.remove("switching");
        }, 240);
    }, 3000);
}
// --------------------------------------------------------------------------
// 6. CURSOR HALO, SPOTLIGHT & 3D TILT INTERACTIONS
// --------------------------------------------------------------------------
const cursorHalo = document.querySelector("#cursor-halo");
const portraitStage = document.querySelector("#portrait-stage");
const hasFinePointer = window.matchMedia?.("(pointer: fine)").matches ?? false;
if (hasFinePointer && !prefersReducedMotion) {
    document.addEventListener("mousemove", (e) => {
        if (cursorHalo) {
            cursorHalo.style.opacity = "0.85";
            cursorHalo.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
            const interactive = e.target?.closest("a, button, .project-card, .design-tab");
            cursorHalo.classList.toggle("active", Boolean(interactive));
        }
        if (portraitStage) {
            const rect = portraitStage.getBoundingClientRect();
            if (rect.bottom > 0 && rect.top < window.innerHeight) {
                const dx = (e.clientX - (rect.left + rect.width / 2)) / window.innerWidth;
                const dy = (e.clientY - (rect.top + rect.height / 2)) / window.innerHeight;
                portraitStage.style.transform = `rotateY(${(dx * 14).toFixed(2)}deg) rotateX(${(-dy * 14).toFixed(2)}deg)`;
            }
        }
    });
    document.addEventListener("mouseleave", () => {
        if (cursorHalo)
            cursorHalo.style.opacity = "0";
    });
}
function attachCardInteractions(card, enableTilt = false) {
    if (!hasFinePointer || prefersReducedMotion)
        return;
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
        if (enableTilt) {
            const rx = ((y / rect.height) - 0.5) * -7;
            const ry = ((x / rect.width) - 0.5) * 7;
            card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        }
    });
    card.addEventListener("mouseleave", () => {
        if (enableTilt) {
            card.style.transform = "";
        }
    });
}
document.querySelectorAll(".glass-card").forEach((card) => attachCardInteractions(card, false));
// --------------------------------------------------------------------------
// 7. AMBIENT CONSTELLATION CANVAS (reacts dynamically to Gold / Pink themes)
// --------------------------------------------------------------------------
function initAmbientCanvas() {
    const canvas = document.querySelector("#ambient-canvas");
    if (!canvas || prefersReducedMotion)
        return;
    const ctx = canvas.getContext("2d");
    if (!ctx)
        return;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999 };
    let particles = [];
    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const targetCount = Math.min(58, Math.max(24, Math.floor((width * height) / 26000)));
        particles = Array.from({ length: targetCount }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.38,
            vy: (Math.random() - 0.5) * 0.38,
            size: Math.random() * 2.1 + 0.8,
            alpha: Math.random() * 0.55 + 0.25,
            secondary: Math.random() > 0.55,
        }));
    }
    window.addEventListener("resize", resize);
    if (hasFinePointer) {
        window.addEventListener("mousemove", (e) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
        });
    }
    resize();
    function frame() {
        const styles = getComputedStyle(root);
        const primaryRgb = styles.getPropertyValue("--canvas-rgb").trim() || "229, 184, 66";
        const secondaryRgb = styles.getPropertyValue("--canvas-secondary-rgb").trim() || "251, 226, 148";
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > width)
                p.vx *= -1;
            if (p.y < 0 || p.y > height)
                p.vy *= -1;
            const dxMouse = pointer.x - p.x;
            const dyMouse = pointer.y - p.y;
            const distMouse = Math.hypot(dxMouse, dyMouse);
            if (distMouse < 130 && distMouse > 1) {
                p.x -= (dxMouse / distMouse) * 0.35;
                p.y -= (dyMouse / distMouse) * 0.35;
            }
            const rgb = p.secondary ? secondaryRgb : primaryRgb;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
            ctx.fill();
            for (let j = i + 1; j < particles.length; j++) {
                const q = particles[j];
                const dist = Math.hypot(p.x - q.x, p.y - q.y);
                if (dist < 115) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.strokeStyle = `rgba(${primaryRgb}, ${(1 - dist / 115) * 0.14})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }
        window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
}
initAmbientCanvas();
// --------------------------------------------------------------------------
// 8. PROJECTS RENDERER, SEARCH, FILTERS & CASE STUDY MODAL
// --------------------------------------------------------------------------
const projectGrid = document.querySelector("#project-grid");
const projectEmpty = document.querySelector("#project-empty");
const projectSearch = document.querySelector("#project-search");
const projectFilters = document.querySelector("#project-filters");
const modal = document.querySelector("#project-modal");
const modalPreview = document.querySelector("#modal-preview");
const modalTitle = document.querySelector("#modal-title");
const modalBadge = document.querySelector("#modal-badge");
const modalDesc = document.querySelector("#modal-desc");
const modalTags = document.querySelector("#modal-tags");
const modalHighlights = document.querySelector("#modal-highlights");
const modalLinks = document.querySelector("#modal-links");
let activeFilter = "All";
let searchQuery = "";
function createEl(tag, className) {
    const el = document.createElement(tag);
    if (className)
        el.className = className;
    return el;
}
function buildPreviewElement(project) {
    const wrap = createEl("div", "project-preview");
    const renderMockup = () => {
        wrap.innerHTML = "";
        const chrome = createEl("div", "mockup-chrome");
        const dots = createEl("div", "mockup-dots");
        dots.append(createEl("i"), createEl("i"), createEl("i"));
        const urlSpan = createEl("span", "mockup-url");
        urlSpan.textContent = project.demoUrl
            ? project.demoUrl.replace(/^https?:\/\//, "")
            : `github.com/dura-s/${project.repoName}`;
        chrome.append(dots, urlSpan);
        const body = createEl("div", "mockup-body");
        const heroBar = createEl("div", "mockup-hero-bar");
        const mTitle = createEl("span", "mockup-title");
        mTitle.textContent = project.name;
        const mBadge = createEl("span", "mockup-badge");
        mBadge.textContent = project.demoUrl ? "Live Demo" : project.language;
        heroBar.append(mTitle, mBadge);
        const lines = createEl("div", "mockup-lines");
        lines.append(createEl("span", "w-80"), createEl("span", "w-60"));
        const tiles = createEl("div", "mockup-tiles");
        project.previewIcons.forEach((iconClass) => {
            const tile = createEl("div", "mockup-tile");
            const icon = createEl("i", iconClass);
            tile.appendChild(icon);
            tiles.appendChild(tile);
        });
        body.append(heroBar, lines, tiles);
        wrap.append(chrome, body);
    };
    if (project.previewImage) {
        const img = createEl("img");
        img.alt = `${project.name} live preview`;
        img.loading = "lazy";
        img.src = project.previewImage;
        img.addEventListener("error", renderMockup, { once: true });
        wrap.appendChild(img);
    }
    else {
        renderMockup();
    }
    return wrap;
}
function createActionLink(label, href, iconClass, isAccent = false) {
    const a = createEl("a", isAccent ? "link accent" : "link");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    const icon = createEl("i", iconClass);
    const text = createEl("span");
    text.textContent = label;
    a.append(icon, text);
    return a;
}
function openModal(project) {
    if (!modal || !modalPreview || !modalTitle || !modalDesc || !modalTags || !modalHighlights || !modalLinks) {
        return;
    }
    modalPreview.innerHTML = "";
    modalPreview.appendChild(buildPreviewElement(project));
    modalTitle.textContent = project.name;
    if (modalBadge) {
        modalBadge.hidden = !project.featured;
    }
    modalDesc.textContent = project.description;
    modalTags.innerHTML = "";
    [project.language, ...project.tags].forEach((tag) => {
        const pill = createEl("span");
        pill.textContent = tag;
        modalTags.appendChild(pill);
    });
    modalHighlights.innerHTML = "";
    project.details.forEach((detail) => {
        const li = createEl("li");
        li.textContent = detail;
        modalHighlights.appendChild(li);
    });
    modalLinks.innerHTML = "";
    modalLinks.appendChild(createActionLink("GitHub Repo", project.githubUrl, "ri-github-fill"));
    if (project.demoUrl) {
        modalLinks.appendChild(createActionLink("Open Live Demo", project.demoUrl, "ri-external-link-line", true));
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}
function closeModal() {
    if (!modal)
        return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}
function renderFilters() {
    if (!projectFilters)
        return;
    projectFilters.innerHTML = "";
    const filters = ["All", "Featured", "TypeScript", "JavaScript", "HTML / CSS"];
    filters.forEach((filter) => {
        const btn = createEl("button", "filter-chip");
        btn.type = "button";
        btn.textContent = filter;
        if (filter === activeFilter)
            btn.classList.add("active");
        btn.addEventListener("click", () => {
            activeFilter = filter;
            renderProjectsSection();
        });
        projectFilters.appendChild(btn);
    });
}
function getFilteredProjects() {
    const q = searchQuery.toLowerCase();
    return PROJECTS.filter((p) => {
        const filterOk = activeFilter === "All"
            ? true
            : activeFilter === "Featured"
                ? Boolean(p.featured)
                : p.language === activeFilter;
        const searchHaystack = `${p.name} ${p.description} ${p.language} ${p.tags.join(" ")}`.toLowerCase();
        const searchOk = !q || searchHaystack.includes(q);
        return filterOk && searchOk;
    });
}
function renderProjects(list) {
    if (!projectGrid || !projectEmpty)
        return;
    projectGrid.innerHTML = "";
    if (!list.length) {
        projectEmpty.hidden = false;
        return;
    }
    projectEmpty.hidden = true;
    list.forEach((project, idx) => {
        const card = createEl("article", project.featured ? "project-card is-featured" : "project-card");
        card.style.animationDelay = `${Math.min(idx * 65, 390)}ms`;
        card.appendChild(buildPreviewElement(project));
        const header = createEl("div", "project-header");
        const title = createEl("h3");
        title.textContent = project.name;
        header.appendChild(title);
        if (project.featured) {
            const badge = createEl("span", "project-pill");
            badge.textContent = "Featured";
            header.appendChild(badge);
        }
        else if (project.stars && project.stars > 0) {
            const starBadge = createEl("span", "project-pill");
            starBadge.textContent = `★ ${project.stars}`;
            header.appendChild(starBadge);
        }
        const desc = createEl("p", "project-desc");
        desc.textContent = project.description;
        const meta = createEl("div", "project-meta");
        const langSpan = createEl("span");
        langSpan.textContent = project.language;
        meta.appendChild(langSpan);
        project.tags.slice(0, 3).forEach((tag) => {
            const span = createEl("span");
            span.textContent = tag;
            meta.appendChild(span);
        });
        const links = createEl("div", "project-links");
        links.appendChild(createActionLink("GitHub", project.githubUrl, "ri-github-fill"));
        if (project.demoUrl) {
            links.appendChild(createActionLink("Live Demo", project.demoUrl, "ri-external-link-line", true));
        }
        const detailsBtn = createEl("button", "link");
        detailsBtn.type = "button";
        detailsBtn.innerHTML = `<i class="ri-eye-line"></i><span>Details</span>`;
        detailsBtn.addEventListener("click", () => openModal(project));
        links.appendChild(detailsBtn);
        card.append(header, desc, meta, links);
        attachCardInteractions(card, true);
        projectGrid.appendChild(card);
    });
}
function renderProjectsSection() {
    renderFilters();
    renderProjects(getFilteredProjects());
}
projectSearch?.addEventListener("input", () => {
    searchQuery = projectSearch.value.trim();
    renderProjectsSection();
});
if (modal) {
    modal.addEventListener("click", (event) => {
        const target = event.target;
        if (target?.closest("[data-close='true']")) {
            closeModal();
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("open")) {
            closeModal();
        }
    });
}
renderProjectsSection();
// --------------------------------------------------------------------------
// 9. UI/UX DESIGN TABS (Figma Showcase)
// --------------------------------------------------------------------------
const designTabs = document.querySelectorAll(".design-tab");
const designGrid = document.querySelector("#design-grid");
const designCards = document.querySelectorAll("[data-design-card]");
designTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        const selection = tab.dataset.design || "all";
        designTabs.forEach((btn) => {
            const isSelected = btn === tab;
            btn.classList.toggle("active", isSelected);
            btn.setAttribute("aria-selected", String(isSelected));
        });
        designGrid?.classList.toggle("single-focus", selection !== "all");
        designCards.forEach((card) => {
            const key = card.dataset.designCard;
            card.hidden = selection !== "all" && key !== selection;
        });
    });
});
// --------------------------------------------------------------------------
// 10. LIVE GITHUB PROFILE & REPOS SYNC (with resilient fallback)
// --------------------------------------------------------------------------
const FALLBACK_LANGS = [
    { name: "TypeScript", count: 4, color: "#3178c6" },
    { name: "JavaScript", count: 2, color: "#f7df1e" },
    { name: "HTML", count: 2, color: "#e34c26" },
    { name: "CSS", count: 2, color: "#a855f7" },
];
const LANG_COLORS = {
    TypeScript: "#3178c6",
    JavaScript: "#f7df1e",
    HTML: "#e34c26",
    CSS: "#a855f7",
    Python: "#3776ab",
    Other: "#94a3b8",
};
function renderLanguageBar(items) {
    const bar = document.querySelector("#gh-lang-bar");
    const legend = document.querySelector("#gh-lang-legend");
    if (!bar || !legend)
        return;
    const total = items.reduce((acc, item) => acc + item.count, 0) || 1;
    bar.innerHTML = "";
    legend.innerHTML = "";
    items.forEach((item) => {
        const pct = Math.max(6, Math.round((item.count / total) * 100));
        const seg = createEl("div", "lang-segment");
        seg.style.width = `${pct}%`;
        seg.style.background = item.color;
        seg.title = `${item.name}: ${item.count} repos`;
        bar.appendChild(seg);
        const legendItem = createEl("span", "lang-legend-item");
        const dot = createEl("span", "lang-dot");
        dot.style.background = item.color;
        const label = createEl("span");
        label.textContent = `${item.name} (${item.count})`;
        legendItem.append(dot, label);
        legend.appendChild(legendItem);
    });
}
async function syncGitHub(forceRefresh = false) {
    const refreshBtn = document.querySelector("#refresh-github");
    const syncStatus = document.querySelector("#gh-sync-status");
    renderLanguageBar(FALLBACK_LANGS);
    const CACHE_KEY = "ds-gh-cache-v1";
    const CACHE_TTL_MS = 1000 * 60 * 15;
    if (!forceRefresh) {
        try {
            const cachedRaw = sessionStorage.getItem(CACHE_KEY);
            if (cachedRaw) {
                const cached = JSON.parse(cachedRaw);
                if (Date.now() - cached.ts < CACHE_TTL_MS) {
                    applyGitHubData(cached.user, cached.repos);
                    return;
                }
            }
        }
        catch {
            // ignore storage errors
        }
    }
    refreshBtn?.classList.add("spinning");
    if (syncStatus)
        syncStatus.textContent = "Syncing GitHub…";
    try {
        const [userRes, reposRes] = await Promise.all([
            fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
            fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`),
        ]);
        if (!userRes.ok || !reposRes.ok) {
            throw new Error(`HTTP ${userRes.status}`);
        }
        const user = (await userRes.json());
        const repos = (await reposRes.json());
        try {
            sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), user, repos }));
        }
        catch {
            // ignore quota errors
        }
        applyGitHubData(user, repos, forceRefresh);
        if (syncStatus)
            syncStatus.textContent = "Live via GitHub API";
    }
    catch {
        if (syncStatus)
            syncStatus.textContent = "Snapshot loaded";
    }
    finally {
        refreshBtn?.classList.remove("spinning");
    }
}
function updateLiveCounter(el, value, forceReplay = false) {
    if (!el)
        return;
    el.dataset.count = String(value);
    if (el.dataset.animated === "true" || forceReplay) {
        triggerCounterElement(el, forceReplay);
    }
}
function applyGitHubData(user, repos, replayCounters = false) {
    const ghAvatar = document.querySelector("#gh-avatar");
    const ghName = document.querySelector("#gh-name");
    const ghLocation = document.querySelector("#gh-location");
    const ghCompany = document.querySelector("#gh-company");
    const ghRepos = document.querySelector("#gh-repos");
    const ghFollowers = document.querySelector("#gh-followers");
    const ghStars = document.querySelector("#gh-stars");
    const heroRepoCount = document.querySelector("#hero-repo-count");
    const metricRepos = document.querySelector("#metric-repos");
    const latestRepoEl = document.querySelector("#gh-latest-repo");
    if (ghAvatar && user.avatar_url)
        ghAvatar.src = user.avatar_url;
    if (ghName && user.name)
        ghName.textContent = user.name;
    if (ghLocation && user.location)
        ghLocation.textContent = user.location;
    if (ghCompany && user.company)
        ghCompany.textContent = user.company;
    updateLiveCounter(ghRepos, user.public_repos, replayCounters);
    updateLiveCounter(ghFollowers, user.followers, replayCounters);
    updateLiveCounter(heroRepoCount, user.public_repos, replayCounters);
    updateLiveCounter(metricRepos, user.public_repos, replayCounters);
    const ownRepos = repos.filter((r) => !r.fork);
    const totalStars = ownRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
    updateLiveCounter(ghStars, totalStars, replayCounters);
    // Language footprint
    const langMap = new Map();
    ownRepos.forEach((r) => {
        if (!r.language)
            return;
        langMap.set(r.language, (langMap.get(r.language) || 0) + 1);
    });
    if (langMap.size > 0) {
        const items = Array.from(langMap.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([name, count]) => ({
            name,
            count,
            color: LANG_COLORS[name] || LANG_COLORS.Other,
        }));
        renderLanguageBar(items);
    }
    // Latest active repo
    const latest = ownRepos.find((r) => r.name !== GITHUB_USERNAME && r.name !== "z");
    if (latest && latestRepoEl) {
        const langText = latest.language ? ` · ${latest.language}` : "";
        latestRepoEl.innerHTML = `<i class="ri-git-commit-line"></i><span>Latest push: <strong>${latest.name}</strong>${langText}</span>`;
    }
    // Enrich project cards with live stars & homepage URLs if present
    let updated = false;
    PROJECTS.forEach((proj) => {
        const remote = ownRepos.find((r) => r.name.toLowerCase() === proj.repoName.toLowerCase());
        if (remote) {
            if (remote.stargazers_count !== proj.stars) {
                proj.stars = remote.stargazers_count;
                updated = true;
            }
            if (remote.homepage && !proj.demoUrl) {
                proj.demoUrl = remote.homepage;
                updated = true;
            }
        }
    });
    if (updated) {
        renderProjectsSection();
    }
}
document.querySelector("#refresh-github")?.addEventListener("click", () => {
    void syncGitHub(true);
});
void syncGitHub(false);
// --------------------------------------------------------------------------
// 11. ASYNC DIRECT-EMAIL CONTACT FORM (FormSubmit -> hasinasiraj23@gmail.com)
// --------------------------------------------------------------------------
const CONTACT_EMAIL = "hasinasiraj23@gmail.com";
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const contactSubmit = document.querySelector("#contact-submit");
contactForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!formStatus || !contactSubmit)
        return;
    const formData = new FormData(contactForm);
    const name = (formData.get("name") ?? "").toString().trim();
    const email = (formData.get("email") ?? "").toString().trim();
    const message = (formData.get("message") ?? "").toString().trim();
    const honey = (formData.get("_honey") ?? "").toString().trim();
    if (honey)
        return;
    if (!name || !email || !message) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please fill in your name, email, and message.";
        return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please enter a valid email address.";
        return;
    }
    contactSubmit.disabled = true;
    formStatus.className = "form-status";
    formStatus.textContent = "Sending your message…";
    try {
        const response = await fetch(FORMSUBMIT_AJAX_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({
                name,
                email,
                message,
                _subject: `New Portfolio Message from ${name}`,
                _replyto: email,
                _template: "table",
                _captcha: "false",
            }),
        });
        const result = (await response.json().catch(() => ({})));
        if (response.ok && (result.success === true || result.success === "true")) {
            formStatus.className = "form-status success";
            formStatus.textContent =
                "Message sent directly to Dureti’s inbox! Thank you for reaching out.";
            contactForm.reset();
        }
        else if (response.ok && result.message) {
            formStatus.className = "form-status success";
            formStatus.textContent = result.message;
            contactForm.reset();
        }
        else {
            throw new Error(result.message || "Form submission failed");
        }
    }
    catch {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        formStatus.className = "form-status error";
        formStatus.innerHTML = `Could not deliver automatically right now. <a href="${mailtoHref}" style="color: var(--accent); text-decoration: underline;">Click here to send via your email app</a>.`;
    }
    finally {
        contactSubmit.disabled = false;
    }
});
