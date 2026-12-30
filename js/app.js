import { ICONS, STYLE_LABELS, CATEGORY_LABELS } from '../data/icons-index.js';
import { renderStyleFilters, renderCategoryFilters, renderIconsGrid } from './renderer.js';
import { wrapSvg, buildSpriteSvg, downloadTextFile, copyToClipboard } from './export.js';

const DEFAULT_CONFIG = {
  spriteDownload: {
    enabled: true,
    allowAllStylesSprite: true,
    styles: {
      cute: { enabled: true, label: 'Cute', filename: 'saviicons-cute-sprite.svg' },
    },
  },
};

const state = {
  activeStyle: 'all',
  activeCategory: 'all',
  query: '',
  selectedIcon: null,
  config: DEFAULT_CONFIG,
};

const els = {
  totalCountPill: document.getElementById('total-count-pill'),
  styleFilters: document.getElementById('style-filters'),
  filters: document.getElementById('category-filters'),
  grid: document.getElementById('icons-grid'),
  emptyState: document.getElementById('empty-state'),
  searchInput: document.getElementById('search-input'),
  sizeSlider: document.getElementById('size-slider'),
  sizeValue: document.getElementById('size-value'),
  btnReset: document.getElementById('btn-reset-filters'),
  btnSprite: document.getElementById('btn-download-sprite'),
  btnSpriteLabel: document.getElementById('btn-sprite-label'),
  modal: document.getElementById('icon-modal'),
  modalClose: document.getElementById('modal-close'),
  modalTitle: document.getElementById('modal-title'),
  modalStyle: document.getElementById('modal-style'),
  modalCategory: document.getElementById('modal-category'),
  modalPreview: document.getElementById('modal-preview'),
  modalTags: document.getElementById('modal-tags'),
  modalCode: document.getElementById('modal-code'),
  btnCopySvg: document.getElementById('btn-copy-svg'),
  btnCopyUse: document.getElementById('btn-copy-use'),
  btnDownloadSvg: document.getElementById('btn-download-svg'),
  toast: document.getElementById('toast'),
};

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.add('hidden'), 2200);
}

async function loadConfig() {
  try {
    const res = await fetch('./data/config.json', { cache: 'no-store' });
    if (res.ok) {
      state.config = await res.json();
    }
  } catch (err) {
    console.warn('No se pudo cargar data/config.json, usando valores por defecto.', err);
  }
}

function isSpriteDownloadAllowedFor(styleKey) {
  const cfg = state.config?.spriteDownload;
  if (!cfg || !cfg.enabled) return false;
  if (styleKey === 'all') return Boolean(cfg.allowAllStylesSprite);
  const styleCfg = cfg.styles?.[styleKey];
  return styleCfg ? Boolean(styleCfg.enabled) : false;
}

function getSpriteFilename(styleKey) {
  const cfg = state.config?.spriteDownload;
  if (styleKey === 'all') return 'saviicons-all-sprite.svg';
  return cfg?.styles?.[styleKey]?.filename || `saviicons-${styleKey}-sprite.svg`;
}

function updateSpriteButton() {
  const allowed = isSpriteDownloadAllowedFor(state.activeStyle);
  if (!allowed) {
    els.btnSprite.classList.add('hidden');
    return;
  }
  els.btnSprite.classList.remove('hidden');
  if (state.activeStyle === 'all') {
    els.btnSpriteLabel.textContent = 'Descargar Sprite (Todos)';
  } else {
    const label = state.config?.spriteDownload?.styles?.[state.activeStyle]?.label || STYLE_LABELS[state.activeStyle] || state.activeStyle;
    els.btnSpriteLabel.textContent = `Descargar Sprite (${label})`;
  }
}

function getFilteredIcons() {
  const q = state.query.trim().toLowerCase();
  return ICONS.filter((icon) => {
    const matchesStyle = state.activeStyle === 'all' || icon.style === state.activeStyle;
    if (!matchesStyle) return false;
    const matchesCat = state.activeCategory === 'all' || icon.category === state.activeCategory;
    if (!matchesCat) return false;
    if (!q) return true;
    return (
      icon.name.toLowerCase().includes(q) ||
      icon.id.toLowerCase().includes(q) ||
      (icon.style || '').toLowerCase().includes(q) ||
      (icon.tags || '').toLowerCase().includes(q)
    );
  });
}

