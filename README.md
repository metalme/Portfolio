# Portafolio — Brayan Alexander Rincón Martínez

Portafolio web personal de Brayan Alexander Rincón Martínez, Desarrollador de Software en formación (SENA) y Aprendiz de Desarrollo de Plataformas en Ambientes Virtuales.

## Características

- 🌐 **Portafolio bilingüe (`ES | EN`)**: Cambio instantáneo entre Español e Inglés con persistencia en `localStorage` en todas las páginas.
- 🎨 **Modo oscuro y modo claro completos**: Persistencia en `localStorage` y control accesible en escritorio y dispositivos móviles.
- ✨ **Hero moderno y responsivo**: Retrato integrado con halo luminoso, anillos orbitales, insignias flotantes y estado profesional actual.
- 🧭 **Navegación intuitiva con barra de progreso**: Sidebar adaptado a pantallas de portátil en escritorio, barra inferior flotante en móvil y sincronización automática con el scroll.
- 🧩 **3 Proyectos en formato Caso de Estudio + Demo Interactiva + Galerías Lightbox**:
  - **Conecta Emprendedores**: Demo interactiva ejecutable directamente en GitHub Pages (`demos/conecta-emprendedores/`), galería de 6 capturas y enlace a GitHub.
  - **Fábrica Pedagógica Multi-Agente ADK** *(En construcción • Proyecto Institucional)*: 3 vistas de demostración con datos sintéticos (sin datos sensibles).
  - **Sistema de Paz y Salvo Pregrado** *(En construcción • Proyecto Institucional)*: 3 vistas públicas del portal de acceso (sin exposición de registros privados).
- ⚙️ **Cómo construyo software y Stack por capas**: Flujo de ingeniería en 4 pasos y tecnologías organizadas en 4 dominios (Frontend & UI, Backend & Datos, Herramientas/TI/Seguridad, IA Aplicada).
- 🏅 **Certificaciones filtrables**: Filtro interactivo por categoría (Todas, Desarrollo, Ciberseguridad, IA y Estrategia).
- 🌳 **Página de Experiencias interactiva (`pages/experiencias.html`)**: Línea de tiempo animada con progreso al hacer scroll, habilidades transferibles, estado actual con barra de progreso e historial laboral completo.
- ⌨️ **Paleta de comandos (`Ctrl + K` / `⌘K`)**: Buscador rápido para navegar a cualquier sección, cambiar tema/idioma, copiar el correo, abrir la galería o descargar el CV.
- 🐙 **Repositorios vivos de GitHub**: Carga dinámica con caché temporal (`sessionStorage`) de los repositorios públicos desde `github.com/metalme`.
- ⚡ **Rendimiento y SEO social**: Imágenes optimizadas en `.webp` (~95% menos peso), capturas limpias sin avisos de navegador y tarjeta Open Graph (`og-preview.png` 1200×630) para compartir en LinkedIn y WhatsApp.
- 📬 **Contacto y formulario directo**: Formulario funcional sin backend (FormSubmit AJAX), copiado de correo en un clic con *toast*, correo directo, LinkedIn, GitHub y descarga de CV en PDF.

## Estructura

```text
Portfolio/
|-- assets/
|   |-- documents/
|   |   `-- Brayan Alexander Rincon Martinez.pdf
|   |-- icons/
|   `-- img/
|       |-- brayan-hero.webp
|       |-- conecta-1.webp .. conecta-6.webp
|       `-- og-preview.png
|-- css/
|   `-- styles.css
|-- js/
|   `-- main.js
|-- pages/
|   `-- experiencias.html
|-- index.html
`-- README.md
```

## Uso local

1. Clona o abre el repositorio.
2. Abre `index.html` directamente en tu navegador o levanta un servidor estático local (por ejemplo, `python -m http.server 8000`).

## Tecnologías

- HTML5 semántico y accesible
- CSS3 moderno (Custom Properties, Grid, Flexbox, Glassmorphism, `prefers-reduced-motion`)
- JavaScript vanilla modular (sin dependencias)
- Tipografía: Plus Jakarta Sans & JetBrains Mono

## Licencia

Proyecto personal • 2026
