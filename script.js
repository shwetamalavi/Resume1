/* ==========================================================================
   Modern Resume & Bio-Data Website — Shared JavaScript
   Handles: Theme, Navigation, localStorage Data, Live Age, Editor Modal,
   Contact Form Validation, Animations, Print & Client-Side PDF Export
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "resume_biodata_profile_v1";
  const THEME_KEY = "resume_biodata_theme_v1";
  const MESSAGES_KEY = "resume_biodata_messages_v1";

  /* ------------------------------------------------------------------------
     Default Sample Data (Easily Editable via UI or Directly Here)
     ------------------------------------------------------------------------ */
  const DEFAULT_PROFILE = {
    fullName: "Aarav Sharma",
    title: "Full-Stack Software Engineer",
    shortIntro:
      "Passionate software engineer crafting fast, accessible, and user-centered web applications with modern JavaScript, scalable APIs, and clean UI design.",
    aboutIntro:
      "I am a detail-oriented Full-Stack Software Engineer based in Bengaluru with over 3 years of experience designing, building, and deploying responsive web applications. I enjoy turning complex business problems into intuitive digital products that balance performance, maintainability, and visual clarity.",
    careerObjective:
      "To leverage my full-stack engineering skills, strong problem-solving mindset, and passion for clean user experiences in a growth-oriented technology organization where I can build impactful products and continuously evolve as an engineer.",
    photo: "assets/profile.svg",
    signature: "assets/signature.svg",
    dob: "1999-08-15",
    gender: "Male",
    nationality: "Indian",
    occupation: "Software Engineer",
    address: "42 Lakeview Residency, Indiranagar, Bengaluru, Karnataka - 560038",
    locationShort: "Bengaluru, India",
    email: "aarav.sharma@example.com",
    phone: "+91 98765 43210",
    linkedin: "https://www.linkedin.com/in/aarav-sharma",
    github: "https://github.com/aarav-sharma",
    experienceYears: "3+ Years",
    projectsCount: "15+ Projects",
    strengths: [
      "Structured Problem Solving & Algorithmic Thinking",
      "Clean, Modular & Maintainable Code Architecture",
      "Strong Cross-Functional Team Collaboration",
      "Rapid Learning & Adaptability to New Technologies",
      "High Attention to UI/UX Polish & Accessibility"
    ],
    hobbies: [
      "Open-Source Contributing",
      "UI Design & Typography",
      "Landscape Photography",
      "Strategic Chess",
      "Badminton & Trekking"
    ],
    languages: [
      "English (Fluent)",
      "Hindi (Native)",
      "Kannada (Conversational)"
    ],
    skills: {
      languages: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "Python", "SQL"],
      frameworks: ["React.js", "Next.js", "Node.js", "Express.js", "Tailwind CSS"],
      tools: ["Git & GitHub", "PostgreSQL", "Docker", "REST APIs", "AWS", "Figma"]
    },
    education: [
      {
        degree: "B.Tech in Computer Science & Engineering",
        institution: "National Institute of Technology, Surathkal",
        board: "NITK Deemed University",
        year: "2021",
        score: "8.9 CGPA"
      },
      {
        degree: "Senior Secondary (Class XII - PCM)",
        institution: "Delhi Public School, R.K. Puram",
        board: "CBSE",
        year: "2017",
        score: "94.6%"
      },
      {
        degree: "Secondary School (Class X)",
        institution: "Delhi Public School, R.K. Puram",
        board: "CBSE",
        year: "2015",
        score: "9.8 CGPA"
      }
    ],
    workExperience: [
      {
        role: "Software Engineer",
        company: "BlueWave Technologies Pvt. Ltd.",
        period: "Jul 2022 - Present",
        location: "Bengaluru, India",
        description:
          "Architected responsive customer portals in React and Node.js serving 80k+ monthly users, reduced page load time by 38%, and mentored 3 junior developers."
      },
      {
        role: "Associate Software Developer",
        company: "CloudNest Solutions",
        period: "Aug 2021 - Jun 2022",
        location: "Hyderabad, India",
        description:
          "Developed RESTful microservices, automated CI/CD checks with GitHub Actions, and built interactive analytics dashboards with reusable UI components."
      }
    ],
    internships: [
      {
        role: "Web Development Intern",
        organization: "PixelForge Digital",
        period: "Jan 2021 - May 2021",
        description:
          "Built responsive landing pages and interactive client forms, improving mobile Lighthouse performance scores from 72 to 96."
      },
      {
        role: "Summer Software Intern",
        organization: "InnovaLabs India",
        period: "May 2020 - Jul 2020",
        description:
          "Created automated Python data-validation scripts and assisted in migrating legacy templates to modern semantic HTML5/CSS3."
      }
    ],
    projects: [
      {
        name: "SmartHire - Applicant Tracking Dashboard",
        tech: "React, Node.js, PostgreSQL, Chart.js",
        period: "2024",
        description:
          "Full-stack recruitment pipeline manager featuring drag-and-drop candidate stages, resume parsing, and role-based analytics."
      },
      {
        name: "FinTrack - Personal Expense & Budget Visualizer",
        tech: "JavaScript (ES6+), HTML5, CSS3, LocalStorage",
        period: "2023",
        description:
          "Zero-backend personal finance web app with interactive category charts, CSV export, and dark/light theme persistence."
      },
      {
        name: "DocuFlow - Real-Time Markdown Knowledge Base",
        tech: "Next.js, TypeScript, Tailwind CSS",
        period: "2023",
        description:
          "Clean documentation portal supporting instant full-text search, keyboard shortcuts, and custom theme presets."
      }
    ],
    certifications: [
      {
        name: "AWS Certified Cloud Practitioner",
        issuer: "Amazon Web Services",
        year: "2024"
      },
      {
        name: "Meta Front-End Developer Professional Certificate",
        issuer: "Coursera",
        year: "2023"
      },
      {
        name: "JavaScript Algorithms and Data Structures",
        issuer: "freeCodeCamp",
        year: "2021"
      }
    ],
    achievements: [
      "Winner of Smart India Hackathon (Regional Round) for building an accessible civic grievance portal.",
      "Recipient of 'Star Performer of the Quarter' award at BlueWave Technologies (Q4 2023).",
      "Published 6+ open-source UI utility packages with over 1,200 combined GitHub stars."
    ],
    declaration:
      "I hereby declare that all the information furnished above is true, complete, and accurate to the best of my knowledge and belief.",
    bioPlace: "Bengaluru",
    bioDate: new Date().toISOString().split("T")[0]
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHTML(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getProfileData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return deepClone(DEFAULT_PROFILE);
      const parsed = JSON.parse(saved);
      return {
        ...deepClone(DEFAULT_PROFILE),
        ...parsed,
        skills: {
          ...deepClone(DEFAULT_PROFILE.skills),
          ...(parsed.skills || {})
        }
      };
    } catch (err) {
      console.warn("Could not read profile data from localStorage:", err);
      return deepClone(DEFAULT_PROFILE);
    }
  }

  function saveProfileData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function resetProfileData() {
    localStorage.removeItem(STORAGE_KEY);
    return deepClone(DEFAULT_PROFILE);
  }

  function getInitials(name) {
    const parts = String(name || "AS")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 0) return "AS";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function calculateAge(dobStr) {
    if (!dobStr) return null;
    const parts = dobStr.split("-");
    if (parts.length !== 3) return null;
    const year = Number(parts[0]);
    const month = Number(parts[1]) - 1;
    const day = Number(parts[2]);
    const dob = new Date(year, month, day);
    if (Number.isNaN(dob.getTime())) return null;

    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    return age >= 0 && age <= 130 ? age : null;
  }

  function formatDisplayDate(dateStr) {
    if (!dateStr) return "Not specified";
    const parts = dateStr.split("-");
    if (parts.length !== 3) return dateStr;
    const dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (Number.isNaN(dt.getTime())) return dateStr;
    return dt.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  }

  function showToast(message) {
    let toast = document.getElementById("appToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "appToast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      <span>${escapeHTML(message)}</span>
    `;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Theme (Dark / Light Mode)
     ------------------------------------------------------------------------ */
  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
      );
      btn.title = theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
      btn.innerHTML =
        theme === "dark"
          ? `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`
          : `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
    }
  }

  // Apply saved theme immediately to avoid flash
  applyTheme(getPreferredTheme());

  /* ------------------------------------------------------------------------
     Shared Navbar & Footer Rendering
     ------------------------------------------------------------------------ */
  function getCurrentPageKey() {
    const bodyPage = document.body.getAttribute("data-page");
    if (bodyPage) return bodyPage;
    const path = window.location.pathname.split("/").pop() || "index.html";
    if (path.includes("about")) return "about";
    if (path.includes("resume")) return "resume";
    if (path.includes("biodata")) return "biodata";
    if (path.includes("contact")) return "contact";
    return "home";
  }

  function renderNavbar(profile) {
    const nav = document.getElementById("siteNavbar");
    if (!nav) return;

    const current = getCurrentPageKey();
    const links = [
      { key: "home", href: "index.html", label: "Home" },
      { key: "about", href: "about.html", label: "About Me" },
      { key: "resume", href: "resume.html", label: "Resume" },
      { key: "biodata", href: "biodata.html", label: "Bio-Data" },
      { key: "contact", href: "contact.html", label: "Contact" }
    ];

    nav.innerHTML = `
      <div class="container nav-inner">
        <a href="index.html" class="nav-brand">
          <span class="brand-mark">${escapeHTML(getInitials(profile.fullName))}</span>
          <span>${escapeHTML(profile.fullName)}</span>
        </a>

        <div class="nav-links" id="navLinksMenu">
          ${links
            .map(
              (l) =>
                `<a href="${l.href}" class="nav-link ${
                  current === l.key ? "active" : ""
                }">${l.label}</a>`
            )
            .join("")}
        </div>

        <div class="nav-actions">
          <button type="button" class="btn-edit-nav" id="openEditModalBtn" title="Edit Personal Details">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
            <span>Edit Details</span>
          </button>

          <button type="button" class="icon-btn" id="themeToggleBtn" aria-label="Toggle theme"></button>

          <button type="button" class="icon-btn mobile-menu-btn" id="mobileMenuToggle" aria-label="Open navigation menu" aria-expanded="false">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
        </div>
      </div>
    `;

    applyTheme(getPreferredTheme());

    const themeBtn = document.getElementById("themeToggleBtn");
    themeBtn?.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      applyTheme(next);
    });

    const mobileBtn = document.getElementById("mobileMenuToggle");
    const menu = document.getElementById("navLinksMenu");
    mobileBtn?.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.getElementById("openEditModalBtn")?.addEventListener("click", openEditModal);
  }

  function renderFooter(profile) {
    const footer = document.getElementById("siteFooter");
    if (!footer) return;
    const year = new Date().getFullYear();

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-title">${escapeHTML(profile.fullName)} — ${escapeHTML(profile.title)}</div>
            <p class="footer-text">${escapeHTML(profile.shortIntro)}</p>
          </div>
          <div>
            <div class="footer-title">Navigation</div>
            <div class="footer-links">
              <a href="index.html">Home</a>
              <a href="about.html">About Me</a>
              <a href="resume.html">Resume</a>
              <a href="biodata.html">Bio-Data</a>
              <a href="contact.html">Contact</a>
            </div>
          </div>
          <div>
            <div class="footer-title">Quick Actions</div>
            <div class="footer-links">
              <button type="button" id="footerDownloadResume">Download Resume (PDF)</button>
              <button type="button" id="footerDownloadBioData">Download Bio-Data (PDF)</button>
              <button type="button" id="footerEditDetails">Edit Personal Details</button>
              <a href="${escapeHTML(profile.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a>
              <a href="${escapeHTML(profile.github)}" target="_blank" rel="noopener noreferrer">GitHub Profile</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${year} ${escapeHTML(profile.fullName)}. All rights reserved.</span>
          <span>Profile changes saved locally in your browser (localStorage).</span>
        </div>
      </div>
    `;

    document
      .getElementById("footerDownloadResume")
      ?.addEventListener("click", () => exportResumePDF(getProfileData()));
    document
      .getElementById("footerDownloadBioData")
      ?.addEventListener("click", () => exportBioDataPDF(getProfileData()));
    document
      .getElementById("footerEditDetails")
      ?.addEventListener("click", openEditModal);
  }

  /* ------------------------------------------------------------------------
     Page Renderers
     ------------------------------------------------------------------------ */
  function renderHomePage(profile) {
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("homeFullName", profile.fullName);
    setText("homeTitle", profile.title);
    setText("homeIntro", profile.shortIntro);
    setText("homeCardName", profile.fullName);
    setText("homeCardRole", profile.title);
    setText("homeLocationChip", profile.locationShort);
    setText("homeExpValue", profile.experienceYears);
    setText("homeProjectsValue", profile.projectsCount);

    const age = calculateAge(profile.dob);
    setText("homeAgeChip", age !== null ? `Age ${age}` : profile.nationality);

    const photoEl = document.getElementById("homeProfilePhoto");
    if (photoEl) {
      photoEl.src = profile.photo || "assets/profile.svg";
      photoEl.alt = `${profile.fullName} Profile Photo`;
    }

    const skillsChipEl = document.getElementById("homeTopSkills");
    if (skillsChipEl) {
      const topSkills = [
        ...(profile.skills.languages || []).slice(0, 2),
        ...(profile.skills.frameworks || []).slice(0, 2)
      ];
      skillsChipEl.innerHTML = topSkills
        .map((s) => `<span class="chip">${escapeHTML(s)}</span>`)
        .join("");
    }
  }

  function renderAboutPage(profile) {
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("aboutName", profile.fullName);
    setText("aboutRole", profile.title);
    setText("aboutIntroText", profile.aboutIntro);
    setText("aboutObjectiveText", profile.careerObjective);

    const photoEl = document.getElementById("aboutPhoto");
    if (photoEl) {
      photoEl.src = profile.photo || "assets/profile.svg";
      photoEl.alt = `${profile.fullName} Photo`;
    }

    const strengthsEl = document.getElementById("aboutStrengthsList");
    if (strengthsEl) {
      strengthsEl.innerHTML = (profile.strengths || [])
        .map(
          (item) => `
          <li>
            <span class="check-icon">&#10003;</span>
            <span>${escapeHTML(item)}</span>
          </li>`
        )
        .join("");
    }

    const hobbiesEl = document.getElementById("aboutHobbiesList");
    if (hobbiesEl) {
      hobbiesEl.innerHTML = (profile.hobbies || [])
        .map((h) => `<span class="pill">${escapeHTML(h)}</span>`)
        .join("");
    }

    const langEl = document.getElementById("aboutLanguagesList");
    if (langEl) {
      langEl.innerHTML = (profile.languages || [])
        .map((l) => `<span class="pill">${escapeHTML(l)}</span>`)
        .join("");
    }
  }

  function renderResumePage(profile) {
    const age = calculateAge(profile.dob);
    const personalEl = document.getElementById("resumePersonalInfo");
    if (personalEl) {
      const items = [
        ["Full Name", profile.fullName],
        ["Title", profile.title],
        ["Date of Birth", formatDisplayDate(profile.dob)],
        ["Age", age !== null ? `${age} Years` : "N/A"],
        ["Nationality", profile.nationality],
        ["Location", profile.locationShort]
      ];
      personalEl.innerHTML = items
        .map(
          ([k, v]) => `
          <div class="info-kv">
            <div class="info-kv-label">${escapeHTML(k)}</div>
            <div class="info-kv-value">${escapeHTML(v)}</div>
          </div>`
        )
        .join("");
    }

    const objEl = document.getElementById("resumeObjective");
    if (objEl) objEl.textContent = profile.careerObjective;

    const eduBody = document.getElementById("resumeEducationBody");
    if (eduBody) {
      eduBody.innerHTML = (profile.education || [])
        .map(
          (e) => `
          <tr>
            <td><strong>${escapeHTML(e.degree)}</strong></td>
            <td>${escapeHTML(e.institution)}</td>
            <td>${escapeHTML(e.board)}</td>
            <td>${escapeHTML(e.year)}</td>
            <td><span class="chip">${escapeHTML(e.score)}</span></td>
          </tr>`
        )
        .join("");
    }

    const skillsEl = document.getElementById("resumeSkillsGrid");
    if (skillsEl) {
      const groups = [
        ["Languages & Core", profile.skills.languages || []],
        ["Frameworks & Libraries", profile.skills.frameworks || []],
        ["Tools & Databases", profile.skills.tools || []]
      ];
      skillsEl.innerHTML = groups
        .map(
          ([title, list]) => `
          <div class="skill-group">
            <div class="skill-group-title">${escapeHTML(title)}</div>
            <div class="pill-list">
              ${list.map((s) => `<span class="pill">${escapeHTML(s)}</span>`).join("")}
            </div>
          </div>`
        )
        .join("");
    }

    const expEl = document.getElementById("resumeExperienceList");
    if (expEl) {
      expEl.innerHTML = (profile.workExperience || [])
        .map(
          (w) => `
          <div class="timeline-item">
            <div class="timeline-top">
              <div class="timeline-role">${escapeHTML(w.role)}</div>
              <span class="timeline-period">${escapeHTML(w.period)}</span>
            </div>
            <div class="timeline-org">${escapeHTML(w.company)} &bull; ${escapeHTML(w.location)}</div>
            <p class="timeline-desc">${escapeHTML(w.description)}</p>
          </div>`
        )
        .join("");
    }

    const projEl = document.getElementById("resumeProjectsList");
    if (projEl) {
      projEl.innerHTML = (profile.projects || [])
        .map(
          (p) => `
          <div class="timeline-item">
            <div class="timeline-top">
              <div class="timeline-role">${escapeHTML(p.name)}</div>
              <span class="timeline-period">${escapeHTML(p.period)}</span>
            </div>
            <div class="timeline-org">Tech Stack: ${escapeHTML(p.tech)}</div>
            <p class="timeline-desc">${escapeHTML(p.description)}</p>
          </div>`
        )
        .join("");
    }

    const internEl = document.getElementById("resumeInternshipsList");
    if (internEl) {
      internEl.innerHTML = (profile.internships || [])
        .map(
          (i) => `
          <div class="timeline-item">
            <div class="timeline-top">
              <div class="timeline-role">${escapeHTML(i.role)}</div>
              <span class="timeline-period">${escapeHTML(i.period)}</span>
            </div>
            <div class="timeline-org">${escapeHTML(i.organization)}</div>
            <p class="timeline-desc">${escapeHTML(i.description)}</p>
          </div>`
        )
        .join("");
    }

    const certEl = document.getElementById("resumeCertificationsList");
    if (certEl) {
      certEl.innerHTML = (profile.certifications || [])
        .map(
          (c) => `
          <li>
            <span class="check-icon">&#9733;</span>
            <span><strong>${escapeHTML(c.name)}</strong> — ${escapeHTML(c.issuer)} (${escapeHTML(c.year)})</span>
          </li>`
        )
        .join("");
    }

    const achEl = document.getElementById("resumeAchievementsList");
    if (achEl) {
      achEl.innerHTML = (profile.achievements || [])
        .map(
          (a) => `
          <li>
            <span class="check-icon">&#10003;</span>
            <span>${escapeHTML(a)}</span>
          </li>`
        )
        .join("");
    }

    const contactEl = document.getElementById("resumeContactInfo");
    if (contactEl) {
      const cItems = [
        ["Email", profile.email],
        ["Phone", profile.phone],
        ["Address", profile.address],
        ["LinkedIn", profile.linkedin],
        ["GitHub", profile.github]
      ];
      contactEl.innerHTML = cItems
        .map(
          ([k, v]) => `
          <div class="info-kv">
            <div class="info-kv-label">${escapeHTML(k)}</div>
            <div class="info-kv-value">${escapeHTML(v)}</div>
          </div>`
        )
        .join("");
    }
  }

  function renderBioDataPage(profile) {
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    const age = calculateAge(profile.dob);
    const eduSummary = (profile.education || [])
      .map((e) => `${e.degree} (${e.institution}, ${e.year} — ${e.score})`)
      .join(" | ");

    setText("bioHeaderName", profile.fullName);
    setText("bioHeaderRole", `${profile.occupation} • ${profile.nationality}`);
    setText("bioFullName", profile.fullName);
    setText("bioDob", formatDisplayDate(profile.dob));
    setText("bioAge", age !== null ? `${age} Years (Auto-calculated from DOB)` : "Please set valid DOB");
    setText("bioGender", profile.gender);
    setText("bioNationality", profile.nationality);
    setText("bioAddress", profile.address);
    setText("bioEmail", profile.email);
    setText("bioPhone", profile.phone);
    setText("bioEducation", eduSummary || "Not specified");
    setText("bioOccupation", profile.occupation);
    setText("bioLanguages", (profile.languages || []).join(", "));
    setText("bioHobbies", (profile.hobbies || []).join(", "));
    setText("bioDeclaration", profile.declaration);
    setText("bioPlace", profile.bioPlace);
    setText("bioDate", formatDisplayDate(profile.bioDate));
    setText("bioSignatureName", profile.fullName);

    const photoEl = document.getElementById("bioPhoto");
    if (photoEl) {
      photoEl.src = profile.photo || "assets/profile.svg";
      photoEl.alt = `${profile.fullName} Bio-Data Photo`;
    }

    const sigEl = document.getElementById("bioSignatureImg");
    if (sigEl) {
      sigEl.src = profile.signature || "assets/signature.svg";
      sigEl.alt = `${profile.fullName} Signature`;
    }
  }

  function renderContactPage(profile) {
    const emailEl = document.getElementById("contactEmailValue");
    if (emailEl) {
      emailEl.textContent = profile.email;
      emailEl.href = `mailto:${profile.email}`;
    }

    const phoneEl = document.getElementById("contactPhoneValue");
    if (phoneEl) {
      phoneEl.textContent = profile.phone;
      phoneEl.href = `tel:${profile.phone.replace(/\s+/g, "")}`;
    }

    const addressEl = document.getElementById("contactAddressValue");
    if (addressEl) addressEl.textContent = profile.address;

    const linkedinEl = document.getElementById("contactLinkedinLink");
    if (linkedinEl) linkedinEl.href = profile.linkedin;

    const githubEl = document.getElementById("contactGithubLink");
    if (githubEl) githubEl.href = profile.github;
  }

  function renderCurrentPage() {
    const profile = getProfileData();
    renderNavbar(profile);
    renderFooter(profile);

    const page = getCurrentPageKey();
    if (page === "home") renderHomePage(profile);
    if (page === "about") renderAboutPage(profile);
    if (page === "resume") renderResumePage(profile);
    if (page === "biodata") renderBioDataPage(profile);
    if (page === "contact") renderContactPage(profile);
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation & Local Storage Submission
     ------------------------------------------------------------------------ */
  function setupContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const fields = {
      name: document.getElementById("contactName"),
      email: document.getElementById("contactEmail"),
      subject: document.getElementById("contactSubject"),
      message: document.getElementById("contactMessage")
    };
    const statusBox = document.getElementById("contactFormStatus");

    function setError(key, msg) {
      const input = fields[key];
      const errEl = document.getElementById(`${key}Error`);
      if (msg) {
        input.classList.add("is-invalid");
        if (errEl) errEl.textContent = msg;
      } else {
        input.classList.remove("is-invalid");
        if (errEl) errEl.textContent = "";
      }
    }

    function validateField(key) {
      const val = fields[key].value.trim();
      if (key === "name") {
        if (!val) return setError(key, "Please enter your full name."), false;
        if (val.length < 2) return setError(key, "Name must be at least 2 characters."), false;
      }
      if (key === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!val) return setError(key, "Please enter your email address."), false;
        if (!emailRegex.test(val)) return setError(key, "Please enter a valid email address."), false;
      }
      if (key === "subject") {
        if (!val) return setError(key, "Please enter a subject."), false;
        if (val.length < 3) return setError(key, "Subject must be at least 3 characters."), false;
      }
      if (key === "message") {
        if (!val) return setError(key, "Please write a message."), false;
        if (val.length < 10) return setError(key, "Message must be at least 10 characters."), false;
      }
      setError(key, "");
      return true;
    }

    Object.keys(fields).forEach((key) => {
      fields[key]?.addEventListener("input", () => validateField(key));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const allValid = Object.keys(fields).every((k) => validateField(k));
      if (!allValid) {
        statusBox.className = "form-status error";
        statusBox.textContent = "Please fix the highlighted errors before sending.";
        return;
      }

      const submission = {
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        subject: fields.subject.value.trim(),
        message: fields.message.value.trim(),
        sentAt: new Date().toISOString()
      };

      try {
        const existing = JSON.parse(localStorage.getItem(MESSAGES_KEY) || "[]");
        existing.unshift(submission);
        localStorage.setItem(MESSAGES_KEY, JSON.stringify(existing.slice(0, 10)));
      } catch (err) {
        console.warn("Could not save message locally:", err);
      }

      statusBox.className = "form-status success";
      statusBox.textContent = `Thank you, ${submission.name}! Your message regarding "${submission.subject}" has been validated and recorded locally.`;
      form.reset();
      showToast("Message sent successfully!");
    });
  }

  /* ------------------------------------------------------------------------
     Edit Personal Details Modal (Full localStorage Persistence)
     ------------------------------------------------------------------------ */
  let tempPhotoData = null;

  function arrayToLines(arr) {
    return (arr || []).join("\n");
  }

  function linesToArray(str) {
    return String(str || "")
      .split(/\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function pipeRowsToText(items, keys) {
    return (items || [])
      .map((item) => keys.map((k) => item[k] || "").join(" | "))
      .join("\n");
  }

  function textToPipeRows(text, keys) {
    return String(text || "")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const cols = line.split("|").map((c) => c.trim());
        const obj = {};
        keys.forEach((k, idx) => {
          obj[k] = cols[idx] || "";
        });
        return obj;
      });
  }

  function ensureEditModalExists() {
    if (document.getElementById("editProfileModal")) return;

    const modal = document.createElement("div");
    modal.id = "editProfileModal";
    modal.className = "modal-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "editModalTitle");

    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-header">
          <div>
            <h2 id="editModalTitle">Edit Personal &amp; Portfolio Details</h2>
            <p class="helper-text">Changes are saved in your browser's localStorage and update all pages.</p>
          </div>
          <button type="button" class="icon-btn" id="closeEditModalBtn" aria-label="Close modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        <div class="modal-tabs" role="tablist">
          <button type="button" class="modal-tab active" data-tab="basic">Basic &amp; Photo</button>
          <button type="button" class="modal-tab" data-tab="biodata">Bio-Data &amp; About</button>
          <button type="button" class="modal-tab" data-tab="contact">Contact &amp; Social</button>
          <button type="button" class="modal-tab" data-tab="skills">Education &amp; Skills</button>
          <button type="button" class="modal-tab" data-tab="experience">Experience &amp; Projects</button>
        </div>

        <form id="editProfileForm" class="modal-body">
          <!-- Tab 1: Basic & Photo -->
          <div class="tab-panel active" data-panel="basic">
            <div class="photo-upload-row">
              <img id="editPhotoPreview" src="assets/profile.svg" alt="Preview" class="photo-preview-sm">
              <div>
                <label class="form-label" for="editPhotoInput">Profile Photo</label>
                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px;">
                  <input type="file" id="editPhotoInput" accept="image/*" style="max-width:230px;">
                  <button type="button" class="btn btn-sm btn-outline" id="resetPhotoBtn">Use Default Avatar</button>
                </div>
                <p class="helper-text" style="margin-top:4px;">Uploaded images are resized locally and saved in localStorage.</p>
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label" for="editFullName">Full Name</label>
                <input type="text" id="editFullName" class="form-control" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="editTitle">Professional Title</label>
                <input type="text" id="editTitle" class="form-control" required>
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label" for="editExpYears">Experience Highlight</label>
                <input type="text" id="editExpYears" class="form-control" placeholder="e.g. 3+ Years">
              </div>
              <div class="form-group">
                <label class="form-label" for="editProjectsCount">Projects Highlight</label>
                <input type="text" id="editProjectsCount" class="form-control" placeholder="e.g. 15+ Projects">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="editShortIntro">Short Home Introduction</label>
              <textarea id="editShortIntro" class="form-control" rows="2"></textarea>
            </div>

            <div class="form-group">
              <label class="form-label" for="editAboutIntro">About Me — Personal Introduction</label>
              <textarea id="editAboutIntro" class="form-control" rows="3"></textarea>
            </div>

            <div class="form-group">
              <label class="form-label" for="editObjective">Career Objective</label>
              <textarea id="editObjective" class="form-control" rows="2"></textarea>
            </div>
          </div>

          <!-- Tab 2: Bio-Data & About -->
          <div class="tab-panel" data-panel="biodata">
            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label" for="editDob">Date of Birth (Age updates automatically)</label>
                <input type="date" id="editDob" class="form-control">
              </div>
              <div class="form-group">
                <label class="form-label" for="editAgePreview">Calculated Age</label>
                <input type="text" id="editAgePreview" class="form-control" readonly>
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label" for="editGender">Gender</label>
                <select id="editGender" class="form-control">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Non-Binary">Non-Binary</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="editNationality">Nationality</label>
                <input type="text" id="editNationality" class="form-control">
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label" for="editOccupation">Occupation</label>
                <input type="text" id="editOccupation" class="form-control">
              </div>
              <div class="form-group">
                <label class="form-label" for="editLocationShort">City / Location</label>
                <input type="text" id="editLocationShort" class="form-control">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="editLanguages">Languages Known (comma or newline separated)</label>
              <input type="text" id="editLanguages" class="form-control">
            </div>

            <div class="form-group">
              <label class="form-label" for="editHobbies">Hobbies &amp; Interests (comma or newline separated)</label>
              <input type="text" id="editHobbies" class="form-control">
            </div>

            <div class="form-group">
              <label class="form-label" for="editStrengths">Key Strengths (one per line)</label>
              <textarea id="editStrengths" class="form-control" rows="3"></textarea>
            </div>

            <div class="form-group">
              <label class="form-label" for="editDeclaration">Bio-Data Declaration</label>
              <textarea id="editDeclaration" class="form-control" rows="2"></textarea>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label" for="editBioPlace">Declaration Place</label>
                <input type="text" id="editBioPlace" class="form-control">
              </div>
              <div class="form-group">
                <label class="form-label" for="editBioDate">Declaration Date</label>
                <input type="date" id="editBioDate" class="form-control">
              </div>
            </div>
          </div>

          <!-- Tab 3: Contact & Social -->
          <div class="tab-panel" data-panel="contact">
            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label" for="editEmail">Email ID</label>
                <input type="email" id="editEmail" class="form-control">
              </div>
              <div class="form-group">
                <label class="form-label" for="editPhone">Phone Number</label>
                <input type="text" id="editPhone" class="form-control">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="editAddress">Full Residential Address</label>
              <textarea id="editAddress" class="form-control" rows="2"></textarea>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label" for="editLinkedin">LinkedIn URL</label>
                <input type="url" id="editLinkedin" class="form-control">
              </div>
              <div class="form-group">
                <label class="form-label" for="editGithub">GitHub URL</label>
                <input type="url" id="editGithub" class="form-control">
              </div>
            </div>
          </div>

          <!-- Tab 4: Education & Skills -->
          <div class="tab-panel" data-panel="skills">
            <div class="form-group">
              <label class="form-label" for="editEducation">Educational Qualifications (one per line: Degree | Institution | Board/University | Year | Score)</label>
              <textarea id="editEducation" class="form-control" rows="4"></textarea>
            </div>

            <div class="form-group">
              <label class="form-label" for="editSkillLangs">Languages &amp; Core Skills (comma separated)</label>
              <input type="text" id="editSkillLangs" class="form-control">
            </div>

            <div class="form-group">
              <label class="form-label" for="editSkillFrameworks">Frameworks &amp; Libraries (comma separated)</label>
              <input type="text" id="editSkillFrameworks" class="form-control">
            </div>

            <div class="form-group">
              <label class="form-label" for="editSkillTools">Tools &amp; Databases (comma separated)</label>
              <input type="text" id="editSkillTools" class="form-control">
            </div>
          </div>

          <!-- Tab 5: Experience & Projects -->
          <div class="tab-panel" data-panel="experience">
            <div class="form-group">
              <label class="form-label" for="editWorkExp">Work Experience (one per line: Role | Company | Period | Location | Description)</label>
              <textarea id="editWorkExp" class="form-control" rows="3"></textarea>
            </div>

            <div class="form-group">
              <label class="form-label" for="editInternships">Internships (one per line: Role | Organization | Period | Description)</label>
              <textarea id="editInternships" class="form-control" rows="3"></textarea>
            </div>

            <div class="form-group">
              <label class="form-label" for="editProjects">Projects (one per line: Name | Tech Stack | Year | Description)</label>
              <textarea id="editProjects" class="form-control" rows="3"></textarea>
            </div>

            <div class="form-group">
              <label class="form-label" for="editCertifications">Certifications (one per line: Name | Issuer | Year)</label>
              <textarea id="editCertifications" class="form-control" rows="3"></textarea>
            </div>

            <div class="form-group">
              <label class="form-label" for="editAchievements">Achievements (one per line)</label>
              <textarea id="editAchievements" class="form-control" rows="3"></textarea>
            </div>
          </div>
        </form>

        <div class="modal-footer">
          <button type="button" class="btn btn-sm btn-danger-outline" id="resetProfileBtn">Reset to Sample Data</button>
          <div style="display:flex;gap:10px;">
            <button type="button" class="btn btn-sm btn-outline" id="cancelEditModalBtn">Cancel</button>
            <button type="submit" form="editProfileForm" class="btn btn-sm btn-primary">Save Changes</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Tab switching
    modal.querySelectorAll(".modal-tab").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        const target = tabBtn.getAttribute("data-tab");
        modal.querySelectorAll(".modal-tab").forEach((b) => b.classList.remove("active"));
        modal.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
        tabBtn.classList.add("active");
        modal.querySelector(`.tab-panel[data-panel="${target}"]`)?.classList.add("active");
      });
    });

    // Live DOB -> Age calculation inside modal
    const dobInput = document.getElementById("editDob");
    const agePreview = document.getElementById("editAgePreview");
    dobInput?.addEventListener("input", () => {
      const age = calculateAge(dobInput.value);
      agePreview.value = age !== null ? `${age} Years` : "Enter a valid date of birth";
    });

    // Photo upload resized to <= 320px for safe localStorage size
    document.getElementById("editPhotoInput")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const size = 320;
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");
          const minDim = Math.min(img.width, img.height);
          const sx = (img.width - minDim) / 2;
          const sy = (img.height - minDim) / 2;
          ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);
          tempPhotoData = canvas.toDataURL("image/jpeg", 0.85);
          document.getElementById("editPhotoPreview").src = tempPhotoData;
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("resetPhotoBtn")?.addEventListener("click", () => {
      tempPhotoData = "assets/profile.svg";
      document.getElementById("editPhotoPreview").src = tempPhotoData;
      document.getElementById("editPhotoInput").value = "";
    });

    const closeModal = () => modal.classList.remove("open");
    document.getElementById("closeEditModalBtn")?.addEventListener("click", closeModal);
    document.getElementById("cancelEditModalBtn")?.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.getElementById("resetProfileBtn")?.addEventListener("click", () => {
      const fresh = resetProfileData();
      populateEditModal(fresh);
      renderCurrentPage();
      closeModal();
      showToast("Sample profile data restored.");
    });

    document.getElementById("editProfileForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const current = getProfileData();
      const updated = {
        ...current,
        photo: tempPhotoData || current.photo,
        fullName: document.getElementById("editFullName").value.trim() || current.fullName,
        title: document.getElementById("editTitle").value.trim() || current.title,
        experienceYears: document.getElementById("editExpYears").value.trim(),
        projectsCount: document.getElementById("editProjectsCount").value.trim(),
        shortIntro: document.getElementById("editShortIntro").value.trim(),
        aboutIntro: document.getElementById("editAboutIntro").value.trim(),
        careerObjective: document.getElementById("editObjective").value.trim(),
        dob: document.getElementById("editDob").value,
        gender: document.getElementById("editGender").value,
        nationality: document.getElementById("editNationality").value.trim(),
        occupation: document.getElementById("editOccupation").value.trim(),
        locationShort: document.getElementById("editLocationShort").value.trim(),
        languages: linesToArray(document.getElementById("editLanguages").value),
        hobbies: linesToArray(document.getElementById("editHobbies").value),
        strengths: document
          .getElementById("editStrengths")
          .value.split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        declaration: document.getElementById("editDeclaration").value.trim(),
        bioPlace: document.getElementById("editBioPlace").value.trim(),
        bioDate: document.getElementById("editBioDate").value,
        email: document.getElementById("editEmail").value.trim(),
        phone: document.getElementById("editPhone").value.trim(),
        address: document.getElementById("editAddress").value.trim(),
        linkedin: document.getElementById("editLinkedin").value.trim(),
        github: document.getElementById("editGithub").value.trim(),
        education: textToPipeRows(document.getElementById("editEducation").value, [
          "degree",
          "institution",
          "board",
          "year",
          "score"
        ]),
        skills: {
          languages: linesToArray(document.getElementById("editSkillLangs").value),
          frameworks: linesToArray(document.getElementById("editSkillFrameworks").value),
          tools: linesToArray(document.getElementById("editSkillTools").value)
        },
        workExperience: textToPipeRows(document.getElementById("editWorkExp").value, [
          "role",
          "company",
          "period",
          "location",
          "description"
        ]),
        internships: textToPipeRows(document.getElementById("editInternships").value, [
          "role",
          "organization",
          "period",
          "description"
        ]),
        projects: textToPipeRows(document.getElementById("editProjects").value, [
          "name",
          "tech",
          "period",
          "description"
        ]),
        certifications: textToPipeRows(document.getElementById("editCertifications").value, [
          "name",
          "issuer",
          "year"
        ]),
        achievements: document
          .getElementById("editAchievements")
          .value.split("\n")
          .map((s) => s.trim())
          .filter(Boolean)
      };

      saveProfileData(updated);
      renderCurrentPage();
      closeModal();
      showToast("Personal details saved to localStorage!");
    });
  }

  function populateEditModal(profile) {
    tempPhotoData = profile.photo || "assets/profile.svg";
    document.getElementById("editPhotoPreview").src = tempPhotoData;
    document.getElementById("editFullName").value = profile.fullName || "";
    document.getElementById("editTitle").value = profile.title || "";
    document.getElementById("editExpYears").value = profile.experienceYears || "";
    document.getElementById("editProjectsCount").value = profile.projectsCount || "";
    document.getElementById("editShortIntro").value = profile.shortIntro || "";
    document.getElementById("editAboutIntro").value = profile.aboutIntro || "";
    document.getElementById("editObjective").value = profile.careerObjective || "";

    document.getElementById("editDob").value = profile.dob || "";
    const age = calculateAge(profile.dob);
    document.getElementById("editAgePreview").value =
      age !== null ? `${age} Years` : "Enter a valid date of birth";
    document.getElementById("editGender").value = profile.gender || "Male";
    document.getElementById("editNationality").value = profile.nationality || "";
    document.getElementById("editOccupation").value = profile.occupation || "";
    document.getElementById("editLocationShort").value = profile.locationShort || "";
    document.getElementById("editLanguages").value = (profile.languages || []).join(", ");
    document.getElementById("editHobbies").value = (profile.hobbies || []).join(", ");
    document.getElementById("editStrengths").value = arrayToLines(profile.strengths);
    document.getElementById("editDeclaration").value = profile.declaration || "";
    document.getElementById("editBioPlace").value = profile.bioPlace || "";
    document.getElementById("editBioDate").value = profile.bioDate || "";

    document.getElementById("editEmail").value = profile.email || "";
    document.getElementById("editPhone").value = profile.phone || "";
    document.getElementById("editAddress").value = profile.address || "";
    document.getElementById("editLinkedin").value = profile.linkedin || "";
    document.getElementById("editGithub").value = profile.github || "";

    document.getElementById("editEducation").value = pipeRowsToText(profile.education, [
      "degree",
      "institution",
      "board",
      "year",
      "score"
    ]);
    document.getElementById("editSkillLangs").value = (profile.skills?.languages || []).join(", ");
    document.getElementById("editSkillFrameworks").value = (profile.skills?.frameworks || []).join(", ");
    document.getElementById("editSkillTools").value = (profile.skills?.tools || []).join(", ");

    document.getElementById("editWorkExp").value = pipeRowsToText(profile.workExperience, [
      "role",
      "company",
      "period",
      "location",
      "description"
    ]);
    document.getElementById("editInternships").value = pipeRowsToText(profile.internships, [
      "role",
      "organization",
      "period",
      "description"
    ]);
    document.getElementById("editProjects").value = pipeRowsToText(profile.projects, [
      "name",
      "tech",
      "period",
      "description"
    ]);
    document.getElementById("editCertifications").value = pipeRowsToText(
      profile.certifications,
      ["name", "issuer", "year"]
    );
    document.getElementById("editAchievements").value = arrayToLines(profile.achievements);
  }

  function openEditModal() {
    ensureEditModalExists();
    populateEditModal(getProfileData());
    document.getElementById("editProfileModal").classList.add("open");
  }

  /* ------------------------------------------------------------------------
     Zero-Dependency Client-Side PDF 1.4 Generator (Works Offline & Online)
     ------------------------------------------------------------------------ */
  function sanitizePdfText(str) {
    return String(str ?? "")
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\u2022/g, "*")
      .replace(/\u20B9/g, "INR ")
      .replace(/[^\x20-\x7E]/g, " ");
  }

  function pdfEscape(str) {
    return sanitizePdfText(str)
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)");
  }

  class SimplePDF {
    constructor() {
      this.pageWidth = 595.28;
      this.pageHeight = 841.89;
      this.marginX = 46;
      this.topY = 792;
      this.bottomY = 54;
      this.pages = [[]];
      this.y = this.topY;
    }

    get currentOps() {
      return this.pages[this.pages.length - 1];
    }

    ensureSpace(needed) {
      if (this.y - needed < this.bottomY) {
        this.pages.push([]);
        this.y = this.topY;
      }
    }

    drawRect(x, y, w, h, r, g, b) {
      this.currentOps.push(
        `q ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg ${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f Q`
      );
    }

    drawLine(x1, y1, x2, y2, r, g, b, width = 0.8) {
      this.currentOps.push(
        `q ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} RG ${width.toFixed(2)} w ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S Q`
      );
    }

    drawText(text, x, y, size = 10, bold = false, rgb = [0.06, 0.09, 0.16]) {
      const font = bold ? "/F2" : "/F1";
      this.currentOps.push(
        `BT ${font} ${size} Tf ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${pdfEscape(text)}) Tj ET`
      );
    }

    wrapText(text, maxWidth, fontSize) {
      const clean = sanitizePdfText(text).trim();
      if (!clean) return [];
      const approxCharWidth = fontSize * 0.51;
      const maxChars = Math.max(20, Math.floor(maxWidth / approxCharWidth));
      const words = clean.split(/\s+/);
      const lines = [];
      let line = "";

      for (const word of words) {
        const candidate = line ? `${line} ${word}` : word;
        if (candidate.length <= maxChars) {
          line = candidate;
        } else {
          if (line) lines.push(line);
          line = word;
        }
      }
      if (line) lines.push(line);
      return lines;
    }

    addHeaderBanner(title, subtitle) {
      this.drawRect(0, this.pageHeight - 96, this.pageWidth, 96, 0.114, 0.306, 0.847);
      this.drawText(title, this.marginX, this.pageHeight - 44, 20, true, [1, 1, 1]);
      this.drawText(subtitle, this.marginX, this.pageHeight - 68, 11, false, [0.86, 0.92, 1]);
      this.y = this.pageHeight - 122;
    }

    addSectionTitle(label) {
      this.ensureSpace(28);
      this.y -= 6;
      this.drawText(label.toUpperCase(), this.marginX, this.y, 11, true, [0.114, 0.306, 0.847]);
      this.y -= 5;
      this.drawLine(this.marginX, this.y, this.pageWidth - this.marginX, this.y, 0.75, 0.85, 0.98, 1.1);
      this.y -= 14;
    }

    addParagraph(text, size = 10, bold = false, rgb = [0.22, 0.27, 0.36], indent = 0) {
      const usableW = this.pageWidth - this.marginX * 2 - indent;
      const lines = this.wrapText(text, usableW, size);
      const lh = size + 4;
      for (const line of lines) {
        this.ensureSpace(lh);
        this.drawText(line, this.marginX + indent, this.y, size, bold, rgb);
        this.y -= lh;
      }
      this.y -= 3;
    }

    addKeyValue(label, value) {
      const labelW = 155;
      const valX = this.marginX + labelW;
      const usableW = this.pageWidth - this.marginX - valX;
      const lines = this.wrapText(value || "N/A", usableW, 10);
      const lh = 14;
      this.ensureSpace(Math.max(1, lines.length) * lh + 4);
      this.drawText(`${label}:`, this.marginX, this.y, 10, true, [0.08, 0.12, 0.2]);
      if (lines.length === 0) {
        this.y -= lh;
      } else {
        lines.forEach((line, i) => {
          if (i > 0) this.ensureSpace(lh);
          this.drawText(line, valX, this.y, 10, false, [0.25, 0.3, 0.38]);
          this.y -= lh;
        });
      }
      this.y -= 3;
    }

    buildBlob() {
      const objects = [];
      const addObj = (body) => {
        objects.push(body);
        return objects.length;
      };

      const fontRegularId = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
      const fontBoldId = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");
      const pagesIdPlaceholder = addObj("");
      const pageIds = [];

      for (const ops of this.pages) {
        const stream = ops.join("\n");
        const contentId = addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
        const pageId = addObj(
          `<< /Type /Page /Parent ${pagesIdPlaceholder} 0 R /MediaBox [0 0 ${this.pageWidth} ${this.pageHeight}] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`
        );
        pageIds.push(pageId);
      }

      objects[pagesIdPlaceholder - 1] = `<< /Type /Pages /Kids [${pageIds
        .map((id) => `${id} 0 R`)
        .join(" ")}] /Count ${pageIds.length} >>`;

      const catalogId = addObj(`<< /Type /Catalog /Pages ${pagesIdPlaceholder} 0 R >>`);

      let pdf = "%PDF-1.4\n";
      const offsets = [0];
      for (let i = 0; i < objects.length; i++) {
        offsets.push(pdf.length);
        pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
      }

      const xrefOffset = pdf.length;
      pdf += `xref\n0 ${objects.length + 1}\n`;
      pdf += "0000000000 65535 f \n";
      for (let i = 1; i <= objects.length; i++) {
        pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
      }
      pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

      const bytes = new Uint8Array(pdf.length);
      for (let i = 0; i < pdf.length; i++) {
        bytes[i] = pdf.charCodeAt(i) & 0xff;
      }
      return new Blob([bytes], { type: "application/pdf" });
    }
  }

  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function exportResumePDF(profile) {
    const pdf = new SimplePDF();
    const age = calculateAge(profile.dob);
    pdf.addHeaderBanner(
      profile.fullName,
      `${profile.title} | ${profile.email} | ${profile.phone}`
    );

    pdf.addSectionTitle("Personal & Contact Information");
    pdf.addKeyValue("Email / Phone", `${profile.email} | ${profile.phone}`);
    pdf.addKeyValue("Location", profile.address);
    pdf.addKeyValue(
      "DOB / Age / Nationality",
      `${formatDisplayDate(profile.dob)}${age !== null ? ` (${age} Years)` : ""} | ${profile.nationality}`
    );
    pdf.addKeyValue("Links", `LinkedIn: ${profile.linkedin} | GitHub: ${profile.github}`);

    pdf.addSectionTitle("Career Objective");
    pdf.addParagraph(profile.careerObjective);

    pdf.addSectionTitle("Work Experience");
    (profile.workExperience || []).forEach((w) => {
      pdf.addParagraph(`${w.role} — ${w.company} (${w.period}) | ${w.location}`, 10, true, [0.06, 0.09, 0.16]);
      pdf.addParagraph(w.description, 9.5, false, [0.25, 0.3, 0.38], 10);
    });

    pdf.addSectionTitle("Educational Qualifications");
    (profile.education || []).forEach((e) => {
      pdf.addParagraph(
        `* ${e.degree} — ${e.institution} (${e.board}, ${e.year}) | Score: ${e.score}`,
        9.8,
        false,
        [0.18, 0.22, 0.3]
      );
    });

    pdf.addSectionTitle("Technical Skills");
    pdf.addKeyValue("Languages & Core", (profile.skills?.languages || []).join(", "));
    pdf.addKeyValue("Frameworks", (profile.skills?.frameworks || []).join(", "));
    pdf.addKeyValue("Tools & Databases", (profile.skills?.tools || []).join(", "));

    pdf.addSectionTitle("Projects");
    (profile.projects || []).forEach((p) => {
      pdf.addParagraph(`${p.name} (${p.period}) — [${p.tech}]`, 10, true, [0.06, 0.09, 0.16]);
      pdf.addParagraph(p.description, 9.5, false, [0.25, 0.3, 0.38], 10);
    });

    pdf.addSectionTitle("Internships");
    (profile.internships || []).forEach((i) => {
      pdf.addParagraph(`${i.role} — ${i.organization} (${i.period})`, 10, true, [0.06, 0.09, 0.16]);
      pdf.addParagraph(i.description, 9.5, false, [0.25, 0.3, 0.38], 10);
    });

    pdf.addSectionTitle("Certifications & Achievements");
    (profile.certifications || []).forEach((c) => {
      pdf.addParagraph(`* ${c.name} — ${c.issuer} (${c.year})`, 9.6);
    });
    (profile.achievements || []).forEach((a) => {
      pdf.addParagraph(`* ${a}`, 9.6);
    });

    const safeName = (profile.fullName || "Resume").replace(/[^a-z0-9]+/gi, "_");
    triggerBlobDownload(pdf.buildBlob(), `${safeName}_Resume.pdf`);
    showToast("Resume PDF downloaded!");
  }

  function exportBioDataPDF(profile) {
    const pdf = new SimplePDF();
    const age = calculateAge(profile.dob);
    pdf.addHeaderBanner("BIO-DATA", `${profile.fullName} — ${profile.occupation}`);

    pdf.addSectionTitle("Personal Details");
    pdf.addKeyValue("Full Name", profile.fullName);
    pdf.addKeyValue("Date of Birth", formatDisplayDate(profile.dob));
    pdf.addKeyValue("Age", age !== null ? `${age} Years` : "N/A");
    pdf.addKeyValue("Gender", profile.gender);
    pdf.addKeyValue("Nationality", profile.nationality);
    pdf.addKeyValue("Occupation", profile.occupation);
    pdf.addKeyValue("Residential Address", profile.address);
    pdf.addKeyValue("Email ID", profile.email);
    pdf.addKeyValue("Phone Number", profile.phone);

    pdf.addSectionTitle("Qualifications & Background");
    const eduText = (profile.education || [])
      .map((e) => `${e.degree} (${e.institution}, ${e.year}, ${e.score})`)
      .join("; ");
    pdf.addKeyValue("Education", eduText);
    pdf.addKeyValue("Languages Known", (profile.languages || []).join(", "));
    pdf.addKeyValue("Hobbies & Interests", (profile.hobbies || []).join(", "));

    pdf.addSectionTitle("Declaration");
    pdf.addParagraph(profile.declaration, 10, false, [0.18, 0.22, 0.3]);
    pdf.y -= 10;
    pdf.addKeyValue("Place", profile.bioPlace);
    pdf.addKeyValue("Date", formatDisplayDate(profile.bioDate));
    pdf.y -= 8;
    pdf.addParagraph(`Signature: ${profile.fullName}`, 10.5, true, [0.114, 0.306, 0.847]);

    const safeName = (profile.fullName || "BioData").replace(/[^a-z0-9]+/gi, "_");
    triggerBlobDownload(pdf.buildBlob(), `${safeName}_BioData.pdf`);
    showToast("Bio-Data PDF downloaded!");
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal & Global Action Bindings
     ------------------------------------------------------------------------ */
  function setupRevealAnimations() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => observer.observe(el));
  }

  function setupPageButtons() {
    document.querySelectorAll("[data-action='download-resume']").forEach((btn) => {
      btn.addEventListener("click", () => exportResumePDF(getProfileData()));
    });
    document.querySelectorAll("[data-action='download-biodata']").forEach((btn) => {
      btn.addEventListener("click", () => exportBioDataPDF(getProfileData()));
    });
    document.querySelectorAll("[data-action='print-page']").forEach((btn) => {
      btn.addEventListener("click", () => window.print());
    });
    document.querySelectorAll("[data-action='edit-profile']").forEach((btn) => {
      btn.addEventListener("click", openEditModal);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderCurrentPage();
    setupContactForm();
    setupPageButtons();
    setupRevealAnimations();
  });
})();
