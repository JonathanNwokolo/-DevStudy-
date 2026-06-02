/**
 * DevStudy - JavaScript Interativo
 * Funções para tornar o site de estudos interativo
 */

// ==========================================
// Inicialização
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    initializeNavigation();
    initializeBackToTop();
    initializeCopyButtons();
    initializeColorPicker();
    initializeFlexPlayground();
    initializeLiveEditor();
    initializeSmoothScroll();
    initializeIntersectionObserver();
    
    // Inicializar autocomplete após um pequeno delay para garantir que os elementos existam
    setTimeout(initializeAutocomplete, 300);
});

// ==========================================
// Tema Claro/Escuro
// ==========================================
function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            // Animação do botão
            themeToggle.classList.add('rotating');
            setTimeout(() => {
                themeToggle.classList.remove('rotating');
            }, 300);
        });
    }
}

// ==========================================
// Navegação
// ==========================================
function initializeNavigation() {
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinksContainer = document.querySelector('.nav-links');
    
    // Scroll effect no header
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Adiciona sombra quando rola
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Destaca link ativo baseado na seção visível
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // Menu mobile
    if (mobileMenuBtn && navLinksContainer) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinksContainer.classList.toggle('mobile-open');
            mobileMenuBtn.classList.toggle('active');
        });
    }
}

// ==========================================
// Smooth Scroll
// ==========================================
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==========================================
// Botão Voltar ao Topo
// ==========================================
function initializeBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (!backToTopBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==========================================
// Copiar Código
// ==========================================
function initializeCopyButtons() {
    // Função global para copiar código
    window.copyCode = function(button) {
        const codeBlock = button.closest('.code-example').querySelector('code');
        
        if (!codeBlock) return;
        
        // Remove os comentários de explicação para copiar código limpo
        let codeText = codeBlock.innerText;
        
        navigator.clipboard.writeText(codeText).then(() => {
            const originalText = button.innerHTML;
            button.innerHTML = '✓ Copiado!';
            button.classList.add('copied');
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.classList.remove('copied');
            }, 2000);
        }).catch(err => {
            console.error('Erro ao copiar:', err);
            button.innerHTML = '✗ Erro';
        });
    };
}

// ==========================================
// Color Picker Interativo
// ==========================================
function initializeColorPicker() {
    const colorPicker = document.getElementById('colorPicker');
    const colorResult = document.getElementById('colorResult');
    const colorCodes = document.getElementById('colorCodes');
    
    if (!colorPicker || !colorResult || !colorCodes) return;
    
    function updateColor() {
        const color = colorPicker.value;
        
        // Atualiza o preview
        colorResult.style.background = color;
        colorResult.style.color = isLightColor(color) ? '#333' : '#fff';
        
        // Converte para diferentes formatos
        const rgb = hexToRgb(color);
        const hsl = hexToHsl(color);
        
        colorCodes.innerHTML = `
            <code>HEX: ${color}</code>
            <code>RGB: rgb(${rgb.r}, ${rgb.g}, ${rgb.b})</code>
            <code>HSL: hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)</code>
        `;
    }
    
    colorPicker.addEventListener('input', updateColor);
    updateColor(); // Inicializa
}

// Helpers para cores
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
}

function hexToHsl(hex) {
    const { r, g, b } = hexToRgb(hex);
    const r1 = r / 255;
    const g1 = g / 255;
    const b1 = b / 255;
    
    const max = Math.max(r1, g1, b1);
    const min = Math.min(r1, g1, b1);
    let h, s, l = (max + min) / 2;
    
    if (max === min) {
        h = s = 0;
    } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        
        switch (max) {
            case r1: h = ((g1 - b1) / d + (g1 < b1 ? 6 : 0)) / 6; break;
            case g1: h = ((b1 - r1) / d + 2) / 6; break;
            case b1: h = ((r1 - g1) / d + 4) / 6; break;
        }
    }
    
    return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
    };
}

function isLightColor(hex) {
    const { r, g, b } = hexToRgb(hex);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128;
}

// ==========================================
// Flexbox Playground
// ==========================================
function initializeFlexPlayground() {
    window.updateFlexDemo = function() {
        const container = document.getElementById('flexDemoContainer');
        const justifyContent = document.getElementById('justifyContent');
        const alignItems = document.getElementById('alignItems');
        const flexDirection = document.getElementById('flexDirection');
        const flexGap = document.getElementById('flexGap');
        const gapValue = document.getElementById('gapValue');
        const codeOutput = document.getElementById('flexCodeOutput');
        
        if (!container) return;
        
        // Aplica os estilos
        container.style.justifyContent = justifyContent.value;
        container.style.alignItems = alignItems.value;
        container.style.flexDirection = flexDirection.value;
        container.style.gap = flexGap.value + 'px';
        
        // Atualiza o display do gap
        gapValue.textContent = flexGap.value + 'px';
        
        // Atualiza o código exibido
        codeOutput.innerHTML = `<pre><code>.container {
    display: flex;
    justify-content: ${justifyContent.value};
    align-items: ${alignItems.value};
    flex-direction: ${flexDirection.value};
    gap: ${flexGap.value}px;
}</code></pre>`;
    };
}

