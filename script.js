/* ==========================================================================
   Fuerza 19 — Interacciones
   - Menú móvil desplegable (accesible, se cierra con Escape / clic fuera)
   - Año dinámico en el footer
   ========================================================================== */

(() => {
  'use strict';

  /* Año dinámico en el footer */
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------------
     Menú móvil
     ------------------------------------------------------------------------ */
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  if (!toggle || !menu) return;

  const desktopQuery = window.matchMedia('(min-width: 940px)');
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menu.dataset.open = String(open);
    // `inert` evita que el panel cerrado reciba foco o clics
    menu.inert = !open;
  };

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  // Al elegir un enlace del menú, se cierra el panel
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  // Escape cierra el menú y devuelve el foco al botón que lo abrió
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Un toque fuera del header también lo cierra
  document.addEventListener('pointerdown', (event) => {
    if (!isOpen()) return;
    const header = toggle.closest('.site-header');
    if (header && !header.contains(event.target)) setOpen(false);
  });

  // Si la pantalla pasa a escritorio, el panel móvil queda cerrado
  const handleBreakpoint = (event) => {
    if (event.matches) setOpen(false);
  };

  if (typeof desktopQuery.addEventListener === 'function') {
    desktopQuery.addEventListener('change', handleBreakpoint);
  } else if (typeof desktopQuery.addListener === 'function') {
    desktopQuery.addListener(handleBreakpoint);
  }
})();
