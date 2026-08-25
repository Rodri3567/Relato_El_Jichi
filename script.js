/* ============================================================
   EL JICHI — script.js
   Interactividad: navbar sticky, menú móvil, scroll reveal,
   navegación activa, storyboard con modal, fecha del footer.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Navbar: sombra/blur al hacer scroll ---------- */
  const navbar = document.getElementById('navbar');
  const onScrollNav = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  /* ---------- 2. Menú móvil ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Cerrar el menú móvil al elegir un enlace
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* ---------- 3. Resaltado del enlace activo según la sección visible ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = navLinks.querySelectorAll('a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(sec => sectionObserver.observe(sec));

  /* ---------- 4. Scroll reveal genérico ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i % 6, 5) * 60}ms`;
    revealObserver.observe(el);
  });

  /* ---------- 5. Storyboard: generación de tarjetas + modal ---------- */
  const storyboardData = [
    { file: 'escena-1.jpg', title: 'Escena 1 · El río que se está apagando', desc: 'El protagonista observa con preocupación la sequía que afecta al río principal de su comunidad, notando la escasez de agua, los árboles secos y el declive en la vida del pueblo.' },
    { file: 'escena-2.jpg', title: 'Escena 2 · El camino perdido', desc: 'Al inspeccionar el cauce, el protagonista descubre un tramo bloqueado por rocas y una antigua fuente de piedra totalmente inactiva que interrumpe el paso natural del agua.' },
    { file: 'escena-3.jpg', title: 'Escena 3 · La primera fuente', desc: 'El personaje resuelve un mecanismo ancestral de palancas en el bosque cercano, logrando reactivar la primera fuente para que el agua comience a fluir nuevamente.' },
    { file: 'escena-4.jpg', title: 'Escena 4 · La aparición del Jichi', desc: 'En la zona más profunda del río, una luz resplandeciente e imponente revela bajo la niebla la silueta del mítico Jichi, advirtiendo sobre la necesidad de recordar el camino del agua.' },
    { file: 'escena-5.jpg', title: 'Escena 5 · El bosque sin agua', desc: 'El protagonista avanza por un sector de vegetación muerta y una cascada detenida; al superar un obstáculo ambiental, logra que broten los primeros brotes verdes.' },
    { file: 'escena-6.jpg', title: 'Escena 6 · El camino hacia las profundidades', desc: 'La búsqueda lo lleva a adentrarse en una cueva subterránea llena de cristales y plataformas, superando acertijos para acercarse al origen verdadero del problema.' },
    { file: 'escena-7.jpg', title: 'Escena 7 · El equilibrio restaurado', desc: 'El agua vuelve a fluir con abundancia por la comunidad; los pobladores celebran la vida recuperada mientras el Jichi se retira en paz a las profundidades, consolidando su rol como guardián.' },
  ];

  const grid = document.getElementById('storyboardGrid');
  const modal = document.getElementById('sbModal');
  const modalFrame = document.getElementById('sbModalFrame');
  const modalTitle = document.getElementById('sbModalTitle');
  const modalDesc = document.getElementById('sbModalDesc');
  const modalClose = document.getElementById('sbModalClose');

  const fallbackIcon = `
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="8.5" cy="9.5" r="1.6" stroke="currentColor" stroke-width="1.4"/>
      <path d="M21 16l-5.5-5.5L9 17" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  storyboardData.forEach((scene, index) => {
    const frame = document.createElement('button');
    frame.className = 'storyboard-frame';
    frame.type = 'button';
    frame.setAttribute('aria-label', `Ampliar ${scene.title}`);
    frame.innerHTML = `
      <span class="sb-number">${String(index + 1).padStart(2, '0')}</span>
      <img src="assets/img/storyboard/${scene.file}" alt="${scene.title}"
           onerror="this.style.display='none'"
           onload="this.nextElementSibling.style.display='none'">
      <span class="sb-fallback">${fallbackIcon}<small style="font-size:.62rem; letter-spacing:.04em;">Boceto pendiente</small></span>
      <span class="sb-caption">${scene.title}</span>
    `;
    frame.addEventListener('click', () => openStoryboardModal(scene, index));
    grid.appendChild(frame);
  });

  function openStoryboardModal(scene, index) {
    modalFrame.innerHTML = `
      <img src="assets/img/storyboard/${scene.file}" alt="${scene.title}"
           onerror="this.style.display='none'"
           onload="this.nextElementSibling.style.display='none'">
      <span class="sb-fallback" style="position:absolute;">${fallbackIcon}<small style="font-size:.68rem;">Boceto pendiente de reemplazo</small></span>
    `;
    modalTitle.textContent = `${String(index + 1).padStart(2, '0')} — ${scene.title}`;
    modalDesc.textContent = scene.desc;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeStoryboardModal() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeStoryboardModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeStoryboardModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeStoryboardModal();
  });

  /* ---------- 6. Fecha automática en el footer ---------- */
  const footerDate = document.getElementById('footerDate');
  if (footerDate) {
    const today = new Date();
    const formatted = today.toLocaleDateString('es-BO', { year: 'numeric', month: 'long', day: 'numeric' });
    footerDate.textContent = formatted.charAt(0).toUpperCase() + formatted.slice(1);
  }

});