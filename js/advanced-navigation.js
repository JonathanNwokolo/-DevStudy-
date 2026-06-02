/**
 * Advanced Navigation & UX Features
 * Full Stack & UX/UI Professional Implementation
 */

// ==========================================
// Global State
// ==========================================
const AppState = {
  bookmarks: JSON.parse(localStorage.getItem('devstudy_bookmarks') || '[]'),
  searchIndex: [],
  currentSection: null,
  shortcuts: {}
};

// ==========================================
// Initialize All Features
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
  initializeSearch();
  initializeSidebar();
  initializeBookmarks();
  initializeBreadcrumbs();
  initializeKeyboardShortcuts();
  initializeReadingProgress();
  initializeTableOfContents();
  initializeMegaMenu();
  initializeScrollSpy();
  buildSearchIndex();
  updateBookmarkCount();
  initializeMobileMenu();
  initializeDropdowns();
  initializeScrollReveal();
  initializeIntersectionAnimations();
});

// ==========================================
// Scroll Reveal Animations
// ==========================================
function initializeScrollReveal() {
  const revealElements = document.querySelectorAll('.topic-card, .info-card, .ref-card');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
}

// ==========================================
// Intersection Animations
// ==========================================
function initializeIntersectionAnimations() {
  // Animate stats on scroll
  const stats = document.querySelectorAll('.stat-number, .mini-stat-number');
  
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const value = target.textContent;
        
        // Only animate numbers
        if (!isNaN(parseInt(value))) {
          animateValue(target, 0, parseInt(value), 2000);
        }
        
        statsObserver.unobserve(target);
      }
    });
  }, { threshold: 0.5 });
  
  stats.forEach(stat => statsObserver.observe(stat));
}

function animateValue(element, start, end, duration) {
  const range = end - start;
  const increment = range / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= end) {
      element.textContent = end + (element.textContent.includes('+') ? '+' : '');
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
    }
  }, 16);
}

// ==========================================
// Mobile Menu Enhancement
// ==========================================
function initializeMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const navLinks = document.querySelector('.nav-links');
  
  if (!mobileMenuBtn || !navLinks) return;
  
  // Toggle menu
  mobileMenuBtn.addEventListener('click', () => {
    const isActive = navLinks.classList.contains('active');
    
    if (isActive) {
      closeMenu();
    } else {
      openMenu();
    }
  });
  
  // Close on overlay click
  mobileOverlay?.addEventListener('click', closeMenu);
  
  // Close on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 968) {
        closeMenu();
      }
    });
  });
  
  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
      closeMenu();
    }
  });
  
  function openMenu() {
    navLinks.classList.add('active');
    mobileMenuBtn.classList.add('active');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
    mobileOverlay?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  
  function closeMenu() {
    navLinks.classList.remove('active');
    mobileMenuBtn.classList.remove('active');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileOverlay?.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ==========================================
// Mobile Dropdown Enhancement
// ==========================================
function initializeDropdowns() {
  const dropdowns = document.querySelectorAll('.nav-item-dropdown');
  
  dropdowns.forEach(dropdown => {
    const link = dropdown.querySelector('.nav-link');
    
    // For mobile: toggle on click
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 968) {
        e.preventDefault();
        dropdown.classList.toggle('active');
        
        // Close other dropdowns
        dropdowns.forEach(other => {
          if (other !== dropdown) {
            other.classList.remove('active');
          }
        });
      }
    });
  });
}