// ==========================================
// Editor de Código ao Vivo
// ==========================================
function initializeLiveEditor() {
    const htmlEditor = document.getElementById('htmlEditor');
    const cssEditor = document.getElementById('cssEditor');
    const previewFrame = document.getElementById('previewFrame');
    const editorTabs = document.querySelectorAll('.editor-tab');
    
    if (!htmlEditor || !cssEditor || !previewFrame) return;
    
    // Trocar entre abas
    editorTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            editorTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const tabType = tab.getAttribute('data-tab');
            if (tabType === 'html') {
                htmlEditor.style.display = 'block';
                cssEditor.style.display = 'none';
            } else {
                htmlEditor.style.display = 'none';
                cssEditor.style.display = 'block';
            }
        });
    });
    
    // Atualizar preview
    function updatePreview() {
        const html = htmlEditor.value;
        const css = cssEditor.value;
        
        const previewContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <style>
                    * {
                        margin: 0;
                        padding: 0;
                        box-sizing: border-box;
                    }
                    body {
                        font-family: 'Inter', -apple-system, sans-serif;
                        padding: 20px;
                        min-height: 100vh;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    ${css}
                </style>
            </head>
            <body>
                ${html}
            </body>
            </html>
        `;
        
        const previewDoc = previewFrame.contentDocument || previewFrame.contentWindow.document;
        previewDoc.open();
        previewDoc.write(previewContent);
        previewDoc.close();
    }
    
    // Debounce para performance
    let debounceTimer;
    function debounceUpdate() {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(updatePreview, 300);
    }
    
    htmlEditor.addEventListener('input', debounceUpdate);
    cssEditor.addEventListener('input', debounceUpdate);
    
    // Inicializa o preview
    updatePreview();
    
    // Função global para resetar o editor
    window.resetEditor = function() {
        htmlEditor.value = `<div class="card">
    <h2>Meu Cartão</h2>
    <p>Este é um exemplo interativo!</p>
    <button>Clique aqui</button>
</div>`;
        
        cssEditor.value = `.card {
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    padding: 2rem;
    border-radius: 16px;
    text-align: center;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

h2 {
    margin-bottom: 1rem;
}

button {
    background: white;
    color: #667eea;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    font-weight: bold;
    cursor: pointer;
    transition: transform 0.3s;
}

button:hover {
    transform: scale(1.1);
}`;
        
        updatePreview();
    };
}

// ==========================================
// Intersection Observer (Animações ao scroll)
// ==========================================
function initializeIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // Para de observar após animar
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observa cards de tópicos
    document.querySelectorAll('.topic-card, .info-card, .ref-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Adiciona classe de animação
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    </style>
`);

// ==========================================
// TOAST NOTIFICATIONS SYSTEM
// ==========================================
const Toast = {
    container: null,
    
    init() {
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.id = 'toast-container';
            this.container.className = 'toast-container';
            document.body.appendChild(this.container);
        }
    },
    
    show(message, type = 'success', duration = 3000) {
        this.init();
        
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const icon = {
            success: '✓',
            error: '✗',
            info: 'ℹ',
            warning: '⚠'
        }[type] || 'ℹ';
        
        toast.innerHTML = `
            <span class="toast-icon">${icon}</span>
            <span class="toast-message">${message}</span>
            <button class="toast-close" onclick="this.parentElement.remove()">×</button>
        `;
        
        this.container.appendChild(toast);
        
        // Animação de entrada
        setTimeout(() => toast.classList.add('toast-show'), 10);
        
        // Remove após duração
        setTimeout(() => {
            toast.classList.remove('toast-show');
            setTimeout(() => toast.remove(), 300);
        }, duration);
    },
    
    success(message, duration) {
        this.show(message, 'success', duration);
    },
    
    error(message, duration) {
        this.show(message, 'error', duration);
    },
    
    info(message, duration) {
        this.show(message, 'info', duration);
    },
    
    warning(message, duration) {
        this.show(message, 'warning', duration);
    }
};

// Torna Toast global
window.Toast = Toast;

// ==========================================
// SEARCH SYSTEM (Para Cheat Sheets e Erros)
// ==========================================
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const searchableCards = document.querySelectorAll('.cheat-card, .erro-card, .topic-card');
    
    if (!searchInput || searchableCards.length === 0) return;
    
    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        let visibleCount = 0;
        
        if (!query) {
            // Mostra todos se busca vazia
            searchableCards.forEach(card => {
                card.style.display = '';
                card.classList.remove('search-highlight');
            });
            return;
        }
        
        searchableCards.forEach(card => {
            const text = card.textContent.toLowerCase();
            const title = card.querySelector('h3, .cheat-card-title, .erro-title');
            const titleText = title ? title.textContent.toLowerCase() : '';
            
            if (text.includes(query) || titleText.includes(query)) {
                card.style.display = '';
                card.classList.add('search-highlight');
                visibleCount++;
                
                // Highlight no título se encontrar
                if (title && titleText.includes(query)) {
                    const regex = new RegExp(`(${query})`, 'gi');
                    const highlightedText = title.textContent.replace(regex, '<mark>$1</mark>');
                    title.innerHTML = highlightedText;
                }
            } else {
                card.style.display = 'none';
                card.classList.remove('search-highlight');
            }
        });
        
        // Mostra toast com resultado
        if (visibleCount === 0) {
            Toast.warning(`Nenhum resultado para "${query}"`);
        } else {
            Toast.success(`${visibleCount} resultado${visibleCount > 1 ? 's' : ''} encontrado${visibleCount > 1 ? 's' : ''}`);
        }
    }
    
    // Event listeners
    searchInput.addEventListener('input', debounce(performSearch, 300));
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
    
    // Função debounce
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
    
    // Botão de limpar busca
    const clearSearchBtn = document.createElement('button');
    clearSearchBtn.className = 'clear-search-btn';
    clearSearchBtn.innerHTML = '×';
    clearSearchBtn.title = 'Limpar busca';
    clearSearchBtn.style.display = 'none';
    searchInput.parentElement.appendChild(clearSearchBtn);
    
    searchInput.addEventListener('input', () => {
        clearSearchBtn.style.display = searchInput.value ? 'flex' : 'none';
    });
    
    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearSearchBtn.style.display = 'none';
        performSearch();
    });
}

// ==========================================
// PROGRESS TRACKER (Para erros comuns)
// ==========================================
const ProgressTracker = {
    storageKey: 'devstudy-progress',
    
    init() {
        this.loadProgress();
        this.addCheckboxes();
        this.updateProgressBar();
    },
    
    loadProgress() {
        const saved = localStorage.getItem(this.storageKey);
        return saved ? JSON.parse(saved) : {};
    },
    
    saveProgress(progress) {
        localStorage.setItem(this.storageKey, JSON.stringify(progress));
    },
    
    addCheckboxes() {
        document.querySelectorAll('.erro-card').forEach((card, index) => {
            const progress = this.loadProgress();
            const id = `erro-${index}`;
            const isChecked = progress[id] || false;
            
            // Adiciona checkbox no header do card
            const header = card.querySelector('.erro-header');
            if (header && !header.querySelector('.erro-checkbox')) {
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.className = 'erro-checkbox';
                checkbox.id = id;
                checkbox.checked = isChecked;
                checkbox.title = 'Marcar como visto';
                
                if (isChecked) {
                    card.classList.add('erro-viewed');
                }
                
                checkbox.addEventListener('change', (e) => {
                    const progress = this.loadProgress();
                    progress[id] = e.target.checked;
                    this.saveProgress(progress);
                    
                    if (e.target.checked) {
                        card.classList.add('erro-viewed');
                        Toast.success('Erro marcado como visto!');
                    } else {
                        card.classList.remove('erro-viewed');
                    }
                    
                    this.updateProgressBar();
                });
                
                header.insertBefore(checkbox, header.firstChild);
            }
        });
    },
    
    updateProgressBar() {
        const progressBar = document.getElementById('progressBar');
        const progressText = document.getElementById('progressText');
        
        if (!progressBar) return;
        
        const total = document.querySelectorAll('.erro-card').length;
        const progress = this.loadProgress();
        const completed = Object.values(progress).filter(Boolean).length;
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
        
        progressBar.style.width = `${percentage}%`;
        if (progressText) {
            progressText.textContent = `${completed}/${total} erros vistos (${percentage}%)`;
        }
    }
};

// ==========================================
// COPY CODE ENHANCED (com toast)
// ==========================================
function enhanceCopyButtons() {
    // Adiciona botões de copiar em todos os blocos de código
    document.querySelectorAll('pre code').forEach((codeBlock, index) => {
        const pre = codeBlock.parentElement;
        
        // Se já tem botão, pula
        if (pre.querySelector('.copy-btn')) return;
        
        const button = document.createElement('button');
        button.className = 'copy-btn';
        button.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Copiar</span>
        `;
        button.title = 'Copiar código';
        
        button.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(codeBlock.textContent);
                button.classList.add('copied');
                button.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>Copiado!</span>
                `;
                Toast.success('Código copiado!');
                
                setTimeout(() => {
                    button.classList.remove('copied');
                    button.innerHTML = `
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                        </svg>
                        <span>Copiar</span>
                    `;
                }, 2000);
            } catch (err) {
                console.error('Erro ao copiar:', err);
                Toast.error('Erro ao copiar código');
            }
        });
        
        pre.style.position = 'relative';
        pre.appendChild(button);
    });
}

// ==========================================
// SCROLL TO TOP BUTTON (cria se não existir)
// ==========================================
function ensureScrollToTop() {
    let btn = document.getElementById('backToTop');
    
    if (!btn) {
        btn = document.createElement('button');
        btn.id = 'backToTop';
        btn.className = 'back-to-top';
        btn.innerHTML = '↑';
        btn.title = 'Voltar ao topo';
        document.body.appendChild(btn);
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        });
        
        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ==========================================
