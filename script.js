/* =========================================
   CAMPUSVAULT — sample data, rendering, search & UI/UX enhancements
   Hierarchy: Department > Club > Event > Documents / Photos / People
   All records are FICTIONAL sample data. Shapes mirror future API
   responses / database tables, linked by stable IDs.
========================================= */

const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`;

const campusData = {
  departments: [
    {
      id: "dept-cs",
      name: "Computer Science Department",
      description:
        "Programming, AI, software and the student chapters around them.",
      image: img("photo-1517694712202-14dd9538aa97"),
      imageAlt: "Students working on laptops in a computer lab",
      keywords: "cs computing software",
    },
    {
      id: "dept-entc",
      name: "Electronics and Telecommunication Department",
      description: "Circuits, embedded systems and communication technology.",
      image: img("photo-1518770660439-4636190af475"),
      imageAlt: "Close-up of an electronic circuit board",
      keywords: "entc electronics telecom",
    },
    {
      id: "dept-mech",
      name: "Mechanical Engineering Department",
      description: "Design, manufacturing, robotics and machines.",
      image: img("photo-1581092160562-40aa08e78837"),
      imageAlt: "Engineer inspecting a mechanical assembly",
      keywords: "mechanical machines design",
    },
  ],
  clubs: [
    {
      id: "club-acm",
      name: "ACM Student Chapter",
      departmentId: "dept-cs",
      description:
        "Competitions, hackathons and talks for student programmers.",
      image: img("photo-1522071820081-009f0129c71c"),
      imageAlt: "Team collaborating around a table",
      contact: "Coordinator: sample faculty coordinator (details to be added)",
      keywords: "acm computing",
    },
    {
      id: "club-csi",
      name: "CSI Student Chapter",
      departmentId: "dept-cs",
      description: "Workshops and seminars on current computing topics.",
      image: img("photo-1531482615713-2afd69097998"),
      imageAlt: "Students in a workshop meeting",
      contact: "Coordinator: sample faculty coordinator (details to be added)",
      keywords: "csi computer society",
    },
    {
      id: "club-robotics",
      name: "Robotics Club",
      departmentId: "dept-mech",
      description: "Building and testing robots with hands-on projects.",
      image: img("photo-1485827404703-89b55fcc595e"),
      imageAlt: "A small robot on a workbench",
      contact: "Coordinator: sample student organizer (details to be added)",
      keywords: "robot robots build",
    },
  ],
  events: [
    {
      id: "event-logica-5",
      title: "LOGICA 5.0 — National Level Project and Innovation Competition",
      clubId: "club-acm",
      date: "2026-03-14",
      description:
        "A sample national level competition where student teams present projects and ideas.",
      image: img("photo-1540575467063-178a50c2df87"),
      imageAlt: "Audience at a campus competition event",
      keywords: "logica competition projects innovation",
    },
    {
      id: "event-genai-workshop",
      title: "GenAI Workshop",
      clubId: "club-csi",
      date: "2026-09-12",
      description:
        "A sample hands-on session introducing generative AI tools and ideas.",
      image: img("photo-1517048676732-d65bc937f952"),
      imageAlt: "Students discussing ideas during a workshop",
      keywords: "genai ai workshop generative",
    },
    {
      id: "event-coding-hackathon",
      title: "Coding Hackathon",
      clubId: "club-acm",
      date: "2026-11-21",
      description: "A sample timed coding challenge for student teams.",
      image: img("photo-1504384308090-c894fdcc538d"),
      imageAlt: "Students coding together at a hackathon",
      keywords: "hackathon coding contest",
    },
  ],
  documents: [
    {
      id: "doc-logica-guidelines",
      title: "LOGICA 5.0 Event Guidelines.pdf",
      docType: "Event guidelines (PDF)",
      eventId: "event-logica-5",
      uploadDate: "2026-02-20",
      filePath: "/files/placeholder/logica-5-event-guidelines.pdf",
    },
    {
      id: "doc-genai-notes",
      title: "GenAI Workshop Notes.pdf",
      docType: "Workshop notes (PDF)",
      eventId: "event-genai-workshop",
      uploadDate: "2026-09-13",
      filePath: "/files/placeholder/genai-workshop-notes.pdf",
    },
    {
      id: "doc-hackathon-notice",
      title: "Coding Hackathon Notice.pdf",
      docType: "Notice (PDF)",
      eventId: "event-coding-hackathon",
      uploadDate: "2026-10-15",
      filePath: "/files/placeholder/coding-hackathon-notice.pdf",
    },
  ],
  photos: [
    {
      id: "photo-logica-exhibition",
      title: "LOGICA 5.0 Project Exhibition",
      eventId: "event-logica-5",
      imagePath: img("photo-1524178232363-1fb2b075b655"),
      alt: "Students presenting projects at an exhibition",
    },
    {
      id: "photo-genai-session",
      title: "GenAI Workshop Session",
      eventId: "event-genai-workshop",
      imagePath: img("photo-1517048676732-d65bc937f952"),
      alt: "Participants working during a workshop session",
    },
    {
      id: "photo-acm-activities",
      title: "ACM Club Activities",
      clubId: "club-acm",
      imagePath: img("photo-1523240795612-9a054b0db644"),
      alt: "Club members collaborating on campus",
    },
  ],
  people: [
    {
      id: "person-student-organizers",
      displayName: "Student Organizers",
      role: "Student organizers (sample group)",
      departmentId: "dept-cs",
      clubIds: ["club-acm"],
      eventIds: ["event-logica-5", "event-coding-hackathon"],
    },
    {
      id: "person-club-coordinators",
      displayName: "Club Coordinators",
      role: "Club coordinators (sample group)",
      departmentId: "dept-cs",
      clubIds: ["club-acm", "club-csi"],
      eventIds: [],
    },
    {
      id: "person-faculty-coordinators",
      displayName: "Faculty Coordinators",
      role: "Faculty coordinators (sample group)",
      departmentId: "dept-cs",
      clubIds: ["club-acm", "club-csi"],
      eventIds: ["event-logica-5", "event-genai-workshop"],
    },
  ],
};

const CATEGORY = {
  departments: "Department",
  clubs: "Club",
  events: "Event",
  documents: "Document",
  photos: "Photo",
  people: "Person",
};
const PLURAL = {
  departments: "Departments",
  documents: "Documents",
  photos: "Photos",
  people: "People",
  clubs: "Clubs",
  events: "Events",
};

/* ---------- helpers ---------- */
const byId = (type, id) => campusData[type].find((r) => r.id === id);
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const $ = (id) => document.getElementById(id);
const title = (type, r) => r.name || r.title || r.displayName;
const clubOf = (r) =>
  r.clubId || (r.eventId && byId("events", r.eventId)?.clubId);

function formatDate(iso) {
  const d = new Date(iso + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return `${d} (sample date)`;
}

function eventStatus(r) {
  const t = new Date();
  const today = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
  return r.date >= today ? "Upcoming" : "Past";
}

/* Short description + extra line for each record type */
function describe(type, r) {
  switch (type) {
    case "departments":
      return [r.description, ""];
    case "clubs":
      return [r.description, byId("departments", r.departmentId).name];
    case "events":
      return [
        r.description,
        `${formatDate(r.date)} · ${byId("clubs", r.clubId).name}`,
      ];
    case "documents":
      return [
        r.docType,
        `Uploaded ${formatDate(r.uploadDate)} · placeholder file, not downloadable yet`,
      ];
    case "photos":
      return [r.alt, ""];
    default:
      return [r.role, byId("departments", r.departmentId).name];
  }
}

/* Where a result leads when clicked */
function target(type, r) {
  if (["departments", "clubs", "events"].includes(type))
    return [type, r.id, "View related items"];
  if (r.eventId) return ["events", r.eventId, "View event"];
  if (r.clubId) return ["clubs", r.clubId, "View club"];
  return ["departments", r.departmentId, "View department"];
}

/* ---------- related records (the hierarchy) ---------- */
function related(type, r) {
  const d = campusData;
  const inClub = (x) => clubOf(x) === r.id;
  if (type === "departments")
    return [
      ["clubs", d.clubs.filter((c) => c.departmentId === r.id)],
      ["people", d.people.filter((p) => p.departmentId === r.id)],
    ];
  if (type === "clubs")
    return [
      ["events", d.events.filter((e) => e.clubId === r.id)],
      ["documents", d.documents.filter(inClub)],
      ["photos", d.photos.filter(inClub)],
      ["people", d.people.filter((p) => p.clubIds.includes(r.id))],
    ];
  return [
    ["documents", d.documents.filter((x) => x.eventId === r.id)],
    ["photos", d.photos.filter((x) => x.eventId === r.id)],
    ["people", d.people.filter((p) => p.eventIds.includes(r.id))],
  ];
}

function trail(type, r) {
  const club =
    type === "events" ? byId("clubs", r.clubId) : type === "clubs" ? r : null;
  const dept =
    type === "departments"
      ? r
      : club
        ? byId("departments", club.departmentId)
        : null;
  return [dept, club, type === "events" ? r : null]
    .filter(Boolean)
    .map((x) => title("", x))
    .join(" › ");
}

/* ---------- rendering ---------- */
function resultItem(type, r) {
  const [t, id, label] = target(type, r);
  const [text, meta] = describe(type, r);
  return `<li class="result-item" data-type="${type}">
    <p class="result-category">${CATEGORY[type]}</p>
    <h4>${esc(title(type, r))}</h4>
    <p>${esc(text)}</p>
    ${meta ? `<p>${esc(meta)}</p>` : ""}
    <a href="#browse" class="card-link" data-type="${t}" data-id="${id}">${label}</a>
  </li>`;
}

function showPanel(heading, trailText, bodyHtml, filtersHtml = "") {
  const panel = $("browse");
  panel.hidden = false;
  $("browse-title").textContent = heading;
  $("browse-trail").textContent = trailText;
  $("browse-content").innerHTML = bodyHtml;

  const filtersContainer = $("browse-filters");
  if (filtersContainer) {
    if (filtersHtml) {
      filtersContainer.innerHTML = filtersHtml;
      filtersContainer.hidden = false;
      initFilterChips();
    } else {
      filtersContainer.innerHTML = "";
      filtersContainer.hidden = true;
    }
  }

  // Smooth scroll and focus
  panel.scrollIntoView({ behavior: "smooth", block: "start" });
  $("browse-title").focus();
}

function closeBrowse() {
  const panel = $("browse");
  if (panel && !panel.hidden) {
    panel.hidden = true;
    const filterContainer = $("browse-filters");
    if (filterContainer) filterContainer.hidden = true;
    const status = $("search-status");
    if (status) status.textContent = "";
  }
}

function initFilterChips() {
  const chips = document.querySelectorAll(".filter-chip");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const filter = chip.dataset.filter;
      const items = document.querySelectorAll(".result-item");
      items.forEach((item) => {
        if (filter === "all" || item.dataset.type === filter) {
          item.style.display = "";
        } else {
          item.style.display = "none";
        }
      });
    });
  });
}

function showRelated(type, id) {
  if (id === "all") {
    const list = campusData[type];
    return showPanel(
      PLURAL[type],
      "Campus archive",
      `<ul class="result-list">${list.map((r) => resultItem(type, r)).join("")}</ul>`,
    );
  }
  const r = byId(type, id);
  const groups = related(type, r)
    .map(
      ([t, list]) =>
        `<div class="browse-group"><h3>${PLURAL[t]}</h3>${
          list.length
            ? `<ul class="result-list">${list.map((x) => resultItem(t, x)).join("")}</ul>`
            : `<p class="empty-note">No sample ${PLURAL[t].toLowerCase()} linked yet.</p>`
        }</div>`,
    )
    .join("");
  showPanel(title(type, r), trail(type, r) || CATEGORY[type], groups);
}

function renderCards() {
  $("department-list").innerHTML = campusData.departments
    .map(
      (r) => `
    <li><article class="card department-card">
      <div class="card-image"><img src="${r.image}" alt="${esc(r.imageAlt)}" loading="lazy" /></div>
      <div class="card-body"><h3>${esc(r.name)}</h3><p>${esc(r.description)}</p>
      <a href="#browse" class="card-link" data-type="departments" data-id="${r.id}">Explore Department<span class="visually-hidden">: ${esc(r.name)}</span></a></div>
    </article></li>`,
    )
    .join("");

  $("club-list").innerHTML = campusData.clubs
    .map(
      (r) => `
    <li><article class="card club-card">
      <div class="card-image"><img src="${r.image}" alt="${esc(r.imageAlt)}" loading="lazy" /></div>
      <div class="card-body"><p class="card-meta">${esc(byId("departments", r.departmentId).name)}</p>
      <h3>${esc(r.name)}</h3><p>${esc(r.description)}</p><p>${esc(r.contact)}</p>
      <a href="#browse" class="card-link" data-type="clubs" data-id="${r.id}">View Club<span class="visually-hidden">: ${esc(r.name)}</span></a></div>
    </article></li>`,
    )
    .join("");

  $("event-list").innerHTML = campusData.events
    .map(
      (r) => `
    <li><article class="card event-card">
      <div class="card-image"><img src="${r.image}" alt="${esc(r.imageAlt)}" loading="lazy" /></div>
      <div class="card-body"><p class="card-meta">${eventStatus(r)} · ${formatDate(r.date)}</p>
      <h3>${esc(r.title)}</h3><p>${esc(byId("clubs", r.clubId).name)}</p>
      <a href="#browse" class="card-link" data-type="events" data-id="${r.id}">View Event<span class="visually-hidden">: ${esc(r.title)}</span></a></div>
    </article></li>`,
    )
    .join("");
}

/* ---------- search ---------- */
const SEARCH_FIELDS = [
  "id",
  "name",
  "title",
  "displayName",
  "description",
  "role",
  "docType",
  "alt",
  "keywords",
];

async function searchCampus(query) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const hits = [];
  for (const type of Object.keys(CATEGORY)) {
    for (const r of campusData[type]) {
      const text = SEARCH_FIELDS.map((f) => r[f] || "")
        .join(" ")
        .toLowerCase();
      if (terms.every((t) => text.includes(t))) hits.push([type, r]);
    }
  }
  return hits;
}

function buildFilterChips(hits) {
  const counts = { all: hits.length };
  for (const [type] of hits) {
    counts[type] = (counts[type] || 0) + 1;
  }

  let html = `<button type="button" class="filter-chip active" data-filter="all">All (${counts.all})</button>`;
  for (const [key, label] of Object.entries(PLURAL)) {
    if (counts[key]) {
      html += `<button type="button" class="filter-chip" data-filter="${key}">${label} (${counts[key]})</button>`;
    }
  }
  return html;
}

async function handleSearch(event) {
  if (event) event.preventDefault();
  const searchInput = $("search-input");
  const q = searchInput.value.trim();
  const status = $("search-status");

  if (!q) {
    status.textContent = "Type a word to search, for example “hackathon”.";
    return;
  }
  const hits = await searchCampus(q);
  if (!hits.length) {
    status.textContent = "No results found.";
    return showPanel(
      `No results found for “${q}”`,
      "Search",
      `<p class="empty-note">Try a department, club, event, document, photo or person, such as “ACM” or “workshop”. This searches sample data only.</p>`,
    );
  }
  status.textContent = `${hits.length} result${hits.length === 1 ? "" : "s"} found for “${q}”.`;
  const filtersHtml = hits.length > 1 ? buildFilterChips(hits) : "";
  showPanel(
    `Results for “${q}”`,
    "Search (sample data)",
    `<ul class="result-list">${hits.map(([t, r]) => resultItem(t, r)).join("")}</ul>`,
    filtersHtml,
  );
}

/* ---------- theme switcher ---------- */
function initTheme() {
  const saved = localStorage.getItem("campusvault-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  setTheme(theme, false);

  const toggle = $("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const current =
        document.documentElement.getAttribute("data-theme") ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light");
      const next = current === "dark" ? "light" : "dark";
      setTheme(next, true);
    });
  }

  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      if (!localStorage.getItem("campusvault-theme")) {
        setTheme(e.matches ? "dark" : "light", false);
      }
    });
}

function setTheme(theme, save = true) {
  document.documentElement.setAttribute("data-theme", theme);
  if (save) localStorage.setItem("campusvault-theme", theme);
  const toggle = $("theme-toggle");
  if (toggle) {
    toggle.setAttribute(
      "aria-label",
      `Switch to ${theme === "dark" ? "light" : "dark"} mode`,
    );
    toggle.setAttribute(
      "title",
      `Switch to ${theme === "dark" ? "light" : "dark"} mode`,
    );
  }
}

/* ---------- navigation & scroll interactions ---------- */
function initNav() {
  const navToggle = $("nav-toggle");
  const navLinks = $("nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const header = document.querySelector(".site-header");
  const backToTop = $("back-to-top");
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("scrolled", y > 25);
      if (backToTop) backToTop.classList.toggle("visible", y > 300);
    },
    { passive: true },
  );

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* ---------- live search & clear control ---------- */
function initSearch() {
  const searchInput = $("search-input");
  const searchClear = $("search-clear");
  let debounceTimer = null;

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const val = searchInput.value;
      if (searchClear) searchClear.hidden = !val.length;

      clearTimeout(debounceTimer);
      if (!val.trim()) {
        $("search-status").textContent = "";
        return;
      }

      debounceTimer = setTimeout(async () => {
        const q = searchInput.value.trim();
        if (q.length >= 2) {
          const hits = await searchCampus(q);
          const status = $("search-status");
          if (!hits.length) {
            status.textContent = `No results found for “${q}”.`;
          } else {
            status.textContent = `${hits.length} result${hits.length === 1 ? "" : "s"} found for “${q}”. Press Enter or click Search to view.`;
          }
        }
      }, 260);
    });
  }

  if (searchClear) {
    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      searchClear.hidden = true;
      $("search-status").textContent = "";
      searchInput.focus();
    });
  }
}

/* ---------- init ---------- */
renderCards();
initTheme();
initNav();
initSearch();

$("search-form").addEventListener("submit", handleSearch);

// Browse panel close button & Esc key support
const browseClose = $("browse-close");
if (browseClose) {
  browseClose.addEventListener("click", closeBrowse);
}
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeBrowse();
});

// Delegated handler for drill-down links
document.addEventListener("click", (e) => {
  const link = e.target.closest("a[data-type]");
  if (link) showRelated(link.dataset.type, link.dataset.id);
});

// Header search control focus
$("nav-search").addEventListener("click", (e) => {
  e.preventDefault();
  $("search-input").scrollIntoView({ block: "center", behavior: "smooth" });
  $("search-input").focus();
});