function updateView() {
  const filtered = getFilteredIcons();
  els.totalCountPill.textContent = `${filtered.length} de ${ICONS.length} iconos`;

  renderStyleFilters(els.styleFilters, STYLE_LABELS, state.activeStyle, (styleKey) => {
    state.activeStyle = styleKey;
    updateView();
  });

  renderCategoryFilters(els.filters, CATEGORY_LABELS, state.activeCategory, (cat) => {
    state.activeCategory = cat;
    updateView();
  });

  renderIconsGrid(
    els.grid,
    els.emptyState,
    filtered,
    STYLE_LABELS,
    openModal,
    (icon) => showToast(`Descargando ${icon.style}-${icon.id}.svg`)
  );

  updateSpriteButton();
}

function openModal(icon) {
  state.selectedIcon = icon;
  els.modalTitle.textContent = icon.name;
  els.modalStyle.textContent = STYLE_LABELS[icon.style] || icon.style;
  els.modalCategory.textContent = CATEGORY_LABELS[icon.category] || icon.category;
  els.modalPreview.innerHTML = wrapSvg(icon, 128);
  els.modalCode.textContent = wrapSvg(icon, 64);

  const spriteAllowed = isSpriteDownloadAllowedFor(icon.style);
  els.btnCopyUse.classList.toggle('hidden', !spriteAllowed);

  els.modalTags.innerHTML = '';
  (icon.tags || '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
    .forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tag-badge';
      span.textContent = `#${tag}`;
      els.modalTags.appendChild(span);
    });

  els.modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  els.modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// Eventos
els.searchInput.addEventListener('input', (e) => {
  state.query = e.target.value;
  updateView();
});

els.sizeSlider.addEventListener('input', (e) => {
  const size = `${e.target.value}px`;
  els.sizeValue.textContent = size;
  els.grid.style.setProperty('--icon-size', size);
});

els.btnReset.addEventListener('click', () => {
  state.activeStyle = 'all';
  state.activeCategory = 'all';
  state.query = '';
  els.searchInput.value = '';
  updateView();
});

els.btnSprite.addEventListener('click', () => {
  if (!isSpriteDownloadAllowedFor(state.activeStyle)) return;
  const subset = state.activeStyle === 'all'
    ? ICONS
    : ICONS.filter((icon) => icon.style === state.activeStyle);
  const filename = getSpriteFilename(state.activeStyle);
  downloadTextFile(filename, buildSpriteSvg(subset));
  showToast(`Descargando ${filename}`);
});

els.modalClose.addEventListener('click', closeModal);
els.modal.addEventListener('click', (e) => {
  if (e.target === els.modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !els.modal.classList.contains('hidden')) closeModal();
});

els.btnCopySvg.addEventListener('click', async () => {
  if (!state.selectedIcon) return;
  await copyToClipboard(wrapSvg(state.selectedIcon, 64));
  showToast('Código SVG copiado');
});

els.btnCopyUse.addEventListener('click', async () => {
  if (!state.selectedIcon) return;
  const filename = getSpriteFilename(state.selectedIcon.style);
  const snippet = `<svg width="32" height="32"><use href="./${filename}#icon-${state.selectedIcon.style}-${state.selectedIcon.id}"></use></svg>`;
  await copyToClipboard(snippet);
  showToast('Snippet <use> copiado');
});

els.btnDownloadSvg.addEventListener('click', () => {
  if (!state.selectedIcon) return;
  downloadTextFile(`${state.selectedIcon.style}-${state.selectedIcon.id}.svg`, wrapSvg(state.selectedIcon, 64));
  showToast(`Descargando ${state.selectedIcon.style}-${state.selectedIcon.id}.svg`);
});

(async function init() {
  await loadConfig();
  updateView();
})();