// BREADCRUMBS (adiciona automaticamente)
// ==========================================
function addBreadcrumbs() {
    const main = document.querySelector('main, .container');
    if (!main || document.querySelector('.breadcrumbs')) return;
    
    const path = window.location.pathname;
    const pageName = document.title.split('-')[0].trim();
    
    // Não adiciona breadcrumbs na home
    if (path === '/' || path.endsWith('index.html')) return;
    
    const breadcrumbs = document.createElement('nav');
    breadcrumbs.className = 'breadcrumbs';
    breadcrumbs.setAttribute('aria-label', 'Breadcrumb');
    
    breadcrumbs.innerHTML = `
        <a href="index.html">Início</a>
        <span class="breadcrumb-separator">›</span>
        <span class="breadcrumb-current">${pageName}</span>
    `;
    
    // Insere antes do primeiro hero ou seção
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.parentNode.insertBefore(breadcrumbs, hero.nextSibling);
    } else if (main.firstChild) {
        main.insertBefore(breadcrumbs, main.firstChild);
    }
}

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K para focar na busca
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.focus();
                Toast.info('Digite para buscar');
            }
        }
        
        // Esc para limpar busca
        if (e.key === 'Escape') {
            const searchInput = document.getElementById('searchInput');
            if (searchInput && searchInput.value) {
                searchInput.value = '';
                searchInput.dispatchEvent(new Event('input'));
            }
        }
    });
}

// ==========================================
// AUTOCOMPLETE (para busca)
// ==========================================
function initializeAutocomplete() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    // Coleta todas as palavras-chave dos cards
    const keywords = new Set();
    document.querySelectorAll('.cheat-card h3, .erro-title, .topic-card h3').forEach(title => {
        title.textContent.split(' ').forEach(word => {
            if (word.length > 3) {
                keywords.add(word.toLowerCase());
            }
        });
    });
    
    const datalist = document.createElement('datalist');
    datalist.id = 'search-suggestions';
    keywords.forEach(keyword => {
        const option = document.createElement('option');
        option.value = keyword;
        datalist.appendChild(option);
    });
    
    searchInput.setAttribute('list', 'search-suggestions');
    searchInput.parentNode.appendChild(datalist);
}

// ==========================================
// INICIALIZAÇÃO DAS NOVAS FUNCIONALIDADES
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    // Inicializa tudo existente primeiro
    initializeTheme();
    initializeNavigation();
    initializeBackToTop();
    initializeCopyButtons();
    initializeColorPicker();
    initializeFlexPlayground();
    initializeLiveEditor();
    initializeSmoothScroll();
    initializeIntersectionObserver();
    
    // Novas funcionalidades
    setTimeout(() => {
        enhanceCopyButtons();
        initializeSearch();
        ProgressTracker.init();
        ensureScrollToTop();
        addBreadcrumbs();
        initializeKeyboardShortcuts();
        initializeAutocomplete();
    }, 500);
});

// ==========================================
// Tag Demo (ao clicar nas tags)
// ==========================================
window.showTagDemo = function(tagName) {
    // Cria um modal simples mostrando mais informações sobre a tag
    const demos = {
        'h1-h6': {
            title: 'Títulos H1-H6',
            html: '<h1>Título H1</h1>\n<h2>Título H2</h2>\n<h3>Título H3</h3>\n<h4>Título H4</h4>\n<h5>Título H5</h5>\n<h6>Título H6</h6>',
            desc: 'Use h1 para o título principal (apenas 1 por página), h2 para seções, h3 para subseções, etc.'
        },
        'p': {
            title: 'Parágrafo',
            html: '<p>Este é um parágrafo de texto.</p>\n<p>Este é outro parágrafo.</p>',
            desc: 'A tag <p> define um parágrafo. Navegadores adicionam margem automaticamente.'
        },
        'strong': {
            title: 'Texto Importante',
            html: '<p>Este texto é <strong>muito importante</strong>!</p>',
            desc: 'Use <strong> para indicar importância semântica, não apenas visual.'
        },
        'em': {
            title: 'Ênfase',
            html: '<p>Você <em>realmente</em> precisa fazer isso!</p>',
            desc: 'Use <em> para dar ênfase ao texto. Leitores de tela mudam a entonação.'
        },
        'mark': {
            title: 'Texto Marcado',
            html: '<p>O resultado <mark>destacado</mark> aqui.</p>',
            desc: 'Use <mark> para destacar texto relevante no contexto atual.'
        },
        'blockquote': {
            title: 'Citação em Bloco',
            html: '<blockquote>\n  <p>"A vida é o que acontece enquanto você está ocupado fazendo outros planos."</p>\n  <cite>— John Lennon</cite>\n</blockquote>',
            desc: 'Use para citações longas. A tag <cite> indica a fonte.'
        }
    };
    
    const demo = demos[tagName];
    if (!demo) return;
    
    // Por enquanto, apenas mostra um alert estilizado
    console.log(`Demo: ${demo.title}`, demo);
};

// ==========================================
// Animações extras
// ==========================================

// Adiciona efeito de typing no hero
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ==========================================
// Keyboard shortcuts
// ==========================================
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K para buscar (futuro)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        // Poderia abrir um modal de busca
        console.log('Busca ativada (em desenvolvimento)');
    }
    
    // Escape fecha modais
    if (e.key === 'Escape') {
        // Fecha qualquer modal aberto
    }
});

// ==========================================
// Console Easter Egg
// ==========================================
console.log('%c🚀 DevStudy', 'font-size: 24px; font-weight: bold; color: #667eea;');
console.log('%cBem-vindo ao código fonte!', 'font-size: 14px; color: #764ba2;');
console.log('%cDica: Inspecione os elementos para aprender mais sobre HTML e CSS!', 'font-size: 12px; color: #666;');

// ==========================================
// Sistema de Autocomplete (Intellisense)
// ==========================================

