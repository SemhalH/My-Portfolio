/* =====================================================
   EDIT YOUR CONTENT HERE
   ===================================================== */
const roles = [
  "I'm a Fullstack Developer",
  "I'm an AI Enthusiast",
  "I'm a UI/UX Designer"
];

// github = your repo link, live = demo link (leave "" to hide it)
// const projects = [
//   { name: "AI Image Generator",   tags: ["React", "Node"],       icon: "bi-stars",         github: "https://github.com/", live: "#" },
//   { name: "E-Commerce Platform",  tags: ["Next.js", "Stripe"],   icon: "bi-cart3",         github: "https://github.com/", live: "#" },
//   { name: "Portfolio Website",    tags: ["Vue", "Tailwind"],     icon: "bi-person-badge",  github: "https://github.com/", live: "#" },
//   { name: "Task Manager App",     tags: ["Vue", "Firebase"],     icon: "bi-check2-square", github: "https://github.com/", live: "#" },
//   { name: "Weather Dashboard",    tags: ["JavaScript", "API"],   icon: "bi-cloud-sun",     github: "https://github.com/", live: "#" },
//   { name: "Social Media Clone",   tags: ["Django", "React"],     icon: "bi-chat-heart",    github: "https://github.com/", live: "#" }
// ];

const projects = [
  {
    name: "AI Powered Evangadi Forum",
    category: "React",
    tags: ["React", "Node", "MySQL", "RAG"],
    icon: "bi-book-half",
    github: "https://github.com/SemhalH/Evangadi-forum--AI-Powered.git",
    demo: "#",
  },
  {
    name: "ChatGPT Clone",
    category: "React",
    tags: ["React", "Node"],
    icon: "bi-robot",
    github: "https://github.com/SemhalH/Chat_GPT-Clone.git",
    demo: "#",
  },
  {
    name: "Netflix Web Clone",
    category: "React",
    tags: ["React"],
    icon: "bi-film",
    github: "https://github.com/SemhalH/Netflix-Web-Clone.git",
    demo: "#",
  },
  {
    name: "To do list App",
    category: "Flutter",
    tags: ["Flutter", "Dart"],
    icon: "bi-check2-square",
    github: "https://github.com/SemhalH/Todo_list_app_Dio.git",
    demo: "#",
  },
  {
    name: "Apple Website Clone",
    category: "HTML",
    tags: ["HTML", "CSS"],
    icon: "bi-apple",
    github: "https://github.com/SemhalH/appleClone.git",
    demo: "#",
  },
  {
    name: "Profile setup flow",
    category: "Figma",
    tags: ["Figma", "UI/UX"],
    icon: "bi-person-badge",
    github:
      "https://www.figma.com/design/NYDXPIBV80dVLXK3C3PJpp/Profile-setup-flow?node-id=0-1&t=abGfuJFJa0EggIcO-1",
    demo: "https://www.figma.com/design/NYDXPIBV80dVLXK3C3PJpp/Profile-setup-flow?node-id=0-1&t=abGfuJFJa0EggIcO-1",
  },
];

// Interactive stack: devicon class, brand color, category, level, description
const stack = [
  {
    name: "React",
    icon: "devicon-react-original",
    color: "#61dafb",
    cat: "Frontend",
    level: 90,
    info: "Component-driven UIs with hooks, context and clean state management.",
  },
  {
    name: "Vue",
    icon: "devicon-vuejs-plain",
    color: "#41b883",
    cat: "Frontend",
    level: 40,
    info: "Basic understanding of Vue fundamentals, reactive data, and component-based development.",
  },
  {
    name: "Next.js",
    icon: "devicon-nextjs-plain",
    color: "#9aa4b8",
    cat: "Frontend",
    level: 70,
    info: "Familiar with Next.js fundamentals, routing, server-side rendering, and building React-based applications.",
  },
  {
    name: "Tailwind",
    icon: "devicon-tailwindcss-original",
    color: "#38bdf8",
    cat: "Frontend",
    level: 80,
    info: "Fast, consistent and responsive styling with utility classes.",
  },
  {
    name: "JavaScript",
    icon: "devicon-javascript-plain",
    color: "#f7df1e",
    cat: "Frontend",
    level: 90,
    info: "Modern ES6+, async code, DOM and browser APIs.",
  },
  {
    name: "Bootstrap",
    icon: "devicon-bootstrap-plain",
    color: "#8f4fe0",
    cat: "Frontend",
    level: 85,
    info: "Responsive layouts and components, shipped quickly.",
  },
  {
    name: "Node.js",
    icon: "devicon-nodejs-plain",
    color: "#68a063",
    cat: "Backend",
    level: 85,
    info: "REST APIs and real-time services with Express.",
  },
  {
    name: "MongoDB",
    icon: "devicon-mongodb-plain",
    color: "#47a248",
    cat: "Backend",
    level: 50,
    info: "Basic understanding of NoSQL databases, document-based data modeling, and CRUD operations.",
  },
  {
    name: "Git",
    icon: "devicon-git-plain",
    color: "#f05032",
    cat: "Tools",
    level: 85,
    info: "Branching workflows, rebasing and clean commit history.",
  },
  {
    name: "GitHub",
    icon: "devicon-github-original",
    color: "#9aa4b8",
    cat: "Tools",
    level: 85,
    info: "Pull requests, Actions CI and open-source collaboration.",
  },
  {
    name: "Figma",
    icon: "devicon-figma-plain",
    color: "#f24e1e",
    cat: "Tools",
    level: 75,
    info: "Wireframes, design systems and clickable prototypes.",
  },
  {
    name: "Python",
    icon: "devicon-python-plain",
    color: "#3776ab",
    cat: "Backend",
    level: 70,
    info: "Basic understanding of Python programming, data structures, and object-oriented concepts.",
  },
  {
    name: "Typescript",
    icon: "devicon-typescript-plain",
    color: "#3178c6",
    cat: "Frontend",
    level: 60,
    info: "Basic understanding of TypeScript syntax, static typing, and type annotations.",
  },
  {
    name: "Generative AI",
    icon: "bi-robot",
    color: "#9aa4b8",
    cat: "AI",
    level: 80,
    info: "Experience with generative AI models, prompt engineering, and integrating AI capabilities into applications.",
  }
];

