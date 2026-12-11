/** vitrine.html — busca + filtros por categoria e prioridade. */
const search = document.getElementById('vitSearch');
const status = document.getElementById('vitStatus');
const empty = document.getElementById('vitEmpty');
const cards = [...document.querySelectorAll('.vit-card')];
const sections = [...document.querySelectorAll('.vit-section')];
const state = { cat: 'all', tier: 'all' };

function apply() {
  const term = search.value.trim().toLowerCase();
  let visible = 0;

  cards.forEach((card) => {
    const show =
      (state.cat === 'all' || card.dataset.cat === state.cat) &&
      (state.tier === 'all' || card.dataset.tier === state.tier) &&
      card.textContent.toLowerCase().includes(term);
    card.hidden = !show;
    if (show) visible++;
  });

  sections.forEach((section) => {
    section.hidden = !section.querySelector('.vit-card:not([hidden])');
  });

  status.textContent = `Mostrando ${visible} de ${cards.length} sites.`;
  empty.hidden = visible > 0;
}

function bindGroup(selector, key) {
  const buttons = document.querySelectorAll(selector);
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      state[key] = btn.dataset[key];
      apply();
    });
  });
}

if (search && status && empty) {
  search.addEventListener('input', apply);
  bindGroup('.vit-toolbar .glossary-filter', 'cat');
  bindGroup('.vit-tier-filter', 'tier');
}
