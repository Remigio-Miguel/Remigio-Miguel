(() => {
  const routes = [
    "/buscar-servicio",
    "/calificar",
    "/mi-perfil",
    "/mis-solicitudes",
    "/perfil-tecnico",
    "/reservar",
    "/resultados",
    "/servicios",
  ];

  const basePath = (() => {
    const cleanPathname = window.location.pathname
      .replace(/\/index\.html$/, "/")
      .replace(/\/+$/, "");

    const matchedRoute = routes.find((item) => cleanPathname.endsWith(item));
    return matchedRoute
      ? cleanPathname.slice(0, -matchedRoute.length).replace(/\/+$/, "")
      : cleanPathname;
  })();

  const sitePath = (path) =>
    `${basePath}${path.startsWith("/") ? path : `/${path}`}`;

  const primary = [
    ["Inicio", "/"],
    ["Servicios", "/servicios/"],
    ["Buscar servicio", "/buscar-servicio/"],
  ];

  const account = [
    ["Mis solicitudes", "/mis-solicitudes/"],
    ["Mi perfil", "/mi-perfil/"],
  ];

  const footerGroups = [
    [
      "Explorar",
      [
        ["Inicio", "/"],
        ["Servicios", "/servicios/"],
        ["Buscar servicio", "/buscar-servicio/"],
      ],
    ],
    [
      "Mi cuenta",
      [
        ["Mis solicitudes", "/mis-solicitudes/"],
        ["Mi perfil", "/mi-perfil/"],
      ],
    ],
  ];

  const pathname =
    window.location.pathname
      .slice(basePath.length)
      .replace(/\/index\.html$/, "/")
      .replace(/\/+$/, "") || "/";

  const navLink = ([label, href]) => {
    const normalizedHref = href.replace(/\/+$/, "") || "/";
    const isActive = pathname === normalizedHref;
    return `<a href="${sitePath(href)}"${
      isActive ? ' aria-current="page"' : ""
    }>${label}</a>`;
  };

  document
    .querySelectorAll("[href^='/'], [src^='/'], [action^='/']")
    .forEach((element) => {
      for (const attribute of ["href", "src", "action"]) {
        const value = element.getAttribute(attribute);
        if (value?.startsWith("/") && !value.startsWith("//")) {
          element.setAttribute(attribute, sitePath(value));
        }
      }
    });

  const header = document.querySelector("[data-site-header]");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <div class="header-main">
        <a class="brand" href="${sitePath("/")}" aria-label="Tecnicos YA, inicio">
          <!-- Aquí cargamos tu propia imagen con medidas adaptadas -->
          <img src="${sitePath("/logo.png")}" alt="Logo Tecnicos YA" class="brand-logo">
        </a>
        <nav class="main-nav" aria-label="Navegación principal">
          ${primary.map(navLink).join("")}
        </nav>
        <div class="header-actions">
          <a class="header-login" href="${sitePath("/mis-solicitudes/index.html")}">Mis solicitudes</a>
          <a class="header-tech" href="${sitePath("/mi-perfil/index.html")}">Mi perfil</a>
        </div>
      </div>
      <nav class="mobile-nav" aria-label="Navegación móvil">
        ${[...primary, ...account].map(navLink).join("")}
      </nav>
    `;
  }

  const footer = document.querySelector("[data-site-footer]");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          ${footerGroups
            .map(
              ([title, links]) => `
            <section class="footer-group">
              <h2>${title}</h2>
              ${links
                .map(([label, href]) => `<a href="${sitePath(href)}">${label}</a>`)
                .join("")}
            </section>
          `
            )
            .join("")}
        </div>
        <div class="footer-bottom">
          <span>Tecnicos YA · Marketplace para el hogar · Lima</span>
          <div class="footer-legal">
            <span>Prototipo académico · Lima</span>
          </div>
        </div>
      </div>
    `;
  }

  const read = (key, fallback = null) => {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  };

  const write = (key, value) =>
    localStorage.setItem(key, JSON.stringify(value));

  const toast = (message) => {
    const previous = document.querySelector(".toast-message");
    previous?.remove();
    const el = document.createElement("div");
    el.className = "toast-message";
    el.setAttribute("role", "status");
    el.textContent = message;
    document.body.append(el);
    window.setTimeout(() => el.remove(), 3000);
  };

  window.Hogario = { read, write, toast, url: sitePath, route: sitePath };
})();