// Skills list (name, %, devicon class, brand color)
const skills = [
  ["React.js",     90, "devicon-react-original",       "#61dafb"],
  ["JavaScript",   90, "devicon-javascript-plain",     "#f7df1e"],
  ["Generative AI", 80, "bi-robot",                    "#9aa4b8"],
  ["Node.js",      85, "devicon-nodejs-plain",         "#68a063"],
  ["MySQL",        80, "devicon-mysql-plain",          "#00618a"],
  ["Git/GitHub",   85, "devicon-github-original",      "#9aa4b8"]
];

/* =====================================================
   HELPERS
   ===================================================== */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* =====================================================
   DARK / LIGHT MODE
   ===================================================== */
const html = document.documentElement;
const themeBtn = $("#themeToggle");

function applyTheme(theme) {
  html.setAttribute("data-theme", theme);
  themeBtn.innerHTML = theme === "dark"
    ? '<i class="bi bi-moon-stars-fill"></i>'
    : '<i class="bi bi-sun-fill"></i>';
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
applyTheme(saved || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));

themeBtn.addEventListener("click", () => {
  applyTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

/* =====================================================
   TYPING ROLE
   ===================================================== */
// let roleIndex = 0;
// const roleEl = $("#role");
// setInterval(() => {
//   roleIndex = (roleIndex + 1) % roles.length;
//   roleEl.textContent = roles[roleIndex];
// }, 2500);

const typed = document.getElementById("role");
let roleIndex = 0,
  charIndex = 0,
  deleting = false;

function typeLoop() {
  const word = roles[roleIndex];
  typed.textContent = word.slice(0, charIndex);

  if (!deleting && charIndex < word.length) {
    charIndex++;
    setTimeout(typeLoop, 90);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeLoop, 1400);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(typeLoop, 45);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeLoop, 300);
  }
}
typeLoop();

/* =====================================================
   TECH STRIP: hover color comes from data-brand
   ===================================================== */
$$(".tech-chip").forEach(chip => chip.style.setProperty("--brand", chip.dataset.brand));

/* =====================================================
   PROJECTS (animated cards + GitHub links)
   ===================================================== */
// $("#projGrid").innerHTML = projects.map((p, i) => `
//   <div class="card-box proj" style="--delay:${i * 0.12}s">
//     <div class="thumb"><i class="bi ${p.icon} thumb-icon"></i></div>
//     <b>${p.name}</b>
//     <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
//     <div class="proj-links">
//       <a class="gh" href="${p.github}" target="_blank" rel="noopener"><i class="bi bi-github"></i> GitHub</a>
//       ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> Live Demo</a>` : ""}
//     </div>
//   </div>`).join("");

  /* ---------- 6. PROJECT CARDS + FILTERS ---------- */
const tag = (t) => `<span class="tag">${t}</span>`;
const grid    = document.getElementById("projectGrid");
const filters = document.getElementById("projectFilters");
const categorys = ["All", ...new Set(projects.map((p) => p.category))];

