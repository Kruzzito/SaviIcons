import { wrapSvg, downloadTextFile } from './export.js';

export function renderStyleFilters(container, styles, activeStyle, onSelect) {
  container.innerHTML = '';
  Object.entries(styles).forEach(([key, label]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `style-chip${key === activeStyle ? ' active' : ''}`;
    btn.textContent = label;
    btn.addEventListener('click', () => onSelect(key));
    container.appendChild(btn);
  });
}

export function renderCategoryFilters(container, categories, activeCategory, onSelect) {
  container.innerHTML = '';
  Object.entries(categories).forEach(([key, label]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-chip${key === activeCategory ? ' active' : ''}`;
    btn.textContent = label;
    btn.addEventListener('click', () => onSelect(key));
    container.appendChild(btn);
  });
}

export function renderIconsGrid(container, emptyState, icons, styleLabels, onCardClick, onQuickDownload) {
  container.innerHTML = '';

  if (icons.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }
  emptyState.classList.add('hidden');

  const fragment = document.createDocumentFragment();
  icons.forEach((icon) => {
    const card = document.createElement('div');
    card.className = 'icon-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Ver icono ${icon.name}`);

    const styleLabel = styleLabels[icon.style] || icon.style || '';
    card.innerHTML = `
      ${styleLabel ? `<span class="icon-style-badge">${styleLabel}</span>` : ''}
      <button type="button" class="card-download-btn" title="Descargar ${icon.id}.svg" aria-label="Descargar ${icon.name}">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
      </button>
      <span class="icon-stage">${wrapSvg(icon, 64)}</span>
      <span class="icon-name">${icon.name}</span>
    `;

    card.addEventListener('click', () => onCardClick(icon));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onCardClick(icon);
      }
    });

    const dlBtn = card.querySelector('.card-download-btn');
    dlBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      downloadTextFile(`${icon.style}-${icon.id}.svg`, wrapSvg(icon, 64));
      if (onQuickDownload) onQuickDownload(icon);
    });

    fragment.appendChild(card);
  });

  container.appendChild(fragment);
}
