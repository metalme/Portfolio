(() => {
  // Floating Portfolio Demo Bar
  const bar = document.createElement("div");
  bar.id = "portfolioDemoBar";
  bar.setAttribute(
    "style",
    [
      "position:fixed",
      "bottom:14px",
      "right:14px",
      "z-index:99999",
      "display:flex",
      "align-items:center",
      "gap:8px",
      "padding:8px 12px",
      "border-radius:999px",
      "background:rgba(2,8,20,0.92)",
      "border:1px solid rgba(8,124,255,0.55)",
      "color:#f8fbff",
      "font-family:system-ui,-apple-system,sans-serif",
      "font-size:12px",
      "font-weight:700",
      "box-shadow:0 12px 32px rgba(0,0,0,0.45)",
      "backdrop-filter:blur(10px)"
    ].join(";")
  );

  const currentFile = (window.location.pathname.split("/").pop() || "").toLowerCase();
  const inDashboard = !/^(inicio|emprendedores|inversores|recursos|sobre_nosotros|contacto|login|registro)\.html$/.test(
    currentFile
  );

  const badge = document.createElement("span");
  badge.textContent = "DEMO INTERACTIVA";
  badge.setAttribute(
    "style",
    "padding:3px 8px;border-radius:999px;background:rgba(16,185,129,0.2);color:#34d399;font-size:10px;letter-spacing:0.06em;"
  );

  const dashLink = document.createElement("a");
  dashLink.href = inDashboard ? "./Inicio.html" : "./main.html";
  dashLink.textContent = inDashboard ? "Ver Landing" : "Ir al Dashboard";
  dashLink.setAttribute(
    "style",
    "padding:5px 10px;border-radius:999px;background:rgba(8,124,255,0.22);color:#7dd3fc;text-decoration:none;border:1px solid rgba(8,124,255,0.4);"
  );

  const backLink = document.createElement("a");
  backLink.href = "../../../index.html#proyectos";
  backLink.textContent = "← Portafolio";
  backLink.setAttribute(
    "style",
    "padding:5px 10px;border-radius:999px;background:#087cff;color:#ffffff;text-decoration:none;"
  );

  bar.append(badge, dashLink, backLink);
  document.addEventListener("DOMContentLoaded", () => {
    document.body.appendChild(bar);

    // Seed demo profile name if not set
    if (!localStorage.getItem("usuarioNombre")) {
      localStorage.setItem("usuarioNombre", "Emprendedor Demo");
      localStorage.setItem("nombre_usuario", "Emprendedor Demo");
    }

    // Intercept login/register forms cleanly in static demo mode so recruiters can explore without backend
    const loginForm = document.getElementById("login_formulario");
    if (loginForm) {
      loginForm.addEventListener(
        "submit",
        (e) => {
          e.preventDefault();
          e.stopImmediatePropagation();
          localStorage.setItem("usuarioNombre", "Emprendedor Demo");
          window.location.href = "./main.html";
        },
        true
      );
    }

    const regForm = document.getElementById("registroForm") || document.querySelector("form");
    if (regForm && /registro/i.test(window.location.pathname)) {
      regForm.addEventListener(
        "submit",
        (e) => {
          e.preventDefault();
          e.stopImmediatePropagation();
          localStorage.setItem("usuarioNombre", "Nuevo Emprendedor Demo");
          window.location.href = "./main.html";
        },
        true
      );
    }
  });

  // Safe mock fetch fallback for /api/* endpoints when running on static GitHub Pages
  const origFetch = window.fetch;
  window.fetch = async (input, init) => {
    const url = typeof input === "string" ? input : input?.url || "";
    if (url.includes("/api/")) {
      const mockProjects = [
        {
          id_proyecto: 1,
          titulo: "EcoPack Cartagena",
          descripcion: "Empaques biodegradables elaborados a partir de fibras naturales para restaurantes y hoteles.",
          categoria: "Sostenibilidad",
          etapa: "MVP Validado",
          inversion_requerida: 45000000,
          nombre_emprendedor: "Camila Demo"
        },
        {
          id_proyecto: 2,
          titulo: "AgroData IA",
          descripcion: "Sensores IoT y analítica predictiva para optimizar riego en pequeños cultivos del Caribe.",
          categoria: "AgriTech",
          etapa: "Tracción inicial",
          inversion_requerida: 80000000,
          nombre_emprendedor: "Mateo Demo"
        },
        {
          id_proyecto: 3,
          titulo: "EduConecta LMS",
          descripcion: "Micro-cursos interactivos con seguimiento de competencias para formación técnica.",
          categoria: "EdTech",
          etapa: "Crecimiento",
          inversion_requerida: 60000000,
          nombre_emprendedor: "Valeria Demo"
        }
      ];
      return new Response(JSON.stringify(mockProjects), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    }
    return origFetch(input, init);
  };
})();
