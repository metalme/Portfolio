(() => {
  const THEME_KEY = "portfolio-theme";
  const LANG_KEY = "portfolio-lang";
  const SIDEBAR_KEY = "portfolio-sidebar";

  // ================= I18N (ES / EN) =================
  const TRANSLATIONS_EN = {
    "meta.title.home": "Brayan Alexander Rincón Martínez | Portfolio",
    "meta.title.exp": "Experience | Brayan Alexander Rincón Martínez",
    "nav.home": "Home",
    "nav.experience": "Experience",
    "nav.education": "Education",
    "nav.projects": "Projects",
    "nav.certifications": "Certifications",
    "nav.contact": "Contact",
    "top.cv": "Download CV",
    "hero.status": "Active Internship • Cartagena, CO",
    "hero.kicker": "Software & Tools Developer",
    "hero.role": "Software Developer in Training",
    "hero.tag1": "IT Support",
    "hero.tag2": "Problem Solving",
    "hero.tag3": "Web Development",
    "hero.intro":
      "Passionate about technology and software engineering. I combine technical analysis, relational databases, and web development to build reliable tools and digital solutions that deliver real value.",
    "hero.ctaProjects": "View my projects",
    "hero.ctaExperience": "Explore career path",
    "strip.s1.title": "Problem Solving",
    "strip.s1.desc": "Structured analysis to deliver effective technical solutions.",
    "strip.s2.title": "Teamwork",
    "strip.s2.desc": "Consistent collaboration to achieve shared goals.",
    "strip.s3.title": "Analytical Thinking",
    "strip.s3.desc": "Data-driven decisions for complex workflows.",
    "strip.s4.title": "Software Development",
    "strip.s4.desc": "Programming logic, relational databases, and web apps.",
    "strip.s5.title": "Clear Communication",
    "strip.s5.desc": "Active listening and clear user-centered communication.",
    "strip.s6.title": "Continuous Learning",
    "strip.s6.desc": "Fast adaptation to new tools, frameworks, and languages.",
    "exp.kicker": "// Career Path",
    "exp.title": "Experience",
    "exp.intro":
      "My career combines IT support, high-demand operational environments, and digital platform development.",
    "exp.card1.badge": "Ongoing • Dec 2026 – Present",
    "exp.card1.title": "Platform Development Intern",
    "exp.card1.org": "Universidad del Sinú – Cartagena Campus",
    "exp.card1.desc":
      "Professional internship in Virtual Learning Environments supporting the design, implementation, and continuous improvement of educational digital platforms.",
    "exp.card2.title": "Junior Software Developer",
    "exp.card2.org": "ASM Business • Full-Stack & Databases",
    "exp.card2.desc":
      "Relational modeling in MySQL, frontend and backend feature development with React and Node.js, and support for production deployments.",
    "exp.ctaDesc":
      "Explore my technical evolution tree, transferable skills, and full labor history in a dedicated interactive timeline.",
    "exp.ctaBtn": "View full timeline",
    "edu.kicker": "// Academic Background",
    "edu.title": "Education",
    "edu.intro":
      "Academic foundation focused on software engineering, systems analysis, data architecture, and critical thinking.",
    "edu.statusActive": "In progress",
    "edu.statusDone": "Completed",
    "edu.c1.title": "Software Development Technologist",
    "edu.c1.year": "Expected graduation: 2027",
    "edu.c1.b1": "Software Analysis and Development",
    "edu.c1.b2": "Systems analysis and design",
    "edu.c1.b3": "Web and desktop application development",
    "edu.c1.b4": "Database design and administration",
    "edu.c1.b5": "Object-oriented programming and software methodologies",
    "edu.c1.b6": "Professional internship since Dec 9, 2026 in Virtual Environments",
    "edu.c2.badge": "5 semesters completed",
    "edu.c2.title": "Higher Technician in Computer Science",
    "edu.c2.b1": "Programming fundamentals and computer architecture",
    "edu.c2.b2": "Software development and data analysis",
    "edu.c2.b3": "Operating systems, networking, and technical support",
    "edu.c3.title": "High School Diploma in Social Sciences",
    "edu.c3.b1": "Official high school validation",
    "edu.c3.b2": "Academic training in Social Sciences",
    "edu.c4.title": "Technical High School in Social Sciences",
    "edu.c4.b1": "Successful completion of technical secondary education",
    "edu.c4.b2": "Research, analytical, and communication competencies",
    "proj.kicker": "// Portfolio",
    "proj.title": "Projects",
    "proj.intro":
      "Real-world solutions built from problem analysis and database modeling through to the final interface.",
    "proj.p1.mediaBadge": "6 screenshots available",
    "proj.p1.chip": "Featured Project • Live Demo",
    "proj.p1.summary":
      "Full-stack web platform designed to connect entrepreneurs with investors through multi-step registration, filtered search, live metrics, and a resource library.",
    "proj.case.problemLabel": "Problem",
    "proj.case.solutionLabel": "Solution & Role",
    "proj.p1.problem":
      "Entrepreneurs with viable ventures lack a structured, verifiable channel to present projects to investors filtered by stage and sector.",
    "proj.p1.solution":
      "MySQL relational database modeling, Node.js/Express API with Cloudinary, entrepreneur metrics dashboard, and content moderation panel.",
    "proj.p1.b1": "Multi-step onboarding and separate verification flows for founders and investors.",
    "proj.p1.b2": "Advanced filtered search and Entrepreneur Pro dashboard with market trends.",
    "proj.p1.b3": "Integrated resource library (Pitch Deck, Legal Tech) and content moderation.",
    "proj.p1.demoBtn": "Open Live Demo ↗",
    "proj.p1.galleryBtn": "View gallery (6)",
    "proj.githubBtn": "GitHub",
    "proj.wipBadge": "In Progress • Institutional Project",
    "proj.privateRepo": "🔒 Private institutional",
    "proj.p2.mediaBadge": "3 sample views",
    "proj.p2.title": "Multi-Agent Pedagogical Factory (ADK)",
    "proj.p2.summary":
      "Institutional multi-agent platform built with Google ADK and a web portal to generate virtual course deliverables from academic syllabi with accessibility checks.",
    "proj.p2.problem":
      "Manually authoring guides, OVA storyboards, scripts, and assessments from each syllabus takes weeks of repetitive work in virtual learning teams.",
    "proj.p2.solution":
      "Sequential Python agent orchestration (Google ADK + LiteLLM), role-based web portal, DOCX/PDF/GIFT exports, and n8n automation pipelines.",
    "proj.p2.b1": "Guided generation of Course Design, Learning Path, OVA Storyboard, and GIFT banks.",
    "proj.p2.b2": "PDF/OVA accessibility validator and faculty review/approval workflow.",
    "proj.p2.b3": "Demo-mode screenshots using synthetic data only (zero institutional PII exposed).",
    "proj.p2.galleryBtn": "View screenshots (3)",
    "proj.p3.mediaBadge": "3 public views",
    "proj.p3.title": "Undergraduate Clearance Portal (Paz y Salvo)",
    "proj.p3.summary":
      "Institutional web platform digitizing graduation clearance approvals across 5 university departments and generating official double-sided PDF certificates.",
    "proj.p3.problem":
      "Manual clearance approvals across 5 administrative areas caused delays, queues, and poor real-time visibility for graduating students.",
    "proj.p3.solution":
      "Full-stack Next.js 16 + TypeScript + Prisma + Neon PostgreSQL architecture with 3 roles (Student, Departments, Admin) and official PDF generation (pdf-lib).",
    "proj.p3.b1": "Online registration across 23 academic programs with real-time tracking of 5 digital stamps.",
    "proj.p3.b2": "Dedicated dashboards for 5 university departments plus Academic Registry control.",
    "proj.p3.b3": "Screenshots limited strictly to the public access portal to protect sensitive data.",
    "proj.p3.galleryBtn": "View screenshots (3)",
    "work.kicker": "// Engineering",
    "work.title": "How I build software",
    "work.intro":
      "A structured engineering workflow focused on building maintainable, secure, user-centered tools.",
    "work.s1.title": "Analysis & Data Modeling",
    "work.s1.desc":
      "Clear problem scoping, requirement definition, and normalized relational database design before writing code.",
    "work.s2.title": "Modular Code & Git Workflow",
    "work.s2.desc":
      "Clean code, responsive interfaces, and structured Git/GitHub version control with incremental, maintainable deliveries.",
    "work.s3.title": "Security & Validation",
    "work.s3.desc":
      "Access controls, input validation, error handling, and end-to-end functional flow verification.",
    "work.s4.title": "Deployment & AI Productivity",
    "work.s4.desc":
      "Clean releases, clear technical documentation, and responsible use of Generative AI to speed up testing and diagnostics.",
    "cert.kicker": "// Credentials",
    "cert.title": "Courses & Certifications",
    "cert.intro":
      "Recent training strengthening my profile in software development, cybersecurity, generative AI, and decision-making.",
    "cert.f.all": "All (5)",
    "cert.f.dev": "Development",
    "cert.f.sec": "Cybersecurity",
    "cert.f.ai": "AI & Strategy",
    "cert.c1.title": "Mobile Development Analysis with App Inventor",
    "cert.c1.b1": "Android mobile application development using App Inventor.",
    "cert.c1.b2": "Graphical interface design and block-based programming logic.",
    "cert.c1.b3": "Feature design tailored to mobile devices.",
    "cert.c2.title": "IT Controls & Information Security",
    "cert.c2.b1": "Information security fundamentals and IT risk management.",
    "cert.c2.b2": "Access controls and data protection practices.",
    "cert.c2.b3": "Cybersecurity best practices across devices and networks.",
    "cert.c3.meta": "Coursera • May 2025 – June 2025",
    "cert.c3.b1": "Generative AI fundamentals and structured prompt engineering.",
    "cert.c3.b2": "Optimizing prompts for productivity and workflow automation.",
    "cert.c3.b3": "Responsible use and best practices for AI tools.",
    "cert.c4.title": "Effective Problem Solving & Decision Making",
    "cert.c4.meta": "Coursera • May 2025",
    "cert.c4.b1": "Structured analytical methods, critical thinking, and prioritization.",
    "cert.c4.b2": "Effective resolution of complex workplace scenarios.",
    "cert.c5.meta": "Hacker Mentor Academy • August 2024",
    "cert.c5.b1": "Wireless network security and WiFi vulnerability assessment.",
    "cert.c5.b2": "Pentesting concepts and network hardening best practices.",
    "cert.c5.note":
      "Ethical and educational focus aimed at evaluating and strengthening wireless network security.",
    "stack.kicker": "// Stack & Skills",
    "stack.title": "Layered technical stack",
    "stack.intro":
      "Technologies organized by engineering layer alongside core transferable skills.",
    "stack.l1.title": "Frontend & UI",
    "stack.l2.title": "Backend & Data",
    "stack.l2.c3": "Relational Modeling",
    "stack.l3.title": "Tools, IT & Security",
    "stack.l3.c2": "IT Support",
    "stack.l3.c3": "Networking & Diagnostics",
    "stack.l3.c4": "Information Security",
    "stack.l4.title": "Applied AI & Agents",
    "stack.l4.c2": "Generative AI",
    "stack.l4.c3": "Workflow Automation",
    "stack.l4.c4": "Technical Documentation",
    "stack.softTitle": "Transferable Skills & Languages",
    "stack.soft1": "Analytical thinking",
    "stack.soft2": "Problem solving",
    "stack.soft3": "Decision making",
    "stack.soft4": "Teamwork & SLA focus",
    "stack.soft5": "Information protection",
    "stack.soft6": "Spanish (Native) • English",
    "contact.kicker": "// Contact",
    "contact.title": "Let's talk",
    "contact.intro":
      "Have an opportunity, project, or collaboration in mind? I'd be glad to hear from you and contribute to your team.",
    "contact.cardTitle": "Open to software & tech opportunities",
    "contact.cardDesc":
      "Available for web development projects, internal tools, and software engineering or IT support opportunities in Cartagena or remote.",
    "contact.sendBtn": "Send email",
    "contact.copyBtn": "Copy email",
    "contact.emailLabel": "Email",
    "footer.top": "Back to top",
    "footer.exp": "Career path",
    "gallery.title": "Conecta Emprendedores — Gallery",
    "gallery.subtitle":
      "Click any screenshot to enlarge it and navigate with your keyboard arrows.",
    "gallery.cap1": "1. Main Landing Page",
    "gallery.cap2": "2. Resources Module",
    "gallery.cap3": "3. Entrepreneur Registration",
    "gallery.cap4": "4. Multi-step Investor Registration",
    "gallery.cap5": "5. Secure Login Screen",
    "gallery.cap6": "6. Entrepreneur Pro Dashboard",
    "expPage.back": "Back to portfolio",
    "expPage.kicker": "// Technical Growth",
    "expPage.title": "Career Path & Experience",
    "expPage.intro":
      "A structured overview of my technical evolution, transferable strengths, and every role that shaped my software developer profile.",
    "expPage.n1.level": "LEVEL 1 // CORE OPERATIONS",
    "expPage.n1.title": "Systems & Hardware Operations",
    "expPage.n1.desc":
      "Technical foundation operating CRM platforms in a call center environment, supervising audiovisual projection hardware, managing data, and supporting end users.",
    "expPage.n1.t1": "Information Systems",
    "expPage.n1.t3": "Data Management",
    "expPage.n2.level": "LEVEL 2 // DATA ARCHITECTURE",
    "expPage.n2.title": "Relational Database Modeling",
    "expPage.n2.desc":
      "Transition into software architecture through designing, normalizing, optimizing, and structuring relational database models for real tech projects.",
    "expPage.n2.t2": "Relational Design",
    "expPage.n2.t3": "SQL Optimization",
    "expPage.n3.level": "LEVEL 3 // FULL-STACK & DEPLOYMENT",
    "expPage.n3.title": "Junior Software Developer",
    "expPage.n3.desc":
      "Active participation across the full development lifecycle: UI development, backend logic, database integration, and continuous production deployments.",
    "expPage.n3.t4": "Deployments",
    "expPage.n4.level": "LEVEL 4 // VIRTUAL ENVIRONMENTS (CURRENT)",
    "expPage.n4.title": "Platform Development Intern",
    "expPage.n4.org": "[Universidad del Sinú | Dec 2026 – Present]",
    "expPage.n4.desc":
      "Professional internship developing and improving educational digital platforms in Virtual Environments, applying software engineering best practices in a real academic setting.",
    "expPage.n4.t1": "Web Platforms",
    "expPage.n4.t2": "Virtual Environments",
    "expPage.n4.t3": "Institutional Teamwork",
    "expPage.perksKicker": "// Transferable Skills",
    "expPage.perksTitle": "Core Attributes",
    "expPage.p1.title": "Workflow & Bottleneck Management",
    "expPage.p1.origin": "Origin: Operations & Logistics",
    "expPage.p1.desc":
      "Coordinating cross-functional teams to reduce wait times and make timely decisions under pressure.",
    "expPage.p2.title": "Communication & Conflict Resolution",
    "expPage.p2.origin": "Origin: Customer Support (SLA)",
    "expPage.p2.desc":
      "Active listening and empathy to translate user needs into concrete, high-quality solutions.",
    "expPage.p3.title": "Precision & Attention to Detail",
    "expPage.p3.origin": "Origin: Hospitality & Audiovisual",
    "expPage.p3.desc":
      "Rigor in critical tasks where verification and strict compliance with technical protocols matter.",
    "expPage.p4.title": "Fast Learning & Adaptability",
    "expPage.p4.origin": "Origin: Cross-Sector Background",
    "expPage.p4.desc":
      "Proven ability to learn new tools, methodologies, and technologies quickly.",
    "expPage.questKicker": "// Active Mission",
    "expPage.questTitle": "Current Status",
    "expPage.questStatus": "ONGOING • SINCE DEC 9, 2026",
    "expPage.questHeading": "Professional Internship: Platform Development",
    "expPage.questDesc":
      "Intern in the Virtual Environments area at Universidad del Sinú – Cartagena Campus. Actively contributing to the development and enhancement of digital platforms in a real academic environment.",
    "expPage.questProgressLabel": "SENA Technologist Progress (2027)",
    "expPage.laborKicker": "// Work History",
    "expPage.laborTitle": "Work Experience",
    "expPage.laborIntro": "Key responsibilities and achievements across each professional stage.",
    "expPage.w1.tag": "💻 Professional Internship",
    "expPage.w1.title": "Platform Development Intern",
    "expPage.w1.b1": "Support in designing, implementing, and improving digital platforms and tech solutions.",
    "expPage.w1.b2": "Contributing to Virtual Environments operations to strengthen the educational experience.",
    "expPage.w1.b3": "Coordinating with institutional teams to gather needs and ship improvements.",
    "expPage.w1.b4": "Applying software development, databases, and problem solving in real scenarios.",
    "expPage.w1.meta": "Universidad del Sinú – Cartagena Campus (Cartagena, Colombia) | Virtual Environments | Dec 9, 2026 – Present",
    "expPage.w2.tag": "🍽️ Hospitality",
    "expPage.w2.title": "Restaurant Expeditor",
    "expPage.w2.b1": "Supervised dish dispatch ensuring punctuality, presentation, and quality standards.",
    "expPage.w2.b2": "Continuously optimized workflow between kitchen, pastry, and servers to minimize delays.",
    "expPage.w2.b3": "Coordinated multiple teams effectively during high-volume shifts.",
    "expPage.w2.b4": "Improved guest satisfaction through disciplined process control.",
    "expPage.w2.meta": "El Burlador Mediterráneo (Cartagena, Colombia) | Sep 2023 – Dec 6, 2026",
    "expPage.w3.title": "Call Center / Comprehensive Telephone Operator",
    "expPage.w3.b1": "Handled high inbound and outbound call volumes with optimized response times.",
    "expPage.w3.b2": "Operated CRM platforms for case tracking, data logging, and customer record updates.",
    "expPage.w3.b3": "Supported sales campaigns, data validation, and customer feedback surveys.",
    "expPage.w3.b4": "Met SLA protocols, quality metrics, and active listening standards.",
    "expPage.w4.tag": "🎬 Audiovisual",
    "expPage.w4.title": "Cinema General Staff / Operations Assistant",
    "expPage.w4.b1": "Monitored sound and projection systems to ensure reliable screenings.",
    "expPage.w4.b2": "Performed daily preventive maintenance and fast technical troubleshooting.",
    "expPage.w4.b3": "Managed box office service, sales, cash reconciliation, and inventory control.",
    "expPage.w4.b4": "Executed safety, evacuation protocols, and special event support.",
    "expPage.w5.tag": "💻 IT / Support",
    "expPage.w5.title": "Technical Support & Troubleshooting",
    "expPage.w5.b1": "Systematic hardware and software diagnostics to resolve root causes.",
    "expPage.w5.b2": "Clear step-by-step guidance for end users solving daily technical incidents.",
    "expPage.w5.b3": "Troubleshooting networks, drivers, operating systems, and desktop applications.",
    "expPage.w5.b4": "Documenting incidents and preventing recurring issues.",
    "expPage.w5.meta": "Accumulated Experience | IT Support & Technical Assistance",
    "repos.title": "Public GitHub Repositories",
    "repos.subtitle": "Synced live from github.com/metalme",
    "repos.viewAll": "View all",
    "form.title": "Send me a direct message",
    "form.subtitle": "Messages go straight to my inbox without leaving this page.",
    "form.nameLabel": "Name",
    "form.namePlaceholder": "Your name or company",
    "form.emailLabel": "Email address",
    "form.emailPlaceholder": "name@company.com",
    "form.topicLabel": "Topic",
    "form.opt1": "Job opportunity / IT role",
    "form.opt2": "Software project or tool",
    "form.opt3": "Technical collaboration",
    "form.opt4": "Other message",
    "form.msgLabel": "Message",
    "form.msgPlaceholder": "Tell me about the project, role, or idea...",
    "form.submit": "Send message",
    "cmd.placeholder": "Jump to a section or run an action...",
    "cmd.hintNav": "↑↓ navigate • Enter open",
  };

  // Guardar los textos originales en español antes de traducir
  const i18nNodes = Array.from(document.querySelectorAll("[data-i18n]"));
  i18nNodes.forEach((el) => {
    el.dataset.i18nEs = el.textContent;
  });

  const i18nPlaceholders = Array.from(document.querySelectorAll("[data-i18n-placeholder]"));
  i18nPlaceholders.forEach((el) => {
    el.dataset.i18nPlaceholderEs = el.getAttribute("placeholder") || "";
  });

  const langToggleBtn = document.querySelector(".lang-toggle");
  let currentLang = "es";
  const langChangeListeners = [];

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "es";
    document.documentElement.lang = currentLang;

    i18nNodes.forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      if (currentLang === "en" && TRANSLATIONS_EN[key]) {
        el.textContent = TRANSLATIONS_EN[key];
      } else if (el.dataset.i18nEs !== undefined) {
        el.textContent = el.dataset.i18nEs;
      }
    });

    i18nPlaceholders.forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (!key) return;
      if (currentLang === "en" && TRANSLATIONS_EN[key]) {
        el.setAttribute("placeholder", TRANSLATIONS_EN[key]);
      } else if (el.dataset.i18nPlaceholderEs !== undefined) {
        el.setAttribute("placeholder", el.dataset.i18nPlaceholderEs);
      }
    });

    if (langToggleBtn) {
      langToggleBtn.querySelectorAll(".lang-opt").forEach((opt) => {
        opt.classList.toggle("is-active", opt.getAttribute("data-lang") === currentLang);
      });
    }

    langChangeListeners.forEach((fn) => fn(currentLang));
  }

  const savedLang = localStorage.getItem(LANG_KEY);
  applyLanguage(savedLang === "en" ? "en" : "es");

  langToggleBtn?.addEventListener("click", () => {
    const nextLang = currentLang === "es" ? "en" : "es";
    applyLanguage(nextLang);
    localStorage.setItem(LANG_KEY, nextLang);
  });

  // ================= TEMA OSCURO / CLARO =================
  const themeToggles = document.querySelectorAll(".theme-toggle, .mobile-theme-btn");
  const mobileThemeIcon = document.querySelector(".mobile-theme-btn span");

  function applyTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("light-mode", isLight);
    themeToggles.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(isLight));
    });
    if (mobileThemeIcon) {
      mobileThemeIcon.textContent = isLight ? "☾" : "☼";
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  applyTheme(savedTheme === "light" ? "light" : "dark");

  themeToggles.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const nextTheme = document.body.classList.contains("light-mode") ? "dark" : "light";
      applyTheme(nextTheme);
      localStorage.setItem(THEME_KEY, nextTheme);
    });
  });

  // ================= SIDEBAR COLLAPSIBLE & HOVER REVEAL =================
  const mainSidebar = document.getElementById("mainSidebar");
  const sidebarHoverTrigger = document.getElementById("sidebarHoverTrigger");
  const sidebarEdgeZone = document.getElementById("sidebarEdgeZone");
  const sidebarPinBtn = document.getElementById("sidebarPinBtn");

  let hoverCloseTimer = null;
  let suppressHoverUntilLeave = false;

  function updateSidebarButtonLabels() {
    const collapsed = document.body.classList.contains("sidebar-collapsed");
    const en = currentLang === "en";
    if (sidebarPinBtn) {
      sidebarPinBtn.textContent = collapsed ? "📌" : "‹";
      const label = collapsed
        ? en
          ? "Pin sidebar open"
          : "Fijar menú lateral"
        : en
          ? "Hide sidebar (hover mode)"
          : "Ocultar menú lateral (modo hover)";
      sidebarPinBtn.setAttribute("aria-label", label);
      sidebarPinBtn.setAttribute("title", label);
      sidebarPinBtn.setAttribute("aria-pressed", String(!collapsed));
    }
    if (sidebarHoverTrigger) {
      const tLabel = en
        ? "Hover to open menu · Click to pin"
        : "Pasa el cursor para abrir el menú · Clic para fijar";
      sidebarHoverTrigger.setAttribute("aria-label", tLabel);
      sidebarHoverTrigger.setAttribute("title", tLabel);
    }
  }

  function setSidebarCollapsed(collapsed, save = true) {
    document.body.classList.toggle("sidebar-collapsed", collapsed);
    if (!collapsed) {
      document.body.classList.remove("sidebar-hover-open");
    }
    if (save) {
      localStorage.setItem(SIDEBAR_KEY, collapsed ? "collapsed" : "expanded");
    }
    updateSidebarButtonLabels();
  }

  if (mainSidebar && sidebarHoverTrigger) {
    // Por defecto inicia oculto en modo hover para mantener la pantalla limpia y despejada
    const savedSidebar = localStorage.getItem(SIDEBAR_KEY);
    setSidebarCollapsed(savedSidebar !== "expanded", false);

    function openHoverSidebar() {
      if (suppressHoverUntilLeave || !document.body.classList.contains("sidebar-collapsed")) return;
      clearTimeout(hoverCloseTimer);
      document.body.classList.add("sidebar-hover-open");
    }

    function scheduleCloseHoverSidebar() {
      clearTimeout(hoverCloseTimer);
      hoverCloseTimer = setTimeout(() => {
        document.body.classList.remove("sidebar-hover-open");
      }, 240);
    }

    sidebarHoverTrigger.addEventListener("mouseenter", openHoverSidebar);
    sidebarHoverTrigger.addEventListener("focus", openHoverSidebar);
    sidebarEdgeZone?.addEventListener("mouseenter", openHoverSidebar);
    mainSidebar.addEventListener("mouseenter", () => {
      clearTimeout(hoverCloseTimer);
    });
    mainSidebar.addEventListener("mouseleave", () => {
      suppressHoverUntilLeave = false;
      scheduleCloseHoverSidebar();
    });

    // Garantiza que al alejar el cursor del sidebar siempre se cierre suavemente sin quedarse abierto
    document.addEventListener(
      "mousemove",
      (e) => {
        if (suppressHoverUntilLeave && e.clientX > 175) {
          suppressHoverUntilLeave = false;
        }
        if (!document.body.classList.contains("sidebar-hover-open")) return;
        if (e.clientX > 175) {
          scheduleCloseHoverSidebar();
        } else {
          clearTimeout(hoverCloseTimer);
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      suppressHoverUntilLeave = false;
      if (document.body.classList.contains("sidebar-hover-open")) {
        scheduleCloseHoverSidebar();
      }
    });

    // Clic en el botón flotante fija el sidebar abierto
    sidebarHoverTrigger.addEventListener("click", () => {
      setSidebarCollapsed(false, true);
    });

    // Clic en el botón interno alterna entre fijado y oculto (modo hover)
    sidebarPinBtn?.addEventListener("click", () => {
      const isCollapsed = document.body.classList.contains("sidebar-collapsed");
      if (isCollapsed) {
        setSidebarCollapsed(false, true);
      } else {
        suppressHoverUntilLeave = true;
        document.body.classList.remove("sidebar-hover-open");
        setSidebarCollapsed(true, true);
      }
    });

    // Al hacer clic en un enlace en modo hover, ocultar suavemente para ver el contenido sin estorbo
    mainSidebar.querySelectorAll(".side-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (document.body.classList.contains("sidebar-collapsed")) {
          document.body.classList.remove("sidebar-hover-open");
        }
      });
    });

    langChangeListeners.push(updateSidebarButtonLabels);
  }

  // ================= SCROLL PROGRESS & ACTIVE NAV =================
  const progressBar = document.getElementById("scrollProgressBar");
  const sideLinks = Array.from(document.querySelectorAll(".side-link"));
  const localSections = sideLinks
    .map((link) => {
      const href = link.getAttribute("href") || "";
      if (!href.startsWith("#")) return null;
      return document.querySelector(href);
    })
    .filter(Boolean);

  function updateOnScroll() {
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    }

    if (localSections.length > 0) {
      let currentSection = localSections[0];
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        currentSection = localSections[localSections.length - 1];
      } else {
        localSections.forEach((section) => {
          const box = section.getBoundingClientRect();
          if (box.top <= 170) {
            currentSection = section;
          }
        });
      }

      sideLinks.forEach((link) => {
        const href = link.getAttribute("href") || "";
        if (!href.startsWith("#")) return;
        const active = href === `#${currentSection.id}`;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }
  }

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  window.addEventListener("resize", updateOnScroll, { passive: true });
  updateOnScroll();

  // ================= SCROLL REVEAL =================
  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length > 0 && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // ================= TOAST & COPY EMAIL =================
  const toast = document.getElementById("toast");
  let toastTimeout = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-copy-email");
      if (!email) return;
      const prefix = currentLang === "en" ? "✓ Email copied: " : "✓ Correo copiado: ";
      try {
        await navigator.clipboard.writeText(email);
        showToast(prefix + email);
      } catch {
        const input = document.createElement("input");
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
        showToast(prefix + email);
      }
    });
  });

  // ================= CERTIFICATION FILTERS =================
  const filterButtons = document.querySelectorAll(".filter-btn");
  const certCards = document.querySelectorAll(".cert-card");
  if (filterButtons.length > 0 && certCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.getAttribute("data-filter") || "all";
        filterButtons.forEach((btn) => btn.classList.toggle("is-active", btn === button));
        certCards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const shouldShow = filter === "all" || category === filter;
          card.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });
  }

  // ================= MULTI-PROJECT GALLERY & LIGHTBOX =================
  const overlay = document.getElementById("galleryOverlay");
  if (overlay) {
    const PROJECT_GALLERIES = {
      conecta: {
        titleEs: "Conecta Emprendedores — Galería",
        titleEn: "Conecta Emprendedores — Gallery",
        subEs: "Haz clic en cualquier captura para ampliarla y navegar con las flechas del teclado.",
        subEn: "Click any screenshot to enlarge it and navigate with your keyboard arrows.",
        slides: [
          {
            src: "assets/img/conecta-1.webp",
            es: "1. Landing Page principal",
            en: "1. Main Landing Page",
          },
          {
            src: "assets/img/conecta-2.webp",
            es: "2. Módulo de Recursos",
            en: "2. Resources Module",
          },
          {
            src: "assets/img/conecta-3.webp",
            es: "3. Registro de Emprendedor",
            en: "3. Entrepreneur Registration",
          },
          {
            src: "assets/img/conecta-4.webp",
            es: "4. Registro Multipaso de Inversor",
            en: "4. Multi-step Investor Registration",
          },
          {
            src: "assets/img/conecta-5.webp",
            es: "5. Inicio de Sesión",
            en: "5. Secure Login Screen",
          },
          {
            src: "assets/img/conecta-6.webp",
            es: "6. Dashboard Emprendedor Pro",
            en: "6. Entrepreneur Pro Dashboard",
          },
        ],
      },
      agentes: {
        titleEs: "Fábrica Pedagógica ADK — Vistas de Muestra (En construcción)",
        titleEn: "Multi-Agent Pedagogical Factory (ADK) — Sample Views (In Progress)",
        subEs: "Interfaz institucional con datos sintéticos de demostración (sin exposición de información privada).",
        subEn: "Institutional UI rendered with synthetic demo data only (zero private information exposed).",
        slides: [
          {
            src: "assets/img/agentes-1.webp",
            es: "1. Portal Institucional de Acceso ADK",
            en: "1. Institutional ADK Access Portal",
          },
          {
            src: "assets/img/agentes-2.webp",
            es: "2. Asistente Educativo Multi-Agente (Modo demostración)",
            en: "2. Multi-Agent Educational Assistant (Demo Mode)",
          },
          {
            src: "assets/img/agentes-3.webp",
            es: "3. Panel de Recursos y Entregables Generados (Muestra)",
            en: "3. Generated Deliverables Dashboard (Sample)",
          },
        ],
      },
      pazysalvo: {
        titleEs: "Sistema de Paz y Salvo Pregrado — Vistas Públicas (En construcción)",
        titleEn: "Undergraduate Clearance Portal — Public Views (In Progress)",
        subEs: "Capturas limitadas al portal público de ingreso para resguardar la privacidad institucional.",
        subEn: "Screenshots restricted strictly to the public access portal to protect institutional privacy.",
        slides: [
          {
            src: "assets/img/pazysalvo-1.webp",
            es: "1. Portal de Acceso — Ingreso de Estudiantes",
            en: "1. Access Portal — Student Sign-In",
          },
          {
            src: "assets/img/pazysalvo-2.webp",
            es: "2. Registro de Nuevo Estudiante (23 programas)",
            en: "2. New Student Registration (23 programs)",
          },
          {
            src: "assets/img/pazysalvo-3.webp",
            es: "3. Acceso para Funcionarios y 5 Dependencias",
            en: "3. Staff & 5 Departments Portal Access",
          },
        ],
      },
    };

    const galleryTriggers = document.querySelectorAll("[data-open-gallery]");
    const closeBtn = overlay.querySelector(".gallery-close");
    const galleryTitleEl = document.getElementById("galleryTitle");
    const gallerySubEl = document.getElementById("gallerySubtitle");
    const galleryGridEl = document.getElementById("galleryGrid");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = lightbox?.querySelector("img");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxCounter = document.getElementById("lightboxCounter");
    const lightboxClose = lightbox?.querySelector(".lightbox-close");
    const lightboxPrev = lightbox?.querySelector(".lightbox-prev");
    const lightboxNext = lightbox?.querySelector(".lightbox-next");

    let activeGalleryKey = "conecta";
    let activeSlides = PROJECT_GALLERIES.conecta.slides;
    let currentIndex = -1;
    let touchStartX = 0;

    function isLightboxOpen() {
      return lightbox && lightbox.getAttribute("aria-hidden") === "false";
    }

    function renderGalleryModal(key) {
      const config = PROJECT_GALLERIES[key] || PROJECT_GALLERIES.conecta;
      activeGalleryKey = key;
      activeSlides = config.slides;
      const en = currentLang === "en";

      if (galleryTitleEl) galleryTitleEl.textContent = en ? config.titleEn : config.titleEs;
      if (gallerySubEl) gallerySubEl.textContent = en ? config.subEn : config.subEs;

      if (galleryGridEl) {
        galleryGridEl.textContent = "";
        activeSlides.forEach((slide, idx) => {
          const fig = document.createElement("figure");
          fig.className = "gallery-item";
          fig.tabIndex = 0;

          const img = document.createElement("img");
          img.src = slide.src;
          img.alt = en ? slide.en : slide.es;
          img.loading = "lazy";
          img.decoding = "async";

          const cap = document.createElement("figcaption");
          cap.textContent = en ? slide.en : slide.es;

          fig.append(img, cap);
          fig.addEventListener("click", () => openLightboxByIndex(idx));
          fig.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openLightboxByIndex(idx);
            }
          });
          galleryGridEl.appendChild(fig);
        });
      }
    }

    function openGallery(key) {
      renderGalleryModal(key || "conecta");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      if (!lightbox || !lightboxImg) return;
      lightbox.setAttribute("aria-hidden", "true");
      lightboxImg.src = "";
      if (overlay.getAttribute("aria-hidden") === "true") {
        document.body.style.overflow = "";
      }
    }

    function closeGallery() {
      closeLightbox();
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function openLightboxByIndex(index) {
      if (!lightbox || !lightboxImg || activeSlides.length === 0) return;
      currentIndex = (index + activeSlides.length) % activeSlides.length;
      const slide = activeSlides[currentIndex];
      const captionText = currentLang === "en" ? slide.en : slide.es;
      const wasClosed = !isLightboxOpen();

      const updateSlide = () => {
        lightboxImg.src = slide.src;
        lightboxImg.alt = captionText;
        if (lightboxCaption) lightboxCaption.textContent = captionText;
        if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} / ${activeSlides.length}`;
        requestAnimationFrame(() => {
          lightboxImg.style.opacity = "1";
          lightboxImg.style.transform = "scale(1)";
        });
      };

      const preload = new Image();
      preload.src = slide.src;
      preload.onload = () => {
        lightboxImg.style.opacity = "0";
        lightboxImg.style.transform = "scale(0.97)";
        if (wasClosed) {
          lightbox.setAttribute("aria-hidden", "false");
          document.body.style.overflow = "hidden";
          updateSlide();
        } else {
          setTimeout(updateSlide, 180);
        }
      };
    }

    galleryTriggers.forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        openGallery(trigger.getAttribute("data-open-gallery") || "conecta");
      });
      if (trigger.classList.contains("project-card-media")) {
        trigger.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openGallery(trigger.getAttribute("data-open-gallery") || "conecta");
          }
        });
      }
    });

    closeBtn?.addEventListener("click", closeGallery);

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeGallery();
      }
    });

    lightboxPrev?.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightboxByIndex(currentIndex - 1);
    });

    lightboxNext?.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightboxByIndex(currentIndex + 1);
    });

    lightboxClose?.addEventListener("click", (e) => {
      e.stopPropagation();
      closeLightbox();
    });

    lightbox?.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    lightbox?.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0]?.screenX || 0;
      },
      { passive: true }
    );

    lightbox?.addEventListener(
      "touchend",
      (e) => {
        const deltaX = (e.changedTouches[0]?.screenX || 0) - touchStartX;
        if (Math.abs(deltaX) > 45) {
          openLightboxByIndex(deltaX > 0 ? currentIndex - 1 : currentIndex + 1);
        }
      },
      { passive: true }
    );

    document.addEventListener("keydown", (e) => {
      if (isLightboxOpen()) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") openLightboxByIndex(currentIndex - 1);
        if (e.key === "ArrowRight") openLightboxByIndex(currentIndex + 1);
      } else if (overlay.getAttribute("aria-hidden") === "false" && e.key === "Escape") {
        closeGallery();
      }
    });

    langChangeListeners.push(() => {
      if (overlay.getAttribute("aria-hidden") === "false") {
        renderGalleryModal(activeGalleryKey);
      }
    });
  }

  // ================= SKILL TREE (experiencias.html) =================
  const skillNodes = document.querySelectorAll(".skill-node");
  const skillLineProgress = document.getElementById("skillLineProgress");
  const nodesContainer = document.getElementById("nodesContainer");

  if (skillNodes.length > 0) {
    const nodeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.14 }
    );
    skillNodes.forEach((node) => nodeObserver.observe(node));

    function updateTimelineProgress() {
      if (!skillLineProgress || !nodesContainer) return;
      const rect = nodesContainer.getBoundingClientRect();
      const viewportTrigger = window.innerHeight * 0.72;
      const progress = Math.min(1, Math.max(0, (viewportTrigger - rect.top) / rect.height));
      skillLineProgress.style.transform = `scaleY(${progress})`;
    }

    window.addEventListener("scroll", updateTimelineProgress, { passive: true });
    window.addEventListener("resize", updateTimelineProgress, { passive: true });
    updateTimelineProgress();
  }

  const growthFill = document.getElementById("growthProgressFill");
  if (growthFill) {
    const targetProgress = growthFill.getAttribute("data-progress") || "75%";
    const growthObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            growthFill.style.width = targetProgress;
            growthObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    growthObserver.observe(growthFill);
  }

  // ================= GITHUB LIVE REPOS =================
  const reposGrid = document.getElementById("githubReposGrid");
  if (reposGrid) {
    const ghUser = reposGrid.getAttribute("data-github-user") || "metalme";
    const CACHE_KEY = `gh_repos_${ghUser}_v1`;
    const CACHE_TTL = 10 * 60 * 1000;
    const LANG_COLORS = {
      JavaScript: "#f7df1e",
      TypeScript: "#3178c6",
      HTML: "#e34c26",
      CSS: "#2965f1",
      Python: "#3572a5",
      Java: "#b07219",
      PHP: "#4f5d95",
      SQL: "#e38c00",
      "C#": "#178600",
      Shell: "#89e051",
    };

    let loadedRepos = null;
    let repoLoadFailed = false;

    function formatRepoDate(iso) {
      try {
        const d = new Date(iso);
        return new Intl.DateTimeFormat(currentLang === "en" ? "en-US" : "es-CO", {
          month: "short",
          year: "numeric",
        }).format(d);
      } catch {
        return "";
      }
    }

    function renderReposFallback() {
      reposGrid.textContent = "";
      const box = document.createElement("div");
      box.className = "repo-fallback";

      const text = document.createElement("span");
      text.textContent =
        currentLang === "en"
          ? "Could not sync GitHub repositories right now. You can browse all public projects directly on GitHub."
          : "No fue posible sincronizar los repositorios en este momento. Puedes ver todos los proyectos directamente en GitHub.";

      const link = document.createElement("a");
      link.className = "project-repo-link";
      link.href = `https://github.com/${ghUser}?tab=repositories`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent =
        currentLang === "en" ? "Open GitHub Repositories →" : "Abrir repositorios en GitHub →";

      box.append(text, link);
      reposGrid.appendChild(box);
    }

    function renderRepos(repos) {
      if (!Array.isArray(repos) || repos.length === 0) {
        renderReposFallback();
        return;
      }

      reposGrid.textContent = "";
      repos.slice(0, 6).forEach((repo) => {
        const card = document.createElement("a");
        card.className = "repo-card";
        card.href = repo.html_url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";

        const top = document.createElement("div");
        top.className = "repo-card-top";

        const title = document.createElement("h4");
        title.className = "repo-name";
        title.textContent = repo.name;

        const badge = document.createElement("span");
        badge.className = "repo-badge";
        badge.textContent = repo.homepage
          ? currentLang === "en"
            ? "Live"
            : "En vivo"
          : currentLang === "en"
            ? "Public"
            : "Público";

        top.append(title, badge);

        const desc = document.createElement("p");
        desc.className = "repo-desc";
        desc.textContent =
          repo.description ||
          (currentLang === "en"
            ? "Software project developed and versioned on GitHub."
            : "Proyecto de software desarrollado y versionado en GitHub.");

        const meta = document.createElement("div");
        meta.className = "repo-meta";

        const langWrap = document.createElement("span");
        langWrap.className = "repo-lang";
        const dot = document.createElement("span");
        dot.className = "repo-lang-dot";
        const langName = repo.language || "Code";
        dot.style.background = LANG_COLORS[langName] || "var(--blue)";
        const langLabel = document.createElement("span");
        langLabel.textContent = langName;
        langWrap.append(dot, langLabel);

        const stats = document.createElement("span");
        stats.className = "repo-stats";
        const updated = formatRepoDate(repo.updated_at);
        const stars = repo.stargazers_count > 0 ? `★ ${repo.stargazers_count} · ` : "";
        stats.textContent = `${stars}${updated}`;

        meta.append(langWrap, stats);
        card.append(top, desc, meta);
        reposGrid.appendChild(card);
      });
    }

    async function loadGithubRepos() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (cached && Date.now() - cached.ts < CACHE_TTL && Array.isArray(cached.data)) {
            loadedRepos = cached.data;
            renderRepos(loadedRepos);
            return;
          }
        }

        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(ghUser)}/repos?sort=updated&per_page=8`,
          { headers: { Accept: "application/vnd.github+json" } }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const raw = await res.json();
        const filtered = Array.isArray(raw)
          ? raw.filter((r) => !r.fork).slice(0, 6)
          : [];
        loadedRepos = filtered.length > 0 ? filtered : (Array.isArray(raw) ? raw.slice(0, 6) : []);
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: loadedRepos }));
        renderRepos(loadedRepos);
      } catch {
        repoLoadFailed = true;
        renderReposFallback();
      }
    }

    langChangeListeners.push(() => {
      if (loadedRepos) renderRepos(loadedRepos);
      else if (repoLoadFailed) renderReposFallback();
    });

    loadGithubRepos();
  }

  // ================= CONTACT FORM (FORMSUBMIT AJAX) =================
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const formStatus = document.getElementById("formStatus");
    const submitBtn = document.getElementById("formSubmitBtn");
    const submitLabel = submitBtn?.querySelector("span");

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      if (formData.get("_honey")) return;

      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) {
        submitLabel.textContent = currentLang === "en" ? "Sending..." : "Enviando...";
      }
      if (formStatus) {
        formStatus.className = "form-status";
        formStatus.textContent = "";
      }

      try {
        const payload = Object.fromEntries(formData.entries());
        const response = await fetch(contactForm.action, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) throw new Error("Request failed");

        contactForm.reset();
        const okMsg =
          currentLang === "en"
            ? "✓ Message sent! Thank you for reaching out."
            : "✓ ¡Mensaje enviado! Gracias por escribirme, responderé pronto.";
        if (formStatus) {
          formStatus.className = "form-status is-success";
          formStatus.textContent = okMsg;
        }
        showToast(okMsg);
      } catch {
        const errMsg =
          currentLang === "en"
            ? "Could not send directly. Please use 'Send email' or copy my address above."
            : "No se pudo enviar automáticamente. Usa 'Enviar correo' o copia mi dirección arriba.";
        if (formStatus) {
          formStatus.className = "form-status is-error";
          formStatus.textContent = errMsg;
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) {
          submitLabel.textContent = currentLang === "en" ? "Send message" : "Enviar mensaje";
        }
      }
    });
  }

  // ================= COMMAND PALETTE (CTRL+K / CMD+K) =================
  const cmdOverlay = document.getElementById("cmdOverlay");
  const cmdInput = document.getElementById("cmdInput");
  const cmdList = document.getElementById("cmdList");
  const cmdEsc = document.getElementById("cmdEsc");
  const cmdTriggers = document.querySelectorAll(".cmd-trigger");

  if (cmdOverlay && cmdInput && cmdList) {
    const isSubPage = window.location.pathname.includes("/pages/");
    const homePrefix = isSubPage ? "../index.html" : "";
    const cvHref = isSubPage
      ? "../assets/documents/Brayan Alexander Rincon Martinez.pdf?v=2.1"
      : "assets/documents/Brayan Alexander Rincon Martinez.pdf?v=2.1";

    let selectedIndex = 0;
    let filteredActions = [];

    function getCommands() {
      const en = currentLang === "en";
      const navGroup = en ? "Navigation" : "Navegación";
      const actGroup = en ? "Quick Actions" : "Acciones rápidas";

      const list = [
        {
          group: navGroup,
          title: en ? "Home" : "Inicio",
          sub: en ? "Hero & profile summary" : "Portada y resumen del perfil",
          tag: "#inicio",
          keywords: "home inicio hero top arriba",
          run: () => navigateTo(`${homePrefix}#inicio`),
        },
        {
          group: navGroup,
          title: en ? "Experience" : "Experiencia",
          sub: en ? "Universidad del Sinú & ASM Business" : "Universidad del Sinú y ASM Business",
          tag: "#experiencia",
          keywords: "experience experiencia trabajo internship practicas",
          run: () => navigateTo(isSubPage ? "#experiencia" : "#experiencia"),
        },
        {
          group: navGroup,
          title: en ? "Full Career Timeline" : "Trayectoria completa (Árbol técnico)",
          sub: en ? "Interactive skill tree & work history" : "Línea de tiempo interactiva e historial laboral",
          tag: "Page",
          keywords: "timeline trayectoria experiencias labor history",
          run: () => {
            window.location.href = isSubPage ? "#experiencia" : "pages/experiencias.html";
          },
        },
        {
          group: navGroup,
          title: en ? "Education" : "Educación",
          sub: en ? "SENA Technologist & I.U.T.A." : "Tecnólogo SENA e I.U.T.A.",
          tag: "#educacion",
          keywords: "education educacion sena iuta universidad estudios",
          run: () => navigateTo(`${homePrefix}#educacion`),
        },
        {
          group: navGroup,
          title: en ? "Projects & GitHub Repos" : "Proyectos y Repositorios GitHub",
          sub: en ? "Conecta Emprendedores case study & live repos" : "Caso de estudio y repositorios en vivo",
          tag: "#proyectos",
          keywords: "projects proyectos github repos conecta emprendedores",
          run: () => navigateTo(`${homePrefix}#proyectos`),
        },
        {
          group: navGroup,
          title: en ? "How I build software" : "Cómo construyo software",
          sub: en ? "4-step engineering workflow" : "Flujo de ingeniería en 4 pasos",
          tag: "#metodologia",
          keywords: "workflow metodologia engineering ingenieria git seguridad",
          run: () => navigateTo(`${homePrefix}#metodologia`),
        },
        {
          group: navGroup,
          title: en ? "Courses & Certifications" : "Cursos y certificaciones",
          sub: en ? "SENA, Coursera, Cybersecurity & AI" : "SENA, Coursera, Ciberseguridad e IA",
          tag: "#certificaciones",
          keywords: "certifications certificaciones cursos coursera wifi ai",
          run: () => navigateTo(`${homePrefix}#certificaciones`),
        },
        {
          group: navGroup,
          title: en ? "Layered Tech Stack" : "Stack técnico por capas",
          sub: en ? "Frontend, Backend, IT/Security & AI" : "Frontend, Backend, TI/Seguridad e IA",
          tag: "#competencias",
          keywords: "stack skills competencias react node mysql",
          run: () => navigateTo(`${homePrefix}#competencias`),
        },
        {
          group: navGroup,
          title: en ? "Contact & Direct Form" : "Contacto y Formulario Directo",
          sub: en ? "Send a message, copy email or LinkedIn" : "Enviar mensaje, copiar correo o LinkedIn",
          tag: "#contacto",
          keywords: "contact contacto email correo formulario mensaje",
          run: () => navigateTo(`${homePrefix}#contacto`),
        },
        {
          group: actGroup,
          title: en ? "Toggle Sidebar (Hide / Pin)" : "Ocultar / Fijar menú lateral",
          sub: en ? "Switch between hover auto-hide and pinned menu" : "Alternar entre modo hover y menú fijo",
          tag: "Menu",
          keywords: "sidebar menu lateral ocultar mostrar fijar hover hide pin",
          run: () => {
            const isCollapsed = document.body.classList.contains("sidebar-collapsed");
            setSidebarCollapsed(!isCollapsed, true);
          },
        },
        {
          group: actGroup,
          title: en ? "Toggle Dark / Light Theme" : "Cambiar tema (Oscuro / Claro)",
          sub: en ? "Switch color mode" : "Alternar modo de color",
          tag: "Theme",
          keywords: "theme tema dark light oscuro claro",
          run: () => {
            const nextTheme = document.body.classList.contains("light-mode") ? "dark" : "light";
            applyTheme(nextTheme);
            localStorage.setItem(THEME_KEY, nextTheme);
          },
        },
        {
          group: actGroup,
          title: en ? "Switch Language (ES / EN)" : "Cambiar idioma (ES / EN)",
          sub: en ? "Switch to Spanish" : "Cambiar a Inglés",
          tag: currentLang.toUpperCase(),
          keywords: "language idioma english spanish ingles español es en",
          run: () => {
            const nextLang = currentLang === "es" ? "en" : "es";
            applyLanguage(nextLang);
            localStorage.setItem(LANG_KEY, nextLang);
          },
        },
        {
          group: actGroup,
          title: en ? "Copy Email Address" : "Copiar correo electrónico",
          sub: "brayanrincon069@gmail.com",
          tag: "Copy",
          keywords: "copy copiar email correo gmail",
          run: async () => {
            const email = "brayanrincon069@gmail.com";
            const prefix = currentLang === "en" ? "✓ Email copied: " : "✓ Correo copiado: ";
            try {
              await navigator.clipboard.writeText(email);
            } catch {
              /* noop */
            }
            showToast(prefix + email);
          },
        },
        {
          group: actGroup,
          title: en ? "Download CV (PDF)" : "Descargar Hoja de Vida (PDF)",
          sub: "Brayan_Alexander_Rincon_Martinez_CV.pdf",
          tag: "PDF",
          keywords: "cv resume hoja de vida pdf download descargar",
          run: () => {
            const a = document.createElement("a");
            a.href = cvHref;
            a.download = "Brayan_Alexander_Rincon_Martinez_CV.pdf";
            a.click();
          },
        },
        {
          group: actGroup,
          title: en ? "Open GitHub Profile" : "Abrir perfil de GitHub",
          sub: "github.com/metalme",
          tag: "↗",
          keywords: "github repo code codigo metalme",
          run: () => window.open("https://github.com/metalme", "_blank", "noopener,noreferrer"),
        },
        {
          group: actGroup,
          title: en ? "Open LinkedIn Profile" : "Abrir perfil de LinkedIn",
          sub: "linkedin.com/in/brayan-rincon-tech",
          tag: "↗",
          keywords: "linkedin red perfil profesional",
          run: () =>
            window.open("https://www.linkedin.com/in/brayan-rincon-tech", "_blank", "noopener,noreferrer"),
        },
      ];

      if (!isSubPage && document.getElementById("galleryOverlay")) {
        list.splice(list.length - 2, 0, {
          group: actGroup,
          title: en ? "Open Live Demo: Conecta Emprendedores" : "Abrir Demo en Vivo: Conecta Emprendedores",
          sub: en ? "Interactive static web demo" : "Demostración web interactiva",
          tag: "Demo",
          keywords: "demo live conecta emprendedores app",
          run: () => {
            window.location.href = "demos/conecta-emprendedores/pages/Inicio.html";
          },
        });
      }

      return list;
    }

    function navigateTo(target) {
      if (target.startsWith("#")) {
        const el = document.querySelector(target);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          return;
        }
      }
      window.location.href = target;
    }

    function renderCommandList(query) {
      const q = (query || "").trim().toLowerCase();
      const commands = getCommands();
      filteredActions = q
        ? commands.filter((c) =>
            `${c.title} ${c.sub} ${c.keywords} ${c.group}`.toLowerCase().includes(q)
          )
        : commands;

      if (selectedIndex >= filteredActions.length) selectedIndex = 0;
      cmdList.textContent = "";

      if (filteredActions.length === 0) {
        const empty = document.createElement("li");
        empty.className = "cmd-empty";
        empty.textContent =
          currentLang === "en" ? "No matching commands found." : "No se encontraron resultados.";
        cmdList.appendChild(empty);
        return;
      }

      let lastGroup = "";
      filteredActions.forEach((cmd, idx) => {
        if (cmd.group !== lastGroup) {
          lastGroup = cmd.group;
          const groupEl = document.createElement("li");
          groupEl.className = "cmd-group-label";
          groupEl.textContent = cmd.group;
          cmdList.appendChild(groupEl);
        }

        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `cmd-item${idx === selectedIndex ? " is-selected" : ""}`;
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", String(idx === selectedIndex));

        const main = document.createElement("span");
        main.className = "cmd-item-main";
        const title = document.createElement("span");
        title.className = "cmd-item-title";
        title.textContent = cmd.title;
        const sub = document.createElement("span");
        sub.className = "cmd-item-sub";
        sub.textContent = cmd.sub;
        main.append(title, sub);

        const tag = document.createElement("span");
        tag.className = "cmd-item-tag";
        tag.textContent = cmd.tag;

        btn.append(main, tag);
        btn.addEventListener("mouseenter", () => {
          selectedIndex = idx;
          updateSelectedHighlight();
        });
        btn.addEventListener("click", () => executeCommand(idx));

        li.appendChild(btn);
        cmdList.appendChild(li);
      });
    }

    function updateSelectedHighlight() {
      const items = cmdList.querySelectorAll(".cmd-item");
      items.forEach((item, i) => {
        const active = i === selectedIndex;
        item.classList.toggle("is-selected", active);
        item.setAttribute("aria-selected", String(active));
        if (active) item.scrollIntoView({ block: "nearest" });
      });
    }

    function isCmdOpen() {
      return cmdOverlay.getAttribute("aria-hidden") === "false";
    }

    function openCmd() {
      cmdOverlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      cmdInput.value = "";
      selectedIndex = 0;
      renderCommandList("");
      requestAnimationFrame(() => cmdInput.focus());
    }

    function closeCmd() {
      cmdOverlay.setAttribute("aria-hidden", "true");
      const galleryOpen =
        document.getElementById("galleryOverlay")?.getAttribute("aria-hidden") === "false";
      if (!galleryOpen) {
        document.body.style.overflow = "";
      }
    }

    function executeCommand(idx) {
      const action = filteredActions[idx];
      if (!action) return;
      closeCmd();
      action.run();
    }

    cmdTriggers.forEach((btn) => btn.addEventListener("click", openCmd));
    cmdEsc?.addEventListener("click", closeCmd);
    cmdOverlay.addEventListener("click", (e) => {
      if (e.target === cmdOverlay) closeCmd();
    });

    cmdInput.addEventListener("input", () => {
      selectedIndex = 0;
      renderCommandList(cmdInput.value);
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isCmdOpen()) closeCmd();
        else openCmd();
        return;
      }

      if (!isCmdOpen()) return;

      if (e.key === "Escape") {
        e.preventDefault();
        closeCmd();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filteredActions.length > 0) {
          selectedIndex = (selectedIndex + 1) % filteredActions.length;
          updateSelectedHighlight();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filteredActions.length > 0) {
          selectedIndex = (selectedIndex - 1 + filteredActions.length) % filteredActions.length;
          updateSelectedHighlight();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        executeCommand(selectedIndex);
      }
    });
  }
})();
