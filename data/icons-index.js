import { tiendaIcons } from './styles/cute/tienda.js';
import { inventarioIcons } from './styles/cute/inventario.js';
import { documentosIcons } from './styles/cute/documentos.js';
import { dispositivosIcons } from './styles/cute/dispositivos.js';
import { accionesIcons } from './styles/cute/acciones.js';
import { redesIcons } from './styles/cute/redes.js'; // <-- 1. Importar

export const STYLE_LABELS = {
  all: 'Todos los estilos',
  cute: 'Cute',
};

export const CATEGORY_LABELS = {
  all: 'Todas',
  tienda: 'Tienda',
  inventario: 'Inventario',
  documentos: 'Documentos',
  dispositivos: 'Dispositivos',
  acciones: 'Acciones y App',
  redes: 'Redes Sociales', // <-- 2. Etiqueta del filtro
};

export const ICONS = [
  ...tiendaIcons,
  ...inventarioIcons,
  ...documentosIcons,
  ...dispositivosIcons,
  ...accionesIcons,
  ...redesIcons, // <-- 3. Agregar al catálogo
];
