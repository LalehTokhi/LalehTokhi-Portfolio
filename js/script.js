(() => {
  'use strict';

  const root = document.documentElement;
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-nav');
  const themeButton = document.querySelector('.theme-toggle');
  const projectCards = [...document.querySelectorAll('.project-card')];
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const dialog = document.querySelector('#project-dialog');
  const dialogClose = dialog.querySelector('.dialog-close');
  const form = document.querySelector('#contact-form');
  const formStatus = document.querySelector('#form-status');

  const refreshThemeControl = () => {
    const dark = root.dataset.theme === 'dark';
    themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    themeButton.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
    themeButton.querySelector('span').textContent = dark ? '☼' : '◐';
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = dark ? '#111b16' : '#f4f2e9';
  };
  refreshThemeControl();
  themeButton.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = nextTheme;
    try { localStorage.setItem('laleh-theme', nextTheme); } catch (error) { /* Theme still changes for this visit. */ }
    refreshThemeControl();
  });

  const closeMenu = () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  };
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
    navigation.classList.toggle('open', !expanded);
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 650) closeMenu(); });

  const projects = {
    kaaryab: { name: 'KaarYab Afghanistan', category: 'WEB DEVELOPMENT', description: 'KaarYab Afghanistan is a modern opportunity finder platform that helps Afghan youth discover jobs, internships, scholarships, remote work, online courses and training opportunities in one place. The platform offers a clean, responsive and user-friendly experience.', tech: ['Next.js', 'React', 'Tailwind CSS', 'JavaScript'], url: 'https://kaar-yab-afghanistan-nine.vercel.app/' },
    world: { name: 'World Explorer', category: 'WEB DEVELOPMENT', description: 'A modern Next.js Country Explorer website that uses REST Countries API to display country information, search countries, and explore detailed data with dark/light mode support.', tech: ['Next.js', 'React', 'JavaScript', 'REST Countries API'], url: 'https://lalehtokhi.github.io/Country-Explore-Website/' },
    'product-store': { name: 'Product Store App', category: 'WEB DEVELOPMENT', description: 'This project is a fully functional e-commerce store built with React. It leverages Context API and useReducer to manage app settings, including light/dark theme, grid/list view, category filtering, and language selection.', tech: ['React', 'Context API', 'useReducer'], url: 'https://lalehtokhi.github.io/Product-Store-App/' },
    'minimal-logo': { name: 'Minimal Logo Design', category: 'GRAPHIC DESIGN / LOGO DESIGN', description: 'A collection of minimalist logo designs focused on simplicity, creativity, and visual identity. These designs explore clean shapes, balanced typography, and memorable visual concepts.', tech: [] },
    brochure: { name: 'Corporate Brochure Design', category: 'GRAPHIC DESIGN / BROCHURE DESIGN', description: 'A professional brochure design created for a company, combining clear information, thoughtful typography, and an organized visual layout to present the company’s services and identity.', tech: [] }
  };

  const updateProjectFilter = filter => {
    let visible = 0;
    projectCards.forEach(card => {
      const categories = card.dataset.categories.split(' ');
      const show = filter === 'all' || categories.includes(filter);
      card.hidden = !show;
      if (show) visible += 1;
    });
    filterButtons.forEach(button => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.querySelector('.project-count').textContent = `SHOWING ${String(visible).padStart(2, '0')} PROJECT${visible === 1 ? '' : 'S'}`;
  };
  filterButtons.forEach(button => button.addEventListener('click', () => updateProjectFilter(button.dataset.filter)));

  let dialogOpener = null;
  const returnDialogFocus = () => { if (dialogOpener?.isConnected) dialogOpener.focus(); };
  document.querySelectorAll('[data-open-project]').forEach(button => button.addEventListener('click', () => {
    const project = projects[button.dataset.openProject];
    if (!project) return;
    dialogOpener = button;
    document.querySelector('#dialog-category').textContent = project.category;
    document.querySelector('#dialog-title').textContent = project.name;
    document.querySelector('#dialog-description').textContent = project.description;
    const technologyList = document.querySelector('#dialog-tech-list');
    const technologySection = document.querySelector('.dialog-tech');
    technologySection.hidden = project.tech.length === 0;
    technologyList.replaceChildren(...project.tech.map(technology => {
      const item = document.createElement('li');
      item.textContent = technology;
      return item;
    }));
    document.querySelector('.dialog-note').textContent = project.url
      ? 'Use the View Project link on this card to open the project in a new tab.'
      : 'No public project URL was provided.';
    dialog.showModal();
    dialogClose.focus();
  }));
  dialogClose.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', returnDialogFocus);

  form.addEventListener('submit', event => {
    event.preventDefault();
    formStatus.classList.remove('success');
    const emailField = form.elements.email;
    if (!form.reportValidity()) {
      formStatus.textContent = emailField.validity.typeMismatch ? 'Please enter a valid email address.' : 'Please complete each required field before continuing.';
      return;
    }
    const recipient = document.querySelector('[data-email-link]').getAttribute('href').replace(/^mailto:/i, '');
    if (!recipient) {
      formStatus.textContent = 'The contact email address is not configured.';
      return;
    }
    const values = new FormData(form);
    const subject = String(values.get('subject')).trim();
    const message = `From: ${String(values.get('name')).trim()} (${String(values.get('email')).trim()})\n\n${String(values.get('message')).trim()}`;
    formStatus.textContent = 'Your email app is opening with the message ready to send.';
    formStatus.classList.add('success');
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  });

  document.querySelector('#year').textContent = String(new Date().getFullYear());

  const navLinks = [...navigation.querySelectorAll('a[href^="#"]')];
  const pageSections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  let scrollQueued = false;
  const markCurrentSection = () => {
    const marker = window.scrollY + parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) + 110;
    let current = pageSections[0];
    pageSections.forEach(section => { if (section.offsetTop <= marker) current = section; });
    navLinks.forEach(link => {
      if (link.hash === `#${current.id}`) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    scrollQueued = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(markCurrentSection);
    }
  }, { passive: true });
  markCurrentSection();

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-motion');
    const revealItems = document.querySelectorAll('.about-heading,.about-copy,.skill-panel,.project-card,.learning-item,.contact-copy,.contact-form');
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    revealItems.forEach(item => { item.classList.add('reveal-ready'); revealObserver.observe(item); });
  }
})();
