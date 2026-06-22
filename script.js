/* ═══════════════════════════════════════════
   APEX SIM-RACING ACADEMY
   main.js — Hamburger menu
════════════════════════════════════════════ */

(function () {
  'use strict';

  const btn = document.getElementById('hamburger-btn');
  const nav = document.getElementById('primary-nav');

  if (!btn || !nav) return;

  function openMenu() {
    nav.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-label', 'Cerrar menú de navegación');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    nav.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Abrir menú de navegación');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
  }

  // Toggle on button click
  btn.addEventListener('click', toggleMenu);

  // Close when a nav link is clicked
  nav.querySelectorAll('.navbar__link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      btn.focus();
    }
  });

  // Close if window resized back to desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1024) {
      closeMenu();
    }
  });

})();
(function() {
  function initEvolutionTimeline() {
    const gridContainer = document.querySelector(".evolution__grid");
    const timelineFill = document.querySelector(".evolution__timeline-fill");
    const steps = document.querySelectorAll(".evolution__step");

    if (!gridContainer || !timelineFill) return;

    function updateTimeline() {
      const rect = gridContainer.getBoundingClientRect();
      const height = gridContainer.offsetHeight;
      
      // Establecemos la línea de activación al 60% del alto del visor del navegador
      const triggerLine = window.innerHeight * 0.6;

      let relativeProgress = triggerLine - rect.top;
      let percentage = (relativeProgress / height) * 100;
      
      // Restringimos los valores límites entre 0 y 100
      percentage = Math.max(0, Math.min(percentage, 100));

      // Asignación directa en CSS
      timelineFill.style.height = percentage + "%";

      // Evaluación de la posición de cada burbuja numérica
      steps.forEach(step => {
        const stepRect = step.getBoundingClientRect();
        if (stepRect.top <= triggerLine) {
          step.classList.add("is-active");
        } else {
          step.classList.remove("is-active");
        }
      });
    }

    // Ejecución en eventos de scroll y redimensionamiento
    window.addEventListener("scroll", updateTimeline);
    window.addEventListener("resize", updateTimeline);
    
    // Ejecución instantánea inicial por si el usuario ya está abajo en la página
    updateTimeline();
  }

  // Se ejecuta apenas el DOM está listo
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initEvolutionTimeline);
  } else {
    initEvolutionTimeline();
  }
})();
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.training-method .step-card');
 
  // Soporte táctil: en mobile no existe ":hover" real, así que simulamos
  // el mismo efecto al tocar la tarjeta.
  cards.forEach((card) => {
    card.addEventListener('touchstart', () => {
      card.classList.add('is-active');
    }, { passive: true });
 
    card.addEventListener('touchend', () => {
      card.classList.remove('is-active');
    });
  });
});
 