// ==========================================
// Global Search
// ==========================================
function initializeSearch() {
  const searchToggle = document.getElementById('searchToggle');
  const searchPanel = document.getElementById('searchPanel');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('globalSearch');
  const searchResults = document.getElementById('searchResults');

  if (searchToggle) {
    searchToggle.addEventListener('click', () => {
      searchPanel.classList.add('active');
      setTimeout(() => searchInput.focus(), 100);
    });
  }

  if (searchClose) {
    searchClose.addEventListener('click', () => {
      searchPanel.classList.remove('active');
      searchInput.value = '';
      searchResults.innerHTML = '';
    });
  }

  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchPanel.classList.contains('active')) {
      searchPanel.classList.remove('active');
    }
  });

  // Close on click outside
  document.addEventListener('click', (e) => {
    if (!searchPanel.contains(e.target) && !searchToggle.contains(e.target)) {
      searchPanel.classList.remove('active');
    }
  });

  // Search functionality
  if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        performSearch(e.target.value);
      }, 300);
    });
  }
}

function buildSearchIndex() {
  AppState.searchIndex = [];
  
  // Index all sections
  document.querySelectorAll('section[id]').forEach(section => {
    const title = section.querySelector('h2, h1')?.textContent || '';
    const description = section.querySelector('p')?.textContent || '';
    const id = section.id;
    
    AppState.searchIndex.push({
      type: 'section',
      title: title,
      description: description.substring(0, 100),
      url: `#${id}`,
      icon: getSectionIcon(id)
    });
  });
  
  // Index all topic cards
  document.querySelectorAll('.topic-card').forEach(card => {
    const title = card.querySelector('.topic-title')?.textContent || '';
    const description = card.querySelector('.topic-description')?.textContent || '';
    const parentSection = card.closest('section[id]');
    
    if (parentSection) {
      AppState.searchIndex.push({
        type: 'topic',
        title: title,
        description: description.substring(0, 100),
        url: `#${parentSection.id}`,
        icon: '📘'
      });
    }
  });
}

function getSectionIcon(id) {
  const icons = {
    'html': '📄',
    'css': '🎨',
    'javascript': '⚡',
    'react': '⚛️',
    'vue': '💚',
    'git': '🔀',
    'home': '🏠'
  };
  return icons[id] || '📚';
}

function performSearch(query) {
  const searchResults = document.getElementById('searchResults');
  
  if (!query || query.length < 2) {
    searchResults.innerHTML = '';
    return;
  }
  
  const results = AppState.searchIndex.filter(item => {
    const searchText = (item.title + ' ' + item.description).toLowerCase();
    return searchText.includes(query.toLowerCase());
  });
  
  if (results.length === 0) {
    searchResults.innerHTML = `
      <div class="empty-state">
        Nenhum resultado encontrado para "${query}"
      </div>
    `;
    return;
  }
  
  const grouped = groupSearchResults(results);
  searchResults.innerHTML = '';
  
  Object.entries(grouped).forEach(([category, items]) => {
    const categoryDiv = document.createElement('div');
    categoryDiv.innerHTML = `<div class="search-category">${category}</div>`;
    searchResults.appendChild(categoryDiv);
    
    items.forEach(item => {
      const resultItem = createSearchResultItem(item);
      searchResults.appendChild(resultItem);
    });
  });
}

function groupSearchResults(results) {
  return results.reduce((acc, item) => {
    const category = item.type === 'section' ? 'Seções' : 'Tópicos';
    if (!acc[category]) acc[category] = [];
    acc[category].push(item);
    return acc;
  }, {});
}

function createSearchResultItem(item) {
  const div = document.createElement('div');
  div.className = 'search-result-item';
  div.innerHTML = `
    <div class="search-result-icon">${item.icon}</div>
    <div class="search-result-content">
      <div class="search-result-title">${item.title}</div>
      <div class="search-result-description">${item.description}</div>
    </div>
  `;
  
  div.addEventListener('click', () => {
    window.location.hash = item.url;
    document.getElementById('searchPanel').classList.remove('active');
  });
  
  return div;
}

