/* ============================================================
   CRISTIAN RODRÍGUEZ — Portfolio personal
   JavaScript limpio y sin dependencias (vanilla ES6)
   ============================================================ */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- 1. Menú móvil ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const abierto = nav.classList.toggle("abierto");
      toggle.setAttribute("aria-expanded", String(abierto));
      toggle.textContent = abierto ? "Cerrar ✕" : "Menú ☰";
    });

    const cerrarMenu = () => {
      nav.classList.remove("abierto");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "Menú ☰";
    };

    // Cerrar el menú al elegir una sección
    nav.addEventListener("click", (evento) => {
      if (evento.target.closest("a")) cerrarMenu();
    });

    // Cerrar con Escape o al pulsar fuera de la barra
    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && nav.classList.contains("abierto")) {
        cerrarMenu();
        toggle.focus();
      }
    });
    document.addEventListener("click", (evento) => {
      if (nav.classList.contains("abierto") && !evento.target.closest(".barra")) {
        cerrarMenu();
      }
    });
  }

  /* ---------- 2. Enlace activo según sección visible ---------- */
  const enlacesNav = [...document.querySelectorAll('.nav a[href^="#"]')];
  const secciones = enlacesNav
    .map((enlace) => document.querySelector(enlace.getAttribute("href")))
    .filter(Boolean);

  if (secciones.length && "IntersectionObserver" in window) {
    const observerSeccion = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          const id = `#${entrada.target.id}`;
          enlacesNav.forEach((enlace) =>
            enlace.classList.toggle("activo", enlace.getAttribute("href") === id)
          );
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    secciones.forEach((seccion) => observerSeccion.observe(seccion));
  }

  /* ---------- 3. Copiar email ---------- */
  const botonesCopiar = document.querySelectorAll("[data-copiar-email]");

  botonesCopiar.forEach((boton) => {
    boton.addEventListener("click", async () => {
      const email = boton.getAttribute("data-copiar-email");
      const valor = boton.querySelector(".cajita-valor");
      // El texto original se guarda una sola vez (evita el bloqueo con doble clic)
      if (valor && !boton.dataset.textoOriginal) {
        boton.dataset.textoOriginal = valor.textContent;
      }
      const original = boton.dataset.textoOriginal || "";

      try {
        await navigator.clipboard.writeText(email);
        if (valor) valor.textContent = "¡Copiado al portapapeles!";
      } catch {
        // Respaldo si la API de portapapeles no está disponible (file://, navegador antiguo)
        const auxiliar = document.createElement("textarea");
        auxiliar.value = email;
        auxiliar.style.position = "fixed";
        auxiliar.style.opacity = "0";
        document.body.appendChild(auxiliar);
        auxiliar.select();
        try {
          document.execCommand("copy");
          if (valor) valor.textContent = "¡Copiado al portapapeles!";
        } catch {
          if (valor) valor.textContent = email;
        }
        auxiliar.remove();
      }

      window.setTimeout(() => {
        if (valor) valor.textContent = original;
      }, 2200);
    });
  });

  /* ---------- 4. Aparición suave al hacer scroll ---------- */
  const elementos = document.querySelectorAll(".revelar");
  const movimientoOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (elementos.length && "IntersectionObserver" in window && movimientoOk) {
    const observerRevelar = new IntersectionObserver(
      (entradas, obs) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");
            obs.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elementos.forEach((elemento) => observerRevelar.observe(elemento));
  } else {
    elementos.forEach((elemento) => elemento.classList.add("visible"));
  }

  /* ---------- 5. Formulario de contacto (abre el correo del usuario) ---------- */
  const formulario = document.querySelector(".formulario");

  if (formulario) {
    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const datos = new FormData(formulario);
      const nombre = String(datos.get("nombre") || "").trim();
      const correo = String(datos.get("correo") || "").trim();
      const mensaje = String(datos.get("mensaje") || "").trim();

      if (!nombre || !correo || !mensaje) {
        formulario.reportValidity();
        return;
      }

      const asunto = encodeURIComponent(`Portfolio — mensaje de ${nombre}`);
      const cuerpo = encodeURIComponent(
        `${mensaje}\n\n—\n${nombre}\n${correo}`
      );

      window.location.href =
        `mailto:saeba80@gmail.com?subject=${asunto}&body=${cuerpo}`;
    });
  }

  /* ---------- 6. Año del pie ---------- */
  const anio = document.querySelector("[data-anio]");
  if (anio) anio.textContent = String(new Date().getFullYear());
});