filters.innerHTML = categorys.map((c, i) =>
  `<button class="filter-btn ${i === 0 ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");

function renderProjects(cat) {
  const list = cat === "All" ? projects : projects.filter((p) => p.category === cat);
  grid.innerHTML = list.map((p, i) => `
    <div class="col-md-6 col-lg-4">
      <article class="project-card" style="animation-delay:${i * 80}ms">
        <div class="project-card__thumb">
          ${p.image ? `<img src="${p.image}" alt="${p.name}">` : `<i class="bi ${p.icon}"></i>`}
          <div class="project-card__overlay">
            <a href="${p.github}" target="_blank" rel="noopener" aria-label="GitHub repository"><i class="bi bi-github"></i></a>
            <a href="${p.demo}"   target="_blank" rel="noopener" aria-label="Live demo"><i class="bi bi-box-arrow-up-right"></i></a>
          </div>
        </div>
        <div class="project-card__body">
          <b>${p.name}</b>
          <div class="tags">${p.tags.map(tag).join("")}</div>
          <a class="link-pink" href="${p.github}" target="_blank" rel="noopener"><i class="bi bi-github"></i> View on GitHub</a>
        </div>
      </article>
    </div>`).join("");
}

filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  filters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderProjects(btn.dataset.cat);
});
renderProjects("All");

/* =====================================================
   INTERACTIVE TECH STACK
   ===================================================== */
const categories = ["All", ...new Set(stack.map(s => s.cat))];
const filtersEl = $("#stackFilters");
const gridEl    = $("#stackGrid");
const detailEl  = $("#stackDetail");

filtersEl.innerHTML = categories
  .map((c, i) => `<button class="filter-btn ${i === 0 ? "active" : ""}" data-cat="${c}" type="button">${c}</button>`)
  .join("");

gridEl.innerHTML = stack.map((s, i) => `
  <button class="stack-item" data-index="${i}" data-cat="${s.cat}" style="--brand:${s.color}" type="button">
    <i class="${s.icon}"></i><span>${s.name}</span>
  </button>`).join("");

function showDetail(i) {
  const s = stack[i];
  detailEl.style.setProperty("--brand", s.color);
  detailEl.innerHTML = `
    <div class="pop">
      <div class="big" style="color:${s.color}"><i class="${s.icon}"></i></div>
      <h4>${s.name}</h4>
      <p>${s.info}</p>
      <div class="level"><i style="width:0"></i></div>
      <p>${s.level}% proficiency · ${s.cat}</p>
    </div>`;
  requestAnimationFrame(() => { $(".level i", detailEl).style.width = s.level + "%"; });
  $$(".stack-item").forEach(el => el.classList.toggle("active", +el.dataset.index === i));
}

gridEl.addEventListener("click", e => {
  const btn = e.target.closest(".stack-item");
  if (btn) showDetail(+btn.dataset.index);
});

filtersEl.addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  $$(".filter-btn").forEach(b => b.classList.toggle("active", b === btn));
  $$(".stack-item").forEach(el => {
    el.classList.toggle("hide", btn.dataset.cat !== "All" && el.dataset.cat !== btn.dataset.cat);
  });
});

showDetail(0);

/* =====================================================
   SKILLS  (left column | flower | right column)
   ===================================================== */
const skillCard = ([name, value, icon, color]) => `
  <div class="card-box skill">
    <div class="row-top">
      <span class="name"><i class="${icon}" style="color:${color}"></i>${name}</span>
      <span>${value}%</span>
    </div>
    <div class="bar"><i data-width="${value}"></i></div>
  </div>`;

$("#skillsL").innerHTML = skills.slice(0, 3).map(skillCard).join("");

$("#skillsR").innerHTML = skills.slice(3).map(skillCard).join("");

/* =====================================================
   SCROLL ANIMATIONS
   ===================================================== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show");
    // fill skill bars when they appear
    $$(".bar i", entry.target).forEach(bar => { bar.style.width = bar.dataset.width + "%"; });
    if (entry.target.classList.contains("skill")) {
      const bar = $(".bar i", entry.target);
      bar.style.width = bar.dataset.width + "%";
    }
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });

$$(".reveal, .proj, .skill").forEach(el => observer.observe(el));

/* =====================================================
   NAV ACTIVE LINK + BACK TO TOP
   ===================================================== */
const sections = $$("section[id], header[id]");
const navLinks = $$(".site-nav a[href^='#']");
const toTop    = $("#toTop");

window.addEventListener("scroll", () => {
  const y = window.scrollY + 120;
  let current = "home";
  sections.forEach(s => { if (y >= s.offsetTop) current = s.id; });
  navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current && !a.classList.contains("hire")));
  toTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* =====================================================
   CONTACT BUTTON
   ===================================================== */
// $("#sendBtn").addEventListener("click", e => {
//   e.currentTarget.innerHTML = '<i class="bi bi-check2-circle"></i> Message sent!';
// });

const form = document.getElementById("form");
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  formData.append("access_key", "78465f3e-8b1f-4fa7-b4db-5e43e4365d67");

  const originalText = submitBtn.textContent;

  submitBtn.textContent = "Sending...";
  submitBtn.disabled = true;

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (response.ok) {
      alert("Success! Your message has been sent.");
      form.reset();
    } else {
      alert("Error: " + data.message);
    }
  } catch (error) {
    alert("Something went wrong. Please try again.");
  } finally {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
});
