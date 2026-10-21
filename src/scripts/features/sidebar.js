import { state } from '../core/state.js';

/** Barra lateral de acesso rápido (index.html): abas, sumário (TOC) e scrollspy. */

export function initSidebar() {
  const sidebar = document.getElementById('quickAccessSidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebarClose = document.getElementById('sidebarClose');
  const tabs = document.querySelectorAll('.sidebar-tab');

  if (sidebar && sidebarToggle) {
    sidebarToggle.addEventListener('click', () => sidebar.classList.toggle('active'));
  }

  if (sidebar && sidebarClose) {
    sidebarClose.addEventListener('click', () => sidebar.classList.remove('active'));
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const tabName = tab.dataset.tab;

      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      document.querySelectorAll('.sidebar-tab-content').forEach((content) => {
        content.classList.remove('active');
      });

      const targetContent =
        tabName === 'toc' ? document.getElementById('tocContent') : document.getElementById('bookmarksContent');

      if (targetContent) targetContent.classList.add('active');
    });
  });
}

export function initTableOfContents() {
  const tocContainer = document.getElementById('tableOfContents');
  if (!tocContainer) return;

  let sectionCount = 0;
  let readingTime = 0;

  tocContainer.innerHTML = '';

  document.querySelectorAll('section[id]').forEach((section) => {
    const heading = section.querySelector('h2, h1');
    if (!heading) return;

    const id = section.id;

    const tocItem = document.createElement('a');
    tocItem.href = `#${id}`;
    tocItem.className = 'toc-item';
    tocItem.textContent = heading.textContent;
    tocItem.dataset.section = id;

    tocItem.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });

    tocContainer.appendChild(tocItem);
    sectionCount++;

    // Tempo de leitura estimado (200 palavras por minuto)
    const wordCount = section.textContent.split(/\s+/).length;
    readingTime += Math.ceil(wordCount / 200);
  });

  const sectionCountElement = document.getElementById('sectionCount');
  const readingTimeElement = document.getElementById('readingTime');

  if (sectionCountElement) sectionCountElement.textContent = sectionCount;
  if (readingTimeElement) readingTimeElement.textContent = readingTime;
}

/** Marca a seção visível no TOC e no menu principal (único responsável por esse destaque). */
export function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const id = entry.target.id;
        state.currentSection = id;

        document.querySelectorAll('.toc-item').forEach((item) => item.classList.remove('active'));
        document.querySelector(`.toc-item[data-section="${CSS.escape(id)}"]`)?.classList.add('active');

        updateNavActiveState(id);
      });
    },
    { root: null, rootMargin: '-20% 0px -70% 0px', threshold: 0 },
  );

  sections.forEach((section) => observer.observe(section));
}

function updateNavActiveState(sectionId) {
  document.querySelectorAll('.nav-link').forEach((link) => link.classList.remove('active'));
  document.querySelector(`.nav-link[href="#${CSS.escape(sectionId)}"]`)?.classList.add('active');
}