// ==========================================
// Quick Access Sidebar
// ==========================================
function initializeSidebar() {
  const sidebar = document.getElementById('quickAccessSidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebarClose = document.getElementById('sidebarClose');
  const tabs = document.querySelectorAll('.sidebar-tab');
  
  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
      sidebar.classList.toggle('active');
    });
  }
  
  if (sidebarClose) {
    sidebarClose.addEventListener('click', () => {
      sidebar.classList.remove('active');
    });
  }
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const tabName = tab.dataset.tab;
      
      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Update active content
      document.querySelectorAll('.sidebar-tab-content').forEach(content => {
        content.classList.remove('active');
      });
      
      const targetContent = tabName === 'toc' ? 
        document.getElementById('tocContent') : 
        document.getElementById('bookmarksContent');
      
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });
}

// ==========================================
// Table of Contents
// ==========================================
function initializeTableOfContents() {
  const tocContainer = document.getElementById('tableOfContents');
  if (!tocContainer) return;
  
  const sections = document.querySelectorAll('section[id], .topic-card h3');
  let sectionCount = 0;
  let readingTime = 0;
  
  tocContainer.innerHTML = '';
  
  document.querySelectorAll('section[id]').forEach(section => {
    const heading = section.querySelector('h2, h1');
    if (!heading) return;
    
    const id = section.id;
    const text = heading.textContent;
    
    const tocItem = document.createElement('a');
    tocItem.href = `#${id}`;
    tocItem.className = 'toc-item';
    tocItem.textContent = text;
    tocItem.dataset.section = id;
    
    tocItem.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });
    
    tocContainer.appendChild(tocItem);
    sectionCount++;
    
    // Estimate reading time (200 words per minute)
    const wordCount = section.textContent.split(/\s+/).length;
    readingTime += Math.ceil(wordCount / 200);
  });
  
  // Update stats
  const sectionCountElement = document.getElementById('sectionCount');
  const readingTimeElement = document.getElementById('readingTime');
  
  if (sectionCountElement) sectionCountElement.textContent = sectionCount;
  if (readingTimeElement) readingTimeElement.textContent = readingTime;
}

// ==========================================
// Scroll Spy
// ==========================================
function initializeScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        AppState.currentSection = id;
        
        // Update TOC active state
        document.querySelectorAll('.toc-item').forEach(item => {
          item.classList.remove('active');
        });
        
        const activeItem = document.querySelector(`.toc-item[data-section="${id}"]`);
        if (activeItem) {
          activeItem.classList.add('active');
        }
        
        // Update nav active state
        updateNavActiveState(id);
      }
    });
  }, observerOptions);
  
  sections.forEach(section => observer.observe(section));
}

function updateNavActiveState(sectionId) {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });
  
  const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
  if (activeLink) {
    activeLink.classList.add('active');
  }
}

// ==========================================
// Bookmarks System
// ==========================================
function initializeBookmarks() {
  const bookmarkToggle = document.getElementById('bookmarkToggle');
  const bookmarksPanel = document.getElementById('bookmarksPanel');
  const panelClose = document.getElementById('panelClose');
  const panelOverlay = document.getElementById('panelOverlay');
  
  if (bookmarkToggle) {
    bookmarkToggle.addEventListener('click', () => {
      bookmarksPanel.classList.add('active');
      renderBookmarks();
    });
  }
  
  if (panelClose || panelOverlay) {
    [panelClose, panelOverlay].forEach(el => {
      el?.addEventListener('click', () => {
        bookmarksPanel.classList.remove('active');
      });
    });
  }
  
  // Add bookmark buttons to sections
  addBookmarkButtons();
  updateBookmarkCount();
  renderSidebarBookmarks();
}