const autocompleteData = {
    html: [
        // Tags estruturais
        { tag: 'html', description: 'Elemento raiz do documento', snippet: '<html>\n\t$0\n</html>' },
        { tag: 'head', description: 'Metadados do documento', snippet: '<head>\n\t$0\n</head>' },
        { tag: 'body', description: 'Corpo do documento', snippet: '<body>\n\t$0\n</body>' },
        { tag: 'header', description: 'Cabeçalho da página/seção', snippet: '<header>\n\t$0\n</header>' },
        { tag: 'nav', description: 'Navegação', snippet: '<nav>\n\t$0\n</nav>' },
        { tag: 'main', description: 'Conteúdo principal', snippet: '<main>\n\t$0\n</main>' },
        { tag: 'section', description: 'Seção do documento', snippet: '<section>\n\t$0\n</section>' },
        { tag: 'article', description: 'Artigo independente', snippet: '<article>\n\t$0\n</article>' },
        { tag: 'aside', description: 'Conteúdo lateral', snippet: '<aside>\n\t$0\n</aside>' },
        { tag: 'footer', description: 'Rodapé da página/seção', snippet: '<footer>\n\t$0\n</footer>' },
        
        // Texto
        { tag: 'h1', description: 'Título principal', snippet: '<h1>$0</h1>' },
        { tag: 'h2', description: 'Subtítulo', snippet: '<h2>$0</h2>' },
        { tag: 'h3', description: 'Título nível 3', snippet: '<h3>$0</h3>' },
        { tag: 'h4', description: 'Título nível 4', snippet: '<h4>$0</h4>' },
        { tag: 'h5', description: 'Título nível 5', snippet: '<h5>$0</h5>' },
        { tag: 'h6', description: 'Título nível 6', snippet: '<h6>$0</h6>' },
        { tag: 'p', description: 'Parágrafo', snippet: '<p>$0</p>' },
        { tag: 'span', description: 'Container inline', snippet: '<span>$0</span>' },
        { tag: 'strong', description: 'Texto importante (negrito)', snippet: '<strong>$0</strong>' },
        { tag: 'em', description: 'Ênfase (itálico)', snippet: '<em>$0</em>' },
        { tag: 'b', description: 'Negrito', snippet: '<b>$0</b>' },
        { tag: 'i', description: 'Itálico', snippet: '<i>$0</i>' },
        { tag: 'u', description: 'Sublinhado', snippet: '<u>$0</u>' },
        { tag: 'mark', description: 'Texto destacado', snippet: '<mark>$0</mark>' },
        { tag: 'small', description: 'Texto pequeno', snippet: '<small>$0</small>' },
        { tag: 'del', description: 'Texto deletado', snippet: '<del>$0</del>' },
        { tag: 'ins', description: 'Texto inserido', snippet: '<ins>$0</ins>' },
        { tag: 'sub', description: 'Subscrito', snippet: '<sub>$0</sub>' },
        { tag: 'sup', description: 'Sobrescrito', snippet: '<sup>$0</sup>' },
        { tag: 'blockquote', description: 'Citação em bloco', snippet: '<blockquote>\n\t$0\n</blockquote>' },
        { tag: 'code', description: 'Código inline', snippet: '<code>$0</code>' },
        { tag: 'pre', description: 'Texto pré-formatado', snippet: '<pre>$0</pre>' },
        { tag: 'br', description: 'Quebra de linha', snippet: '<br>' },
        { tag: 'hr', description: 'Linha horizontal', snippet: '<hr>' },
        
        // Container
        { tag: 'div', description: 'Container de bloco', snippet: '<div>\n\t$0\n</div>' },
        { tag: 'div.class', description: 'Div com classe', snippet: '<div class="$1">\n\t$0\n</div>' },
        { tag: 'div#id', description: 'Div com ID', snippet: '<div id="$1">\n\t$0\n</div>' },
        
        // Links e mídia
        { tag: 'a', description: 'Link/âncora', snippet: '<a href="$1">$0</a>' },
        { tag: 'img', description: 'Imagem', snippet: '<img src="$1" alt="$0">' },
        { tag: 'video', description: 'Vídeo', snippet: '<video src="$1" controls>\n\t$0\n</video>' },
        { tag: 'audio', description: 'Áudio', snippet: '<audio src="$1" controls>\n\t$0\n</audio>' },
        { tag: 'iframe', description: 'Frame embutido', snippet: '<iframe src="$1"></iframe>' },
        { tag: 'picture', description: 'Imagem responsiva', snippet: '<picture>\n\t<source srcset="$1">\n\t<img src="$2" alt="$0">\n</picture>' },
        
        // Listas
        { tag: 'ul', description: 'Lista não ordenada', snippet: '<ul>\n\t<li>$0</li>\n</ul>' },
        { tag: 'ol', description: 'Lista ordenada', snippet: '<ol>\n\t<li>$0</li>\n</ol>' },
        { tag: 'li', description: 'Item de lista', snippet: '<li>$0</li>' },
        { tag: 'dl', description: 'Lista de definição', snippet: '<dl>\n\t<dt>$1</dt>\n\t<dd>$0</dd>\n</dl>' },
        { tag: 'dt', description: 'Termo de definição', snippet: '<dt>$0</dt>' },
        { tag: 'dd', description: 'Descrição de definição', snippet: '<dd>$0</dd>' },
        
        // Tabelas
        { tag: 'table', description: 'Tabela', snippet: '<table>\n\t<thead>\n\t\t<tr>\n\t\t\t<th>$1</th>\n\t\t</tr>\n\t</thead>\n\t<tbody>\n\t\t<tr>\n\t\t\t<td>$0</td>\n\t\t</tr>\n\t</tbody>\n</table>' },
        { tag: 'thead', description: 'Cabeçalho da tabela', snippet: '<thead>\n\t$0\n</thead>' },
        { tag: 'tbody', description: 'Corpo da tabela', snippet: '<tbody>\n\t$0\n</tbody>' },
        { tag: 'tfoot', description: 'Rodapé da tabela', snippet: '<tfoot>\n\t$0\n</tfoot>' },
        { tag: 'tr', description: 'Linha da tabela', snippet: '<tr>\n\t$0\n</tr>' },
        { tag: 'th', description: 'Célula de cabeçalho', snippet: '<th>$0</th>' },
        { tag: 'td', description: 'Célula de dados', snippet: '<td>$0</td>' },
        
        // Formulários
        { tag: 'form', description: 'Formulário', snippet: '<form action="$1" method="$2">\n\t$0\n</form>' },
        { tag: 'input', description: 'Campo de entrada', snippet: '<input type="$1" name="$2">' },
        { tag: 'input:text', description: 'Input de texto', snippet: '<input type="text" name="$1" placeholder="$0">' },
        { tag: 'input:email', description: 'Input de email', snippet: '<input type="email" name="$1" placeholder="$0">' },
        { tag: 'input:password', description: 'Input de senha', snippet: '<input type="password" name="$1" placeholder="$0">' },
        { tag: 'input:number', description: 'Input numérico', snippet: '<input type="number" name="$1">' },
        { tag: 'input:checkbox', description: 'Checkbox', snippet: '<input type="checkbox" name="$1" id="$2">' },
        { tag: 'input:radio', description: 'Radio button', snippet: '<input type="radio" name="$1" id="$2">' },
        { tag: 'input:file', description: 'Upload de arquivo', snippet: '<input type="file" name="$1">' },
        { tag: 'input:submit', description: 'Botão enviar', snippet: '<input type="submit" value="$0">' },
        { tag: 'textarea', description: 'Área de texto', snippet: '<textarea name="$1" rows="$2" cols="$3">$0</textarea>' },
        { tag: 'select', description: 'Lista suspensa', snippet: '<select name="$1">\n\t<option value="$2">$0</option>\n</select>' },
        { tag: 'option', description: 'Opção de select', snippet: '<option value="$1">$0</option>' },
        { tag: 'label', description: 'Rótulo de campo', snippet: '<label for="$1">$0</label>' },
        { tag: 'button', description: 'Botão', snippet: '<button type="$1">$0</button>' },
        { tag: 'fieldset', description: 'Grupo de campos', snippet: '<fieldset>\n\t<legend>$1</legend>\n\t$0\n</fieldset>' },
        { tag: 'legend', description: 'Título do fieldset', snippet: '<legend>$0</legend>' },
        
        // Meta
        { tag: 'meta', description: 'Metadados', snippet: '<meta name="$1" content="$0">' },
        { tag: 'meta:viewport', description: 'Viewport responsivo', snippet: '<meta name="viewport" content="width=device-width, initial-scale=1.0">' },
        { tag: 'meta:charset', description: 'Charset UTF-8', snippet: '<meta charset="UTF-8">' },
        { tag: 'link', description: 'Link externo', snippet: '<link rel="$1" href="$0">' },
        { tag: 'link:css', description: 'Link para CSS', snippet: '<link rel="stylesheet" href="$0">' },
        { tag: 'script', description: 'Script JavaScript', snippet: '<script src="$0"></script>' },
        { tag: 'script:inline', description: 'Script inline', snippet: '<script>\n\t$0\n</script>' },
        { tag: 'style', description: 'Estilos inline', snippet: '<style>\n\t$0\n</style>' },
        { tag: 'title', description: 'Título da página', snippet: '<title>$0</title>' },
        
        // HTML5 Semântico
        { tag: 'figure', description: 'Figura com legenda', snippet: '<figure>\n\t<img src="$1" alt="$2">\n\t<figcaption>$0</figcaption>\n</figure>' },
        { tag: 'figcaption', description: 'Legenda da figura', snippet: '<figcaption>$0</figcaption>' },
        { tag: 'details', description: 'Detalhes expansíveis', snippet: '<details>\n\t<summary>$1</summary>\n\t$0\n</details>' },
        { tag: 'summary', description: 'Resumo de details', snippet: '<summary>$0</summary>' },
        { tag: 'time', description: 'Data/hora', snippet: '<time datetime="$1">$0</time>' },
        { tag: 'progress', description: 'Barra de progresso', snippet: '<progress value="$1" max="$2">$0</progress>' },
        { tag: 'meter', description: 'Medidor', snippet: '<meter value="$1" min="$2" max="$3">$0</meter>' },
        { tag: 'canvas', description: 'Área de desenho', snippet: '<canvas id="$1" width="$2" height="$3"></canvas>' },
        
        // Snippets compostos
        { tag: '!', description: 'Estrutura HTML5', snippet: '<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n\t<meta charset="UTF-8">\n\t<meta name="viewport" content="width=device-width, initial-scale=1.0">\n\t<title>$1</title>\n</head>\n<body>\n\t$0\n</body>\n</html>' },
        { tag: 'lorem', description: 'Texto lorem ipsum', snippet: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' }
    ],
    
    css: [
        // Layout
        { property: 'display', description: 'Tipo de exibição', values: ['flex', 'grid', 'block', 'inline', 'inline-block', 'none', 'inline-flex', 'inline-grid'] },
        { property: 'position', description: 'Tipo de posicionamento', values: ['relative', 'absolute', 'fixed', 'sticky', 'static'] },
        { property: 'top', description: 'Posição do topo', values: ['0', '50%', 'auto'] },
        { property: 'right', description: 'Posição da direita', values: ['0', '50%', 'auto'] },
        { property: 'bottom', description: 'Posição inferior', values: ['0', '50%', 'auto'] },
        { property: 'left', description: 'Posição da esquerda', values: ['0', '50%', 'auto'] },
        { property: 'z-index', description: 'Ordem de empilhamento', values: ['1', '10', '100', '999', '-1'] },
        { property: 'float', description: 'Flutuação', values: ['left', 'right', 'none'] },
        { property: 'clear', description: 'Limpar flutuação', values: ['left', 'right', 'both', 'none'] },
        { property: 'overflow', description: 'Comportamento de overflow', values: ['hidden', 'scroll', 'auto', 'visible'] },
        { property: 'overflow-x', description: 'Overflow horizontal', values: ['hidden', 'scroll', 'auto', 'visible'] },
        { property: 'overflow-y', description: 'Overflow vertical', values: ['hidden', 'scroll', 'auto', 'visible'] },
        { property: 'visibility', description: 'Visibilidade', values: ['visible', 'hidden', 'collapse'] },
        
        // Flexbox
        { property: 'flex', description: 'Propriedade flex abreviada', values: ['1', '0 0 auto', '1 1 auto'] },
        { property: 'flex-direction', description: 'Direção do flex', values: ['row', 'column', 'row-reverse', 'column-reverse'] },
        { property: 'flex-wrap', description: 'Quebra de linha flex', values: ['wrap', 'nowrap', 'wrap-reverse'] },
        { property: 'flex-flow', description: 'Direction + wrap', values: ['row wrap', 'column nowrap'] },
        { property: 'justify-content', description: 'Alinhamento horizontal', values: ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly'] },
        { property: 'align-items', description: 'Alinhamento vertical', values: ['flex-start', 'flex-end', 'center', 'stretch', 'baseline'] },
        { property: 'align-content', description: 'Alinhamento multi-linha', values: ['flex-start', 'flex-end', 'center', 'stretch', 'space-between', 'space-around'] },
        { property: 'align-self', description: 'Auto-alinhamento', values: ['auto', 'flex-start', 'flex-end', 'center', 'stretch'] },
        { property: 'flex-grow', description: 'Fator de crescimento', values: ['0', '1', '2'] },
        { property: 'flex-shrink', description: 'Fator de encolhimento', values: ['0', '1'] },
        { property: 'flex-basis', description: 'Tamanho base', values: ['auto', '0', '100%', '200px'] },
        { property: 'gap', description: 'Espaçamento entre itens', values: ['0.5rem', '1rem', '2rem', '10px', '20px'] },
        { property: 'row-gap', description: 'Espaço entre linhas', values: ['0.5rem', '1rem', '2rem'] },
        { property: 'column-gap', description: 'Espaço entre colunas', values: ['0.5rem', '1rem', '2rem'] },
        
        // Grid
        { property: 'grid', description: 'Propriedade grid abreviada', values: [] },
        { property: 'grid-template-columns', description: 'Colunas do grid', values: ['1fr', 'repeat(3, 1fr)', 'repeat(auto-fit, minmax(250px, 1fr))', '200px 1fr 200px'] },
        { property: 'grid-template-rows', description: 'Linhas do grid', values: ['auto', '1fr', 'repeat(3, 1fr)', 'auto 1fr auto'] },
        { property: 'grid-template-areas', description: 'Áreas nomeadas', values: [] },
        { property: 'grid-column', description: 'Posição em colunas', values: ['1 / 2', '1 / -1', 'span 2'] },
        { property: 'grid-row', description: 'Posição em linhas', values: ['1 / 2', '1 / -1', 'span 2'] },
        { property: 'grid-area', description: 'Área do grid', values: [] },
        { property: 'place-items', description: 'Alinhamento de itens', values: ['center', 'start', 'end', 'stretch'] },
        { property: 'place-content', description: 'Alinhamento de conteúdo', values: ['center', 'start', 'end', 'space-between'] },
        
        // Box Model
        { property: 'width', description: 'Largura', values: ['100%', '50%', 'auto', '100px', '100vw', 'fit-content', 'max-content', 'min-content'] },
        { property: 'height', description: 'Altura', values: ['100%', '50%', 'auto', '100px', '100vh', 'fit-content'] },
        { property: 'min-width', description: 'Largura mínima', values: ['0', '100px', '100%'] },
        { property: 'max-width', description: 'Largura máxima', values: ['100%', '1200px', '800px', 'none'] },
        { property: 'min-height', description: 'Altura mínima', values: ['0', '100px', '100vh'] },
        { property: 'max-height', description: 'Altura máxima', values: ['100%', '100vh', 'none'] },
        { property: 'margin', description: 'Margem externa', values: ['0', 'auto', '1rem', '0 auto', '1rem 2rem', '1rem 2rem 1rem 2rem'] },
        { property: 'margin-top', description: 'Margem superior', values: ['0', 'auto', '1rem'] },
        { property: 'margin-right', description: 'Margem direita', values: ['0', 'auto', '1rem'] },
        { property: 'margin-bottom', description: 'Margem inferior', values: ['0', 'auto', '1rem'] },
        { property: 'margin-left', description: 'Margem esquerda', values: ['0', 'auto', '1rem'] },
        { property: 'padding', description: 'Preenchimento interno', values: ['0', '1rem', '1rem 2rem', '1rem 2rem 1rem 2rem'] },
        { property: 'padding-top', description: 'Preenchimento superior', values: ['0', '1rem'] },
        { property: 'padding-right', description: 'Preenchimento direito', values: ['0', '1rem'] },
        { property: 'padding-bottom', description: 'Preenchimento inferior', values: ['0', '1rem'] },
        { property: 'padding-left', description: 'Preenchimento esquerdo', values: ['0', '1rem'] },
        { property: 'box-sizing', description: 'Modelo de caixa', values: ['border-box', 'content-box'] },
        
        // Cores e Fundo
        { property: 'color', description: 'Cor do texto', values: ['#333', '#fff', 'white', 'black', 'inherit', 'currentColor'] },
        { property: 'background', description: 'Fundo (abreviado)', values: ['#fff', 'transparent', 'linear-gradient(135deg, #667eea, #764ba2)', 'url()'] },
        { property: 'background-color', description: 'Cor de fundo', values: ['#fff', '#f5f5f5', 'transparent', 'rgba(0,0,0,0.5)'] },
        { property: 'background-image', description: 'Imagem de fundo', values: ['url()', 'linear-gradient()', 'radial-gradient()', 'none'] },
        { property: 'background-size', description: 'Tamanho do fundo', values: ['cover', 'contain', 'auto', '100% 100%'] },
        { property: 'background-position', description: 'Posição do fundo', values: ['center', 'top', 'bottom', 'left', 'right', '50% 50%'] },
        { property: 'background-repeat', description: 'Repetição do fundo', values: ['no-repeat', 'repeat', 'repeat-x', 'repeat-y'] },
        { property: 'background-attachment', description: 'Fixação do fundo', values: ['scroll', 'fixed', 'local'] },
        { property: 'opacity', description: 'Opacidade', values: ['1', '0.9', '0.8', '0.5', '0'] },
        
        // Bordas
        { property: 'border', description: 'Borda (abreviado)', values: ['1px solid #ccc', '2px solid #333', 'none', '1px dashed #999'] },
        { property: 'border-width', description: 'Largura da borda', values: ['1px', '2px', '3px'] },
        { property: 'border-style', description: 'Estilo da borda', values: ['solid', 'dashed', 'dotted', 'double', 'none'] },
        { property: 'border-color', description: 'Cor da borda', values: ['#ccc', '#333', 'transparent'] },
        { property: 'border-radius', description: 'Arredondamento', values: ['4px', '8px', '16px', '50%', '9999px'] },
        { property: 'border-top', description: 'Borda superior', values: ['1px solid #ccc', 'none'] },
        { property: 'border-right', description: 'Borda direita', values: ['1px solid #ccc', 'none'] },
        { property: 'border-bottom', description: 'Borda inferior', values: ['1px solid #ccc', 'none'] },
        { property: 'border-left', description: 'Borda esquerda', values: ['1px solid #ccc', 'none'] },
        { property: 'outline', description: 'Contorno', values: ['none', '2px solid #667eea', '1px dashed #333'] },
        { property: 'outline-offset', description: 'Deslocamento do contorno', values: ['0', '2px', '4px'] },
        
        // Sombras
        { property: 'box-shadow', description: 'Sombra da caixa', values: ['0 2px 10px rgba(0,0,0,0.1)', '0 4px 20px rgba(0,0,0,0.15)', '0 10px 30px rgba(0,0,0,0.2)', 'none', 'inset 0 2px 5px rgba(0,0,0,0.1)'] },
        { property: 'text-shadow', description: 'Sombra do texto', values: ['1px 1px 2px rgba(0,0,0,0.3)', '2px 2px 4px rgba(0,0,0,0.2)', 'none'] },
        
        // Tipografia
        { property: 'font-family', description: 'Família da fonte', values: ["'Inter', sans-serif", "'Arial', sans-serif", "'Georgia', serif", "'Fira Code', monospace", 'inherit'] },
        { property: 'font-size', description: 'Tamanho da fonte', values: ['1rem', '1.2rem', '1.5rem', '2rem', '14px', '16px', '18px', '24px'] },
        { property: 'font-weight', description: 'Peso da fonte', values: ['normal', 'bold', '300', '400', '500', '600', '700', '800'] },
        { property: 'font-style', description: 'Estilo da fonte', values: ['normal', 'italic', 'oblique'] },
        { property: 'line-height', description: 'Altura da linha', values: ['1', '1.5', '1.6', '2', 'normal'] },
        { property: 'letter-spacing', description: 'Espaçamento entre letras', values: ['normal', '0.5px', '1px', '2px', '-0.5px'] },
        { property: 'word-spacing', description: 'Espaçamento entre palavras', values: ['normal', '2px', '5px'] },
        { property: 'text-align', description: 'Alinhamento do texto', values: ['left', 'center', 'right', 'justify'] },
        { property: 'text-decoration', description: 'Decoração do texto', values: ['none', 'underline', 'line-through', 'overline'] },
        { property: 'text-transform', description: 'Transformação do texto', values: ['none', 'uppercase', 'lowercase', 'capitalize'] },
        { property: 'text-indent', description: 'Indentação do texto', values: ['0', '1rem', '2rem'] },
        { property: 'white-space', description: 'Espaços em branco', values: ['normal', 'nowrap', 'pre', 'pre-wrap', 'pre-line'] },
        { property: 'word-break', description: 'Quebra de palavras', values: ['normal', 'break-all', 'keep-all', 'break-word'] },
        { property: 'text-overflow', description: 'Overflow de texto', values: ['clip', 'ellipsis'] },
        { property: 'vertical-align', description: 'Alinhamento vertical', values: ['baseline', 'top', 'middle', 'bottom', 'text-top', 'text-bottom'] },
        
        // Transformações
        { property: 'transform', description: 'Transformações 2D/3D', values: ['translateX(10px)', 'translateY(10px)', 'translate(-50%, -50%)', 'scale(1.1)', 'rotate(45deg)', 'skew(10deg)', 'none'] },
        { property: 'transform-origin', description: 'Origem da transformação', values: ['center', 'top left', 'top right', 'bottom left', 'bottom right', '50% 50%'] },
        { property: 'transform-style', description: 'Estilo 3D', values: ['flat', 'preserve-3d'] },
        { property: 'perspective', description: 'Perspectiva 3D', values: ['none', '500px', '1000px', '1500px'] },
        { property: 'backface-visibility', description: 'Visibilidade da face traseira', values: ['visible', 'hidden'] },
        
        // Transições e Animações
        { property: 'transition', description: 'Transição (abreviado)', values: ['all 0.3s ease', 'all 0.3s', 'transform 0.3s ease', 'opacity 0.3s ease', 'none'] },
        { property: 'transition-property', description: 'Propriedade da transição', values: ['all', 'transform', 'opacity', 'background-color', 'color', 'none'] },
        { property: 'transition-duration', description: 'Duração da transição', values: ['0.3s', '0.5s', '1s', '200ms'] },
        { property: 'transition-timing-function', description: 'Curva de tempo', values: ['ease', 'ease-in', 'ease-out', 'ease-in-out', 'linear', 'cubic-bezier(0.4, 0, 0.2, 1)'] },
        { property: 'transition-delay', description: 'Atraso da transição', values: ['0s', '0.1s', '0.2s', '0.5s'] },
        { property: 'animation', description: 'Animação (abreviado)', values: ['spin 1s linear infinite', 'fade 0.5s ease forwards', 'bounce 1s ease infinite'] },
        { property: 'animation-name', description: 'Nome da animação', values: [] },
        { property: 'animation-duration', description: 'Duração da animação', values: ['0.5s', '1s', '2s'] },
        { property: 'animation-timing-function', description: 'Curva de tempo', values: ['ease', 'ease-in', 'ease-out', 'ease-in-out', 'linear'] },
        { property: 'animation-delay', description: 'Atraso da animação', values: ['0s', '0.2s', '0.5s', '1s'] },
        { property: 'animation-iteration-count', description: 'Número de iterações', values: ['1', '2', '3', 'infinite'] },
        { property: 'animation-direction', description: 'Direção da animação', values: ['normal', 'reverse', 'alternate', 'alternate-reverse'] },
        { property: 'animation-fill-mode', description: 'Modo de preenchimento', values: ['none', 'forwards', 'backwards', 'both'] },
        { property: 'animation-play-state', description: 'Estado da animação', values: ['running', 'paused'] },
        
        // Cursor e Interação
        { property: 'cursor', description: 'Cursor do mouse', values: ['pointer', 'default', 'grab', 'grabbing', 'not-allowed', 'wait', 'text', 'move', 'crosshair'] },
        { property: 'pointer-events', description: 'Eventos de ponteiro', values: ['auto', 'none'] },
        { property: 'user-select', description: 'Seleção de texto', values: ['auto', 'none', 'text', 'all'] },
        { property: 'resize', description: 'Redimensionamento', values: ['none', 'both', 'horizontal', 'vertical'] },
        
        // Filtros
        { property: 'filter', description: 'Filtros visuais', values: ['blur(5px)', 'brightness(1.2)', 'contrast(1.5)', 'grayscale(100%)', 'saturate(2)', 'sepia(100%)', 'none'] },
        { property: 'backdrop-filter', description: 'Filtro de fundo', values: ['blur(10px)', 'blur(20px)', 'none'] },
        { property: 'mix-blend-mode', description: 'Modo de mesclagem', values: ['normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten'] },
        
        // Object
        { property: 'object-fit', description: 'Ajuste de objeto', values: ['cover', 'contain', 'fill', 'none', 'scale-down'] },
        { property: 'object-position', description: 'Posição do objeto', values: ['center', 'top', 'bottom', 'left', 'right', '50% 50%'] },
        
        // Clip
        { property: 'clip-path', description: 'Máscara de recorte', values: ['circle(50%)', 'inset(0)', 'polygon(50% 0%, 100% 100%, 0% 100%)', 'none'] },
        
        // Scroll
        { property: 'scroll-behavior', description: 'Comportamento de rolagem', values: ['auto', 'smooth'] },
        { property: 'scroll-snap-type', description: 'Tipo de snap', values: ['none', 'x mandatory', 'y mandatory', 'both mandatory'] },
        { property: 'overscroll-behavior', description: 'Comportamento de overscroll', values: ['auto', 'contain', 'none'] },
        
        // Aspect Ratio
        { property: 'aspect-ratio', description: 'Proporção', values: ['16/9', '4/3', '1/1', '3/2', 'auto'] },
        
        // Container Queries (moderno)
        { property: 'container-type', description: 'Tipo de container', values: ['inline-size', 'size', 'normal'] },
        { property: 'container-name', description: 'Nome do container', values: [] }
    ]
};

class Autocomplete {
    constructor(textarea, type = 'html') {
        this.textarea = textarea;
        this.type = type;
        this.popup = null;
        this.selectedIndex = 0;
        this.suggestions = [];
        this.isVisible = false;
        
        this.init();
    }
    
    init() {
        // Criar popup de sugestões
        this.createPopup();
        
        // Eventos
        this.textarea.addEventListener('input', (e) => this.handleInput(e));
        this.textarea.addEventListener('keydown', (e) => this.handleKeydown(e));
        this.textarea.addEventListener('blur', () => setTimeout(() => this.hide(), 150));
        this.textarea.addEventListener('click', () => this.hide());
    }
    
    createPopup() {
        this.popup = document.createElement('div');
        this.popup.className = 'autocomplete-popup';
        this.popup.style.cssText = `
            position: absolute;
            background: var(--bg-primary, #fff);
            border: 1px solid var(--border-color, #e0e0e0);
            border-radius: 8px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
            max-height: 300px;
            overflow-y: auto;
            z-index: 10000;
            display: none;
            min-width: 280px;
            max-width: 400px;
        `;
        document.body.appendChild(this.popup);
    }
    
    handleInput(e) {
        const cursorPos = this.textarea.selectionStart;
        const text = this.textarea.value;
        const beforeCursor = text.substring(0, cursorPos);
        
        // Detectar contexto
        let query = '';
        let contextType = this.type;
        
        if (this.type === 'html') {
            // Procurar por < seguido de texto
            const tagMatch = beforeCursor.match(/<([a-z0-9:!]*)$/i);
            if (tagMatch) {
                query = tagMatch[1];
                contextType = 'htmlTag';
            }
        } else if (this.type === 'css') {
            // Procurar por propriedade CSS
            const propMatch = beforeCursor.match(/(?:^|[{;}\n])\s*([a-z-]*)$/i);
            if (propMatch) {
                query = propMatch[1];
                contextType = 'cssProperty';
            }
            
            // Procurar por valor CSS após :
            const valueMatch = beforeCursor.match(/:\s*([a-z0-9#()-]*)$/i);
            if (valueMatch) {
                query = valueMatch[1];
                contextType = 'cssValue';
                
                // Encontrar a propriedade relacionada
                const propForValue = beforeCursor.match(/([a-z-]+)\s*:\s*[^;]*$/i);
                if (propForValue) {
                    this.currentProperty = propForValue[1];
                }
            }
        }
        
        if (query.length === 0 && contextType !== 'cssValue') {
            this.hide();
            return;
        }
        
        this.search(query, contextType);
    }
    
    search(query, contextType) {
        this.suggestions = [];
        
        if (contextType === 'htmlTag') {
            // Buscar tags HTML
            this.suggestions = autocompleteData.html
                .filter(item => item.tag.toLowerCase().startsWith(query.toLowerCase()))
                .slice(0, 10)
                .map(item => ({
                    label: item.tag,
                    description: item.description,
                    snippet: item.snippet,
                    type: 'tag',
                    icon: '🏷️'
                }));
        } else if (contextType === 'cssProperty') {
            // Buscar propriedades CSS
            this.suggestions = autocompleteData.css
                .filter(item => item.property.toLowerCase().startsWith(query.toLowerCase()))
                .slice(0, 10)
                .map(item => ({
                    label: item.property,
                    description: item.description,
                    snippet: item.property + ': ',
                    type: 'property',
                    icon: '🎨',
                    values: item.values
                }));
        } else if (contextType === 'cssValue') {
            // Buscar valores CSS para a propriedade atual
            const propData = autocompleteData.css.find(
                item => item.property.toLowerCase() === this.currentProperty?.toLowerCase()
            );
            
            if (propData && propData.values) {
                this.suggestions = propData.values
                    .filter(val => val.toLowerCase().startsWith(query.toLowerCase()))
                    .slice(0, 10)
                    .map(val => ({
                        label: val,
                        description: `Valor para ${this.currentProperty}`,
                        snippet: val,
                        type: 'value',
                        icon: '✨'
                    }));
            }
        }
        
        if (this.suggestions.length > 0) {
            this.show();
        } else {
            this.hide();
        }
    }
    
    show() {
        this.selectedIndex = 0;
        this.renderSuggestions();
        this.positionPopup();
        this.popup.style.display = 'block';
        this.isVisible = true;
    }
    
    hide() {
        this.popup.style.display = 'none';
        this.isVisible = false;
    }
    
    renderSuggestions() {
        this.popup.innerHTML = this.suggestions.map((item, index) => `
            <div class="autocomplete-item ${index === this.selectedIndex ? 'selected' : ''}" 
                 data-index="${index}"
                 style="
                    padding: 10px 14px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    border-bottom: 1px solid var(--border-color, #eee);
                    transition: background 0.15s;
                    ${index === this.selectedIndex ? 'background: var(--primary, #667eea); color: white;' : ''}
                 "
                 onmouseover="this.style.background='var(--primary, #667eea)';this.style.color='white';"
                 onmouseout="this.style.background='${index === this.selectedIndex ? 'var(--primary, #667eea)' : ''}';this.style.color='${index === this.selectedIndex ? 'white' : ''}';"
                 onclick="this.autocompleteInstance?.select(${index})">
                <span style="font-size: 1.1em;">${item.icon}</span>
                <div style="flex: 1; overflow: hidden;">
                    <div style="font-weight: 600; font-family: 'Fira Code', monospace; font-size: 0.95em;">
                        ${this.highlightMatch(item.label)}
                    </div>
                    <div style="font-size: 0.8em; opacity: 0.7; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                        ${item.description}
                    </div>
                </div>
                <span style="font-size: 0.75em; opacity: 0.5; text-transform: uppercase;">
                    ${item.type}
                </span>
            </div>
        `).join('');
        
        // Adicionar event listeners aos itens
        this.popup.querySelectorAll('.autocomplete-item').forEach((el, index) => {
            el.addEventListener('click', () => this.select(index));
        });
    }
    
    highlightMatch(text) {
        return text; // Simplificado - poderia destacar a parte que faz match
    }
    
    positionPopup() {
        const rect = this.textarea.getBoundingClientRect();
        const cursorPos = this.getCursorCoordinates();
        
        let left = rect.left + cursorPos.left;
        let top = rect.top + cursorPos.top + 20;
        
        // Ajustar se sair da tela
        const popupRect = this.popup.getBoundingClientRect();
        if (left + 300 > window.innerWidth) {
            left = window.innerWidth - 320;
        }
        if (top + 300 > window.innerHeight) {
            top = rect.top + cursorPos.top - 310;
        }
        
        this.popup.style.left = left + 'px';
        this.popup.style.top = top + window.scrollY + 'px';
    }
    
    getCursorCoordinates() {
        // Criar elemento temporário para medir posição do cursor
        const mirror = document.createElement('div');
        const style = getComputedStyle(this.textarea);
        
        mirror.style.cssText = `
            position: absolute;
            top: -9999px;
            left: -9999px;
            width: ${this.textarea.offsetWidth}px;
            height: auto;
            font-family: ${style.fontFamily};
            font-size: ${style.fontSize};
            line-height: ${style.lineHeight};
            padding: ${style.padding};
            white-space: pre-wrap;
            word-wrap: break-word;
        `;
        
        const textBeforeCursor = this.textarea.value.substring(0, this.textarea.selectionStart);
        mirror.textContent = textBeforeCursor;
        
        const marker = document.createElement('span');
        marker.textContent = '|';
        mirror.appendChild(marker);
        
        document.body.appendChild(mirror);
        
        const markerRect = marker.getBoundingClientRect();
        const mirrorRect = mirror.getBoundingClientRect();
        
        const coordinates = {
            left: markerRect.left - mirrorRect.left,
            top: markerRect.top - mirrorRect.top - this.textarea.scrollTop
        };
        
        document.body.removeChild(mirror);
        
        return coordinates;
    }
    
    handleKeydown(e) {
        if (!this.isVisible) return;
        
        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                this.selectedIndex = Math.min(this.selectedIndex + 1, this.suggestions.length - 1);
                this.renderSuggestions();
                this.scrollToSelected();
                break;
                
            case 'ArrowUp':
                e.preventDefault();
                this.selectedIndex = Math.max(this.selectedIndex - 1, 0);
                this.renderSuggestions();
                this.scrollToSelected();
                break;
                
            case 'Enter':
            case 'Tab':
                if (this.suggestions.length > 0) {
                    e.preventDefault();
                    this.select(this.selectedIndex);
                }
                break;
                
            case 'Escape':
                this.hide();
                break;
        }
    }
    
    scrollToSelected() {
        const selectedEl = this.popup.querySelector('.autocomplete-item.selected');
        if (selectedEl) {
            selectedEl.scrollIntoView({ block: 'nearest' });
        }
    }
    
    select(index) {
        const item = this.suggestions[index];
        if (!item) return;
        
        const cursorPos = this.textarea.selectionStart;
        const text = this.textarea.value;
        const beforeCursor = text.substring(0, cursorPos);
        const afterCursor = text.substring(cursorPos);
        
        let insertText = item.snippet;
        let newCursorPos = cursorPos;
        
        // Encontrar onde começou a digitação
        let startPos = cursorPos;
        
        if (this.type === 'html') {
            // Encontrar o < inicial da tag
            const tagStart = beforeCursor.lastIndexOf('<');
            if (tagStart !== -1) {
                startPos = tagStart;
            }
        } else if (this.type === 'css') {
            if (item.type === 'property') {
                // Encontrar início da propriedade
                const match = beforeCursor.match(/([a-z-]*)$/i);
                if (match) {
                    startPos = cursorPos - match[1].length;
                }
            } else if (item.type === 'value') {
                // Encontrar início do valor (após :)
                const match = beforeCursor.match(/:\s*([a-z0-9#()-]*)$/i);
                if (match) {
                    startPos = cursorPos - match[1].length;
                }
            }
        }
        
        // Processar snippet ($0 marca posição do cursor)
        const cursorMarker = insertText.indexOf('$0');
        if (cursorMarker !== -1) {
            insertText = insertText.replace('$0', '');
            newCursorPos = startPos + cursorMarker;
        } else {
            newCursorPos = startPos + insertText.length;
        }
        
        // Remover outros marcadores de posição ($1, $2, etc)
        insertText = insertText.replace(/\$\d/g, '');
        
        // Inserir texto
        this.textarea.value = text.substring(0, startPos) + insertText + afterCursor;
        this.textarea.selectionStart = this.textarea.selectionEnd = newCursorPos;
        
        // Disparar evento de input para atualizar preview
        this.textarea.dispatchEvent(new Event('input', { bubbles: true }));
        
        this.hide();
        this.textarea.focus();
    }
}

// Inicializar autocomplete nos editores
function initializeAutocomplete() {
    // Editor principal - HTML
    const htmlEditor = document.getElementById('htmlEditor');
    if (htmlEditor && !htmlEditor._autocomplete) {
        htmlEditor._autocomplete = new Autocomplete(htmlEditor, 'html');
    }
    
    // Editor principal - CSS
    const cssEditor = document.getElementById('cssEditor');
    if (cssEditor && !cssEditor._autocomplete) {
        cssEditor._autocomplete = new Autocomplete(cssEditor, 'css');
    }
    
    // Editor de desafios - HTML
    const challengeHtml = document.getElementById('challengeHtml');
    if (challengeHtml && !challengeHtml._autocomplete) {
        challengeHtml._autocomplete = new Autocomplete(challengeHtml, 'html');
    }
    
    // Editor de desafios - CSS
    const challengeCss = document.getElementById('challengeCss');
    if (challengeCss && !challengeCss._autocomplete) {
        challengeCss._autocomplete = new Autocomplete(challengeCss, 'css');
    }
}