function addBookmarkButtons() {
  document.querySelectorAll('section[id] .section-header, .topic-card h3').forEach(header => {
    if (header.querySelector('.bookmark-btn')) return;
    
    const section = header.closest('section[id]') || header.closest('.topic-card');
    const sectionId = section?.id || header.textContent.trim().replace(/\s+/g, '-').toLowerCase();
    
    const btn = document.createElement('button');
    btn.className = 'bookmark-btn';
    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M4 2h10a1 1 0 0 1 1 1v14l-6-4-6 4V3a1 1 0 0 1 1-1z" stroke="currentColor" stroke-width="2" fill="${isBookmarked(sectionId) ? 'currentColor' : 'none'}"/>
      </svg>
    `;
    btn.title = 'Adicionar aos favoritos';
    btn.style.cssText = 'position:absolute;right:1rem;top:1rem;background:rgba(255,255,255,0.9);border:none;width:32px;height:32px;border-radius:6px;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#667eea;transition:all 0.2s;';
    
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleBookmark(sectionId, header.textContent);
      btn.querySelector('path').setAttribute('fill', isBookmarked(sectionId) ? 'currentColor' : 'none');
    });
    
    header.style.position = 'relative';
    header.appendChild(btn);
  });
}

function isBookmarked(id) {
  return AppState.bookmarks.some(b => b.id === id);
}

function toggleBookmark(id, title) {
  const existingIndex = AppState.bookmarks.findIndex(b => b.id === id);
  
  if (existingIndex > -1) {
    AppState.bookmarks.splice(existingIndex, 1);
  } else {
    AppState.bookmarks.push({
      id: id,
      title: title,
      timestamp: new Date().toISOString(),
      url: window.location.pathname + '#' + id
    });
  }
  
  localStorage.setItem('devstudy_bookmarks', JSON.stringify(AppState.bookmarks));
  updateBookmarkCount();
  renderBookmarks();
  renderSidebarBookmarks();
}

function updateBookmarkCount() {
  const count = document.getElementById('bookmarkCount');
  if (count) {
    count.textContent = AppState.bookmarks.length;
    count.classList.toggle('has-items', AppState.bookmarks.length > 0);
  }
}

function renderBookmarks() {
  const container = document.getElementById('panelBookmarksList');
  if (!container) return;
  
  if (AppState.bookmarks.length === 0) {
    container.innerHTML = '<div class="empty-state">Nenhum favorito adicionado ainda.</div>';
    return;
  }
  
  container.innerHTML = AppState.bookmarks.map(bookmark => `
    <div class="bookmark-item" data-id="${bookmark.id}">
      <div class="bookmark-item-header">
        <div class="bookmark-item-title">${bookmark.title}</div>
        <button class="bookmark-item-remove" onclick="removeBookmark('${bookmark.id}')" aria-label="Remover favorito">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
      <div class="bookmark-item-meta">
        Adicionado em ${new Date(bookmark.timestamp).toLocaleDateString('pt-BR')}
      </div>
    </div>
  `).join('');
  
  // Add click handlers
  container.querySelectorAll('.bookmark-item').forEach(item => {
    item.addEventListener('click', (e) => {
      if (!e.target.closest('.bookmark-item-remove')) {
        const id = item.dataset.id;
        window.location.hash = id;
        document.getElementById('bookmarksPanel').classList.remove('active');
      }
    });
  });
}

function renderSidebarBookmarks() {
  const container = document.getElementById('bookmarksList');
  if (!container) return;
  
  if (AppState.bookmarks.length === 0) {
    container.innerHTML = '<p class="empty-state">Nenhum favorito adicionado ainda.</p>';
    return;
  }
  
  container.innerHTML = AppState.bookmarks.map(bookmark => `
    <a href="#${bookmark.id}" class="toc-item">
      ${bookmark.title}
    </a>
  `).join('');
}

function removeBookmark(id) {
  const index = AppState.bookmarks.findIndex(b => b.id === id);
  if (index > -1) {
    AppState.bookmarks.splice(index, 1);
    localStorage.setItem('devstudy_bookmarks', JSON.stringify(AppState.bookmarks));
    updateBookmarkCount();
    renderBookmarks();
    renderSidebarBookmarks();
    
    // Update button in page
    const btn = document.querySelector(`[data-section="${id}"] .bookmark-btn path`);
    if (btn) btn.setAttribute('fill', 'none');
  }
}

// ==========================================
// Breadcrumbs
// ==========================================
function initializeBreadcrumbs() {
  const breadcrumbsContainer = document.getElementById('breadcrumbsContainer');
  const breadcrumbs = document.getElementById('breadcrumbs');
  
  if (!breadcrumbs) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
      breadcrumbsContainer.classList.add('visible');
      updateBreadcrumbs();
    } else {
      breadcrumbsContainer.classList.remove('visible');
    }
  });
}

function updateBreadcrumbs() {
  const breadcrumbs = document.getElementById('breadcrumbs');
  if (!breadcrumbs) return;
  
  const currentSection = AppState.currentSection || 'home';
  const sectionElement = document.getElementById(currentSection);
  const sectionTitle = sectionElement?.querySelector('h1, h2')?.textContent || 'Início';
  
  breadcrumbs.innerHTML = `
    <li class="breadcrumb-item"><a href="#home">Início</a></li>
    ${currentSection !== 'home' ? `<li class="breadcrumb-item">${sectionTitle}</li>` : ''}
  `;
}

// ==========================================
// Reading Progress
// ==========================================
function initializeReadingProgress() {
  const progressBar = document.getElementById('readingProgress');
  if (!progressBar) return;
  
  window.addEventListener('scroll', () => {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    const progress = (scrolled / documentHeight) * 100;
    
    progressBar.style.width = `${Math.min(progress, 100)}%`;
    progressBar.setAttribute('aria-valuenow', Math.min(progress, 100));
  });
}

// ==========================================
// Mega Menu
// ==========================================
function initializeMegaMenu() {
  const dropdowns = document.querySelectorAll('.nav-item-dropdown');
  
  dropdowns.forEach(dropdown => {
    const link = dropdown.querySelector('.nav-link');
    const menu = dropdown.querySelector('.mega-menu');
    
    dropdown.addEventListener('mouseenter', () => {
      link.setAttribute('aria-expanded', 'true');
    });
    
    dropdown.addEventListener('mouseleave', () => {
      link.setAttribute('aria-expanded', 'false');
    });
  });
}

// ==========================================
// Keyboard Shortcuts
// ==========================================
function initializeKeyboardShortcuts() {
  const shortcutsHelp = document.getElementById('shortcutsHelp');
  
  AppState.shortcuts = {
    'ctrl+k': () => document.getElementById('searchToggle')?.click(),
    's': () => document.getElementById('sidebarToggle')?.click(),
    't': () => document.getElementById('themeToggle')?.click(),
    'b': () => document.getElementById('bookmarkToggle')?.click(),
    '?': () => shortcutsHelp?.classList.toggle('active'),
    'escape': () => {
      shortcutsHelp?.classList.remove('active');
      document.getElementById('searchPanel')?.classList.remove('active');
      document.getElementById('bookmarksPanel')?.classList.remove('active');
    }
  };
  
  document.addEventListener('keydown', (e) => {
    // Don't trigger shortcuts when typing in inputs
    if (e.target.matches('input, textarea')) {
      if (e.key === 'Escape') {
        e.target.blur();
      }
      return;
    }
    
    const key = e.ctrlKey ? `ctrl+${e.key.toLowerCase()}` : e.key.toLowerCase();
    
    if (AppState.shortcuts[key]) {
      e.preventDefault();
      AppState.shortcuts[key]();
    }
  });
  
  // Close shortcuts help
  const shortcutsClose = shortcutsHelp?.querySelector('.shortcuts-close');
  const shortcutsOverlay = shortcutsHelp?.querySelector('.shortcuts-overlay');
  
  [shortcutsClose, shortcutsOverlay].forEach(el => {
    el?.addEventListener('click', () => {
      shortcutsHelp?.classList.remove('active');
    });
  });
}

// ==========================================
// Utility Functions
// ==========================================
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Make removeBookmark available globally
window.removeBookmark = removeBookmark;

// Log initialization
console.log('🚀 Advanced Navigation & UX Features initialized');
console.log('📚 Press ? to view keyboard shortcuts');
