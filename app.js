/* ==========================================================================
   Домашняя Библиотека — П1–П11 (Полное ядро приложения v19)
   Совместимо с index.html, style.css и schema.sql (Supabase + LocalStorage)
   ========================================================================== */

const APP_VERSION = 'v19';
const STORAGE_KEY = 'home_library_state_v1';

const CABINETS = [
  { id: 'П1',  title: 'Шкаф П1 (крайний левый)',  shelves: 6, depth: 13.2, length: 74.5,  zone: 1, noChildren: true,  pocketOnly: true,  pipeShelf: null, note: 'Узкий шкаф (13.2 см) под покетбуки и мангу; детские книги сюда не ставятся' },
  { id: 'П2',  title: 'Шкаф П2',                  shelves: 9, depth: 27.0, length: 79.5,  zone: 2, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Зона классики и собраний сочинений (2 ряда по глубине)' },
  { id: 'П3',  title: 'Шкаф П3',                  shelves: 9, depth: 41.5, length: 79.5,  zone: 2, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Глубокий шкаф (3 ряда: передний, средний, задний)' },
  { id: 'П4',  title: 'Шкаф П4',                  shelves: 9, depth: 41.5, length: 79.5,  zone: 2, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Глубокий шкаф (3 ряда: передний, средний, задний)' },
  { id: 'П5',  title: 'Шкаф П5',                  shelves: 9, depth: 41.5, length: 96.0,  zone: 3, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Широкий глубокий шкаф (96 см, 3 ряда)' },
  { id: 'П6',  title: 'Шкаф П6',                  shelves: 9, depth: 27.0, length: 70.0,  zone: 3, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Средняя глубина (27 см, 2 ряда)' },
  { id: 'П7',  title: 'Шкаф П7',                  shelves: 3, depth: 27.0, length: 90.0,  zone: 3, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Низкий шкаф на 3 полки (27 × 90 см)' },
  { id: 'П8',  title: 'Шкаф П8',                  shelves: 9, depth: 27.0, length: 101.0, zone: 3, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Широкий шкаф (101 см, 2 ряда)' },
  { id: 'П9',  title: 'Шкаф П9',                  shelves: 9, depth: 41.0, length: 27.0,  zone: 4, noChildren: false, pocketOnly: false, pipeShelf: 9,    note: 'Узкая секция (27 см); на 9-й полке проходит труба' },
  { id: 'П10', title: 'Шкаф П10',                 shelves: 9, depth: 41.0, length: 80.0,  zone: 4, noChildren: false, pocketOnly: false, pipeShelf: 9,    note: 'Правая зона (41 × 80 см); на 9-й полке проходит труба' },
  { id: 'П11', title: 'Шкаф П11 (крайний правый)', shelves: 9, depth: 41.0, length: 80.0,  zone: 4, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Крайний правый шкаф (41 × 80 см, 3 ряда)' }
];

const DEFAULT_GENRES = [
  'Классика русская',
  'Классика зарубежная',
  'Собрания сочинений',
  'Поэзия',
  'Исторические',
  'Биографии',
  'Научпоп',
  'Психология',
  'Фантастика',
  'Фэнтези',
  'Детективы',
  'Современная проза',
  'Детские',
  'Манга',
  'Покетбуки'
];

const DEFAULT_PLACEMENT_PREFS = [
  '1. Не смешивать разные жанры в одном шкафу, если есть свободные полки в профильном шкафу.',
  '2. Собрания сочинений одного автора и тематические серии держать неразрывными блоками по порядку томов.',
  '3. Красивые переплёты ставить в передний ряд, потрёпанные — в задний ряд.',
  '4. Любимые книги семьи — на уровень глаз (полки 6–8), «хочу прочитать» — на нижние полки, детские — на верхние (не в П1).',
  '5. Узкий шкаф П1 (13.2 см) использовать только для покетбуков и манги без детских книг.'
].join('\n');

const SPINE_PALETTE = [
  '#3E2C22', // walnut
  '#594133', // roast
  '#8C583A', // cognac
  '#526653', // sage
  '#9B4E3C', // terracotta
  '#7D5E36', // antique brass
  '#4E463F', // deep taupe
  '#2F241D'  // espresso
];

let state = {
  books: [],
  collections: [],
  members: [
    { id: 'm_anastasia', name: 'Анастасия', avatar: 'А', role: 'admin', can_scan: true, can_edit: true, can_move: true, can_config: true, prioritize_eye_level: true }
  ],
  reviews: [],
  selectedCabinet: 'П1',
  activeMemberId: 'm_anastasia',
  scanPurpose: 'place',
  batchItems: [],
  lastLookupBook: null,
  lastPlacedBookId: null,
  settings: {
    ai_mode: true,
    gemini_api_key: '',
    storage_mode: 'local',
    sb_url: '',
    sb_key: '',
    two_rows_always: true,
    eye_level_min: 6,
    eye_level_max: 8,
    reserve_percent: 5,
    genre_order: [...DEFAULT_GENRES],
    placement_prefs: DEFAULT_PLACEMENT_PREFS
  }
};

window.__isSavingLayout = false;
let __reflowBusy = false;
let __aiBusy = false;
let barcodeStream = null;
let toastTimeout = null;

/* ==========================================================================
   1. УТИЛИТЫ И НОРМАЛИЗАЦИЯ ДАННЫХ
   ========================================================================== */

function showToast(msg, ms = 4000) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.style.display = 'block';
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    el.style.display = 'none';
  }, ms);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function uid(prefix = 'b') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function normalizeCabId(raw) {
  if (!raw) return null;
  const cleaned = String(raw).trim().toUpperCase().replace(/^P/, 'П');
  return CABINETS.some((c) => c.id === cleaned) ? cleaned : null;
}

function getCabinetById(id) {
  const norm = normalizeCabId(id);
  return CABINETS.find((c) => c.id === norm) || CABINETS[0];
}

function getActiveMember() {
  return state.members.find((m) => m.id === state.activeMemberId) || state.members[0];
}

function getReview(bookId, memberId = state.activeMemberId) {
  return state.reviews.find((r) => r.book_id === bookId && r.member_id === memberId) || {
    id: `rev_${bookId}_${memberId}`,
    book_id: bookId,
    member_id: memberId,
    status: 'unread',
    reaction: 'none',
    rating: 0
  };
}

function upsertReviewLocal(bookId, memberId, patch) {
  let rev = state.reviews.find((r) => r.book_id === bookId && r.member_id === memberId);
  if (!rev) {
    rev = {
      id: `rev_${bookId}_${memberId}`,
      book_id: bookId,
      member_id: memberId,
      status: 'unread',
      reaction: 'none',
      rating: 0
    };
    state.reviews.push(rev);
  }
  Object.assign(rev, patch, { updated_at: new Date().toISOString() });
  return rev;
}

function getSpineColor(book) {
  const key = `${book.genre || ''}_${book.author || ''}`;
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return SPINE_PALETTE[hash % SPINE_PALETTE.length];
}

/* ==========================================================================
   2. ФИЗИЧЕСКИЕ ПАРАМЕТРЫ ПОЛОК И КНИГ
   ========================================================================== */

function getShelfMaxHeight(cab, shelfNum) {
  if (shelfNum === 1) return 999; // Первая (верхняя) полка без ограничений по высоте
  return shelfNum % 2 === 0 ? 22.5 : 24.5;
}

function getShelfUsableLength(cab, shelfNum) {
  const reserveFactor = 1 - (Math.max(0, Math.min(30, Number(state.settings.reserve_percent) || 0)) / 100);
  const rawLen = cab.pipeShelf === shelfNum ? Math.max(12, cab.length - 15) : cab.length;
  return Number((rawLen * reserveFactor).toFixed(2));
}

function getRowNames(cab) {
  if (cab.depth >= 40) return ['front', 'middle', 'back'];
  if (cab.depth >= 26) return ['front', 'back'];
  return ['front'];
}

function getBookDims(b) {
  const h = Number(b.height_cm) > 0 ? Number(b.height_cm) : 21.0;
  const w = Number(b.width_cm || b.depth_cm) > 0 ? Number(b.width_cm || b.depth_cm) : 14.0;
  const t = Number(b.thickness_cm) > 0 ? Number(b.thickness_cm) : 2.5;
  return { h, w, t };
}

function isChildBook(b) {
  const g = (b.genre || '').toLowerCase();
  return g.includes('детск') || g.includes('сказк');
}

function isPocketOrManga(b) {
  const g = (b.genre || '').toLowerCase();
  const dims = getBookDims(b);
  return g.includes('манга') || g.includes('покет') || (dims.w <= 13.2 && dims.h <= 20.5);
}

function normalizeBookRecord(raw) {
  return {
    id: String(raw.id || uid('b')),
    title: String(raw.title || 'Без названия').trim(),
    author: String(raw.author || 'Автор не указан').trim(),
    genre: String(raw.genre || 'Современная проза').trim(),
    subgenre: String(raw.subgenre || '').trim(),
    annotation: String(raw.annotation || '').trim(),
    isbn: String(raw.isbn || '').trim(),
    year: String(raw.year || '').trim(),
    pages: Number(raw.pages) || 300,
    height_cm: Number(raw.height_cm) > 0 ? Number(raw.height_cm) : 21.0,
    width_cm: Number(raw.width_cm || raw.depth_cm) > 0 ? Number(raw.width_cm || raw.depth_cm) : 14.0,
    thickness_cm: Number(raw.thickness_cm) > 0 ? Number(raw.thickness_cm) : 2.5,
    binding: ['beautiful', 'normal', 'worn'].includes(raw.binding) ? raw.binding : 'normal',
    collection_id: raw.collection_id || null,
    series_name: String(raw.series_name || raw.series || '').trim(),
    series_type: raw.series_type === 'publisher' ? 'publisher' : 'author',
    volume_number: raw.volume_number != null && raw.volume_number !== '' ? Number(raw.volume_number) : null,
    cover_data: String(raw.cover_data || ''),
    cabinet_id: normalizeCabId(raw.cabinet_id),
    shelf_number: raw.shelf_number ? Number(raw.shelf_number) : null,
    row_position: ['front', 'middle', 'back'].includes(raw.row_position)
      ? raw.row_position
      : (normalizeCabId(raw.cabinet_id) ? 'front' : null),
    slot_index: Number(raw.slot_index) || 0,
    is_pinned: raw.is_pinned === true,
    updated_at: raw.updated_at || new Date().toISOString()
  };
}

/* ==========================================================================
   3. ХРАНИЛИЩЕ LOCALSTORAGE И SUPABASE REST API
   ========================================================================== */

function loadState() {
  const candidateKeys = [STORAGE_KEY, 'home_library_state_v3', 'home_library_state_v2', 'home_library_state'];
  for (const key of candidateKeys) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (Array.isArray(parsed.books)) state.books = parsed.books.map(normalizeBookRecord);
        if (Array.isArray(parsed.collections)) state.collections = parsed.collections;
        if (Array.isArray(parsed.members) && parsed.members.length) state.members = parsed.members;
        if (Array.isArray(parsed.reviews)) state.reviews = parsed.reviews;
        if (parsed.selectedCabinet) state.selectedCabinet = normalizeCabId(parsed.selectedCabinet) || 'П1';
        if (parsed.activeMemberId) state.activeMemberId = parsed.activeMemberId;
        if (parsed.settings) {
          const s = parsed.settings;
          state.settings = {
            ...state.settings,
            ...s,
            ai_mode: s.ai_mode !== undefined ? Boolean(s.ai_mode) : (s.aiMode !== 'off'),
            gemini_api_key: s.gemini_api_key || s.geminiKey || '',
            storage_mode: s.storage_mode || (s.storageMode === 'cloud' ? 'supabase' : (s.storageMode || 'local')),
            sb_url: s.sb_url || s.supabaseUrl || '',
            sb_key: s.sb_key || s.supabaseKey || '',
            genre_order: Array.isArray(s.genre_order) && s.genre_order.length ? s.genre_order : [...DEFAULT_GENRES],
            placement_prefs: s.placement_prefs || DEFAULT_PLACEMENT_PREFS
          };
        }
        break;
      }
    } catch (e) {
      console.warn('Error parsing local state:', key, e);
    }
  }

  // Подхватываем ключи из отдельных ключей localStorage или из URL-приглашения
  const urlParams = new URLSearchParams(window.location.search);
  const invUrl = urlParams.get('sb_url') || urlParams.get('supabaseUrl');
  const invKey = urlParams.get('sb_key') || urlParams.get('supabaseKey');
  if (invUrl && invKey) {
    state.settings.sb_url = invUrl;
    state.settings.sb_key = invKey;
    state.settings.storage_mode = 'supabase';
  }

  const extraGem = localStorage.getItem('gemini_api_key') || localStorage.getItem('GEMINI_API_KEY');
  if (extraGem && !state.settings.gemini_api_key) state.settings.gemini_api_key = extraGem;

  const extraSbUrl = localStorage.getItem('supabase_url') || localStorage.getItem('SUPABASE_URL');
  if (extraSbUrl && !state.settings.sb_url) {
    state.settings.sb_url = extraSbUrl;
    if (!state.settings.storage_mode || state.settings.storage_mode === 'local') {
      state.settings.storage_mode = 'supabase';
    }
  }
  const extraSbKey = localStorage.getItem('supabase_key') || localStorage.getItem('SUPABASE_KEY');
  if (extraSbKey && !state.settings.sb_key) state.settings.sb_key = extraSbKey;

  if (state.settings.sb_url && state.settings.sb_key && state.settings.storage_mode !== 'local') {
    state.settings.storage_mode = 'supabase';
  }
}

function saveStateLocal() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (state.settings.gemini_api_key) localStorage.setItem('gemini_api_key', state.settings.gemini_api_key);
    if (state.settings.sb_url) localStorage.setItem('supabase_url', state.settings.sb_url);
    if (state.settings.sb_key) localStorage.setItem('supabase_key', state.settings.sb_key);
  } catch (e) {
    console.error('saveStateLocal failed:', e);
  }
}

function hasSupabaseConfig() {
  return Boolean((state.settings.sb_url || '').trim() && (state.settings.sb_key || '').trim());
}

async function sbFetch(path, options = {}) {
  const baseUrl = (state.settings.sb_url || '').trim().replace(/\/+$/, '');
  const apiKey = (state.settings.sb_key || '').trim();
  if (!baseUrl || !apiKey) throw new Error('Не указаны URL или ключ Supabase');

  const headers = {
    apikey: apiKey,
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const resp = await fetch(`${baseUrl}/rest/v1/${path}`, {
    ...options,
    headers
  });

  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error(`Supabase ${resp.status}: ${txt.slice(0, 140)}`);
  }
  if (resp.status === 204) return null;
  const text = await resp.text();
  return text ? JSON.parse(text) : null;
}

async function syncWithSupabase(silent = false) {
  if (window.__isSavingLayout) return;
  if (!hasSupabaseConfig()) {
    updateTopbarUI();
    if (!silent) showToast('Укажите Project URL и Anon Key в Настройках.');
    return;
  }

  try {
    const [booksData, colsData, membersData, reviewsData] = await Promise.all([
      sbFetch('books?select=*&order=id.asc&limit=5000'),
      sbFetch('collections?select=*&limit=1000').catch(() => []),
      sbFetch('family_members?select=*&limit=100').catch(() => []),
      sbFetch('book_reviews?select=*&limit=10000').catch(() => [])
    ]);

    if (Array.isArray(booksData)) {
      // Сохраняем локальное поле series_name, если в облаке оно привязано через collection_id
      const colMap = new Map((Array.isArray(colsData) ? colsData : []).map((c) => [c.id, c]));
      state.books = booksData.map((row) => {
        const norm = normalizeBookRecord(row);
        if (!norm.series_name && norm.collection_id && colMap.has(norm.collection_id)) {
          const c = colMap.get(norm.collection_id);
          norm.series_name = c.title || '';
          norm.series_type = c.series_type || 'author';
        }
        return norm;
      });
    }

    if (Array.isArray(colsData) && colsData.length) state.collections = colsData;
    if (Array.isArray(membersData) && membersData.length) {
      state.members = membersData;
      if (!state.members.some((m) => m.id === state.activeMemberId)) {
        state.activeMemberId = state.members[0].id;
      }
    }
    if (Array.isArray(reviewsData)) state.reviews = reviewsData;

    state.settings.storage_mode = 'supabase';
    saveStateLocal();
    renderAll();
    if (!silent) showToast(`Синхронизировано с облаком: ${state.books.length} кн.`);
  } catch (err) {
    console.error('Supabase sync error:', err);
    if (!silent) showToast(`Ошибка синхронизации: ${err.message}`);
  }
}

function bookToDbRow(b) {
  return {
    id: b.id,
    title: b.title,
    author: b.author,
    genre: b.genre,
    subgenre: b.subgenre || '',
    annotation: b.annotation || '',
    isbn: b.isbn || '',
    year: b.year || '',
    pages: Number(b.pages) || 300,
    height_cm: Number(b.height_cm) || 21.0,
    width_cm: Number(b.width_cm) || 14.0,
    thickness_cm: Number(b.thickness_cm) || 2.5,
    binding: b.binding || 'normal',
    collection_id: b.collection_id || null,
    volume_number: b.volume_number != null ? Number(b.volume_number) : null,
    cover_data: b.cover_data || '',
    cabinet_id: b.cabinet_id || null,
    shelf_number: b.shelf_number != null ? Number(b.shelf_number) : null,
    row_position: b.row_position || 'front',
    slot_index: Number(b.slot_index) || 0,
    is_pinned: b.is_pinned === true,
    updated_at: new Date().toISOString()
  };
}

async function persistBooksToCloud(booksList) {
  saveStateLocal();
  if (!hasSupabaseConfig() || state.settings.storage_mode === 'local') {
    return { ok: true, localOnly: true };
  }

  window.__isSavingLayout = true;
  try {
    // Убедимся, что все collection_id существуют в таблице collections
    if (state.collections.length) {
      await sbFetch('collections?on_conflict=id', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(state.collections)
      }).catch(() => {});
    }

    const rows = booksList.map(bookToDbRow);
    for (let i = 0; i < rows.length; i += 150) {
      const chunk = rows.slice(i, i + 150);
      await sbFetch('books?on_conflict=id', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(chunk)
      });
    }
    return { ok: true };
  } catch (err) {
    console.error('persistBooksToCloud error:', err);
    return { ok: false, error: err.message };
  } finally {
    setTimeout(() => { window.__isSavingLayout = false; }, 1800);
  }
}

async function persistReviewToCloud(rev) {
  saveStateLocal();
  if (!hasSupabaseConfig() || state.settings.storage_mode === 'local') return;
  try {
    await sbFetch('family_members?on_conflict=id', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify(state.members)
    }).catch(() => {});
    await sbFetch('book_reviews?on_conflict=id', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify([rev])
    });
  } catch (e) {
    console.warn('Review sync warning:', e);
  }
}

/* ==========================================================================
   4. АЛГОРИТМ ПОЛНОГО ПЕРЕСЧЁТА РАССТАНОВКИ (runFullReflow)
   ========================================================================== */

function getGenreRank(genre) {
  const order = Array.isArray(state.settings.genre_order) && state.settings.genre_order.length
    ? state.settings.genre_order
    : DEFAULT_GENRES;
  const g = (genre || 'Современная проза').trim().toLowerCase();
  const idx = order.findIndex((item) => item.toLowerCase() === g);
  return idx === -1 ? 99 : idx;
}

function getPreferredRowsForBook(cab, book) {
  const rows = getRowNames(cab);
  if (rows.length === 1) return ['front'];
  if (book.binding === 'worn') {
    return [...rows].reverse(); // Потрёпанные в задний ряд
  }
  return rows; // Красивые и обычные начиная с переднего ряда
}

function getShelfPriorityOrder(cab, isChild, hasFavorite, hasWant, hasDislike) {
  const all = Array.from({ length: cab.shelves }, (_, i) => i + 1);
  if (isChild || hasDislike) {
    return all; // Верхние полки (1, 2, 3...)
  }
  const eyeMin = Number(state.settings.eye_level_min) || 6;
  const eyeMax = Number(state.settings.eye_level_max) || 8;
  const eye = all.filter((s) => s >= eyeMin && s <= eyeMax);
  const bottom = all.filter((s) => s > eyeMax);
  const mid = all.filter((s) => s >= 2 && s < eyeMin);
  const top = all.filter((s) => s === 1);

  if (hasWant) {
    return [...bottom, ...eye, ...mid, ...top];
  }
  if (hasFavorite) {
    return [...eye, ...mid, ...bottom, ...top];
  }
  return [...eye, ...mid, ...bottom, ...top];
}

async function runFullReflow(forceReset = true) {
  if (__reflowBusy) return;
  __reflowBusy = true;

  try {
    const list = state.books;
    if (!list.length) {
      showToast('В каталоге пока нет книг для пересчёта.');
      return;
    }

    const pinnedBooks = list.filter((b) => b.is_pinned === true);
    const movableBooks = list.filter((b) => b.is_pinned !== true);

    if (movableBooks.length === 0) {
      showToast(`Все ${list.length} кн. закреплены. Снимите закрепление хотя бы с части книг.`);
      return;
    }

    if (forceReset) {
      for (const b of movableBooks) {
        b.cabinet_id = null;
        b.shelf_number = null;
        b.row_position = null;
        b.slot_index = 0;
      }
    }

    const slotUsedCm = {};
    const slotCount = {};
    const cabGenres = {};

    for (const cab of CABINETS) {
      cabGenres[cab.id] = new Set();
      for (let s = 1; s <= cab.shelves; s++) {
        for (const r of getRowNames(cab)) {
          const key = `${cab.id}_${s}_${r}`;
          slotUsedCm[key] = 0;
          slotCount[key] = 0;
        }
      }
    }

    // Учитываем закреплённые книги
    for (const b of pinnedBooks) {
      const cabId = normalizeCabId(b.cabinet_id);
      if (cabId && b.shelf_number) {
        const row = b.row_position || 'front';
        const key = `${cabId}_${b.shelf_number}_${row}`;
        slotUsedCm[key] = (slotUsedCm[key] || 0) + getBookDims(b).t;
        slotCount[key] = (slotCount[key] || 0) + 1;
        if (b.genre) cabGenres[cabId].add(b.genre.trim());
      }
    }

    // Группируем серии и собрания сочинений в неразрывные блоки
    const blocksMap = new Map();
    for (const b of movableBooks) {
      const sName = (b.series_name || '').trim();
      const cId = b.collection_id || '';
      let key = `SINGLE::${b.id}`;
      if (cId) {
        key = `COL::${cId}`;
      } else if (sName) {
        key = `SER::${(b.genre || '').toLowerCase()}::${sName.toLowerCase()}`;
      }
      if (!blocksMap.has(key)) blocksMap.set(key, []);
      blocksMap.get(key).push(b);
    }

    const blocks = Array.from(blocksMap.values()).map((grp) => {
      grp.sort((a, b) =>
        (Number(a.volume_number) || 0) - (Number(b.volume_number) || 0) ||
        a.title.localeCompare(b.title, 'ru')
      );
      const revs = grp.map((x) => getReview(x.id));
      return {
        books: grp,
        genre: (grp[0].genre || 'Современная проза').trim(),
        author: (grp[0].author || '').trim(),
        isChild: grp.some(isChildBook),
        isPocket: grp.every(isPocketOrManga),
        hasFavorite: revs.some((r) => r.reaction === 'like' || Number(r.rating) >= 8),
        hasWant: revs.some((r) => r.status === 'want'),
        hasDislike: revs.some((r) => r.reaction === 'dislike'),
        totalThickness: grp.reduce((sum, x) => sum + getBookDims(x).t, 0),
        maxHeight: grp.reduce((m, x) => Math.max(m, getBookDims(x).h), 0),
        maxWidth: grp.reduce((m, x) => Math.max(m, getBookDims(x).w), 0)
      };
    });

    // Сортировка блоков: порядок жанров -> жанр -> автор -> многотомники первыми
    blocks.sort((a, b) => {
      const gr = getGenreRank(a.genre) - getGenreRank(b.genre);
      if (gr !== 0) return gr;
      const gCmp = a.genre.localeCompare(b.genre, 'ru');
      if (gCmp !== 0) return gCmp;
      const aCmp = a.author.localeCompare(b.author, 'ru');
      if (aCmp !== 0) return aCmp;
      return b.books.length - a.books.length;
    });

    let placedCount = 0;

    function tryPlaceBlock(block, strictGenre) {
      const candidates = CABINETS.filter((cab) => {
        if (cab.noChildren && block.isChild) return false;
        if (cab.id === 'П1' && !block.isPocket) return false;
        if (block.maxWidth > cab.depth) return false;
        if (strictGenre && cabGenres[cab.id].size > 0 && !cabGenres[cab.id].has(block.genre)) {
          return false;
        }
        return true;
      });

      for (const cab of candidates) {
        const shelfOrder = getShelfPriorityOrder(
          cab,
          block.isChild,
          block.hasFavorite,
          block.hasWant,
          block.hasDislike
        );
        const preferredRows = getPreferredRowsForBook(cab, block.books[0]);

        for (const shelfNum of shelfOrder) {
          if (block.maxHeight > getShelfMaxHeight(cab, shelfNum)) continue;
          const usableLen = getShelfUsableLength(cab, shelfNum);

          for (const row of preferredRows) {
            const key = `${cab.id}_${shelfNum}_${row}`;
            const used = slotUsedCm[key] || 0;
            if (used + block.totalThickness <= usableLen) {
              for (const book of block.books) {
                book.cabinet_id = cab.id;
                book.shelf_number = shelfNum;
                book.row_position = row;
                book.slot_index = slotCount[key]++;
                placedCount++;
              }
              slotUsedCm[key] = used + block.totalThickness;
              cabGenres[cab.id].add(block.genre);
              return true;
            }
          }
        }
      }
      return false;
    }

    // Проход 1: строгое соблюдение «один шкаф — один жанр»
    const overflowBlocks = [];
    for (const block of blocks) {
      if (!tryPlaceBlock(block, true)) {
        overflowBlocks.push(block);
      }
    }

    // Проход 2: размещение оставшихся блоков в подходящие по габаритам шкафы
    for (const block of overflowBlocks) {
      if (!tryPlaceBlock(block, false)) {
        // Проход 3: если серия целиком не влезла ни на одну полку, размещаем поштучно
        for (const single of block.books) {
          const rev = getReview(single.id);
          tryPlaceBlock({
            books: [single],
            genre: block.genre,
            author: block.author,
            isChild: isChildBook(single),
            isPocket: isPocketOrManga(single),
            hasFavorite: rev.reaction === 'like' || Number(rev.rating) >= 8,
            hasWant: rev.status === 'want',
            hasDislike: rev.reaction === 'dislike',
            totalThickness: getBookDims(single).t,
            maxHeight: getBookDims(single).h,
            maxWidth: getBookDims(single).w
          }, false);
        }
      }
    }

    renderAll();
    const res = await persistBooksToCloud(list);
    if (res.ok) {
      showToast(`Пересчёт завершён: расставлено ${placedCount} из ${movableBooks.length} кн. (закреплено: ${pinnedBooks.length}).`);
    } else {
      showToast(`Расставлено локально (${placedCount} кн.), но ошибка облака: ${res.error}`);
    }
  } finally {
    __reflowBusy = false;
  }
}

/* ==========================================================================
   5. ИИ-ПРОВЕРКА И ШЛИФОВКА РАССТАНОВКИ (aiVerifyAndRefinePlacement)
   ========================================================================== */

async function aiVerifyAndRefinePlacement() {
  if (__aiBusy) return;
  __aiBusy = true;

  try {
    const list = state.books;
    if (!list.length) {
      showToast('В каталоге пока нет книг для проверки.');
      return;
    }

    const apiKey = (state.settings.gemini_api_key || '').trim();
    if (!apiKey || !state.settings.ai_mode) {
      showToast('Включите режим Gemini AI и укажите API-ключ в Настройках.');
      return;
    }

    showToast(`ИИ анализирует расстановку ${list.length} книг...`, 9000);

    const compactBooks = list.map((b) => ({
      id: b.id,
      t: b.title,
      a: b.author,
      g: b.genre,
      s: b.series_name || '',
      v: b.volume_number || '',
      cab: b.cabinet_id || 'НЕТ',
      sh: b.shelf_number || 0,
      row: b.row_position || 'front',
      pin: b.is_pinned ? 1 : 0
    }));

    const userPrefs = (state.settings.placement_prefs || DEFAULT_PLACEMENT_PREFS).trim();

    const prompt = `Ты библиотечный куратор системы шкафов П1–П11.
Параметры шкафов:
- П1: 6 полок, глубина 13.2 см, длина 74.5 см — ТОЛЬКО покетбуки и манга, БЕЗ детских книг.
- П2: 9 полок, глубина 27 см, длина 79.5 см.
- П3, П4: 9 полок, глубина 41.5 см, длина 79.5 см (до 3 рядов).
- П5: 9 полок, глубина 41.5 см, длина 96 см.
- П6: 9 полок, глубина 27 см, длина 70 см.
- П7: 3 полки, глубина 27 см, длина 90 см.
- П8: 9 полок, глубина 27 см, длина 101 см.
- П9: 9 полок, глубина 41 см, длина 27 см (на 9-й полке труба).
- П10: 9 полок, глубина 41 см, длина 80 см (на 9-й полке труба).
- П11: 9 полок, глубина 41 см, длина 80 см.

Чек-лист владельца:
${userPrefs}

Правила ответа:
1. Используй ТОЛЬКО кириллические обозначения шкафов: П1, П2, П3, П4, П5, П6, П7, П8, П9, П10, П11.
2. Не трогай книги с pin=1.
3. Найди книги, которые стоят в неподходящем шкафу по жанру, разрывают серию или остались без места, и верни JSON:
{"moves":[{"id":"...","to_cab":"П2","to_shelf":6,"to_row":"front","reason":"..."}]}
Если всё расставлено оптимально, верни {"moves":[]}.

Текущий каталог:
${JSON.stringify(compactBooks)}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json'
          }
        })
      }
    );

    if (!response.ok) {
      const errTxt = await response.text();
      throw new Error(`HTTP ${response.status}: ${errTxt.slice(0, 120)}`);
    }

    const payload = await response.json();
    const rawText = payload?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const parsed = JSON.parse(rawText);
    const moves = Array.isArray(parsed.moves) ? parsed.moves : [];

    if (moves.length === 0) {
      showToast(`ИИ проверил ${list.length} кн.: расстановка соответствует правилам.`);
      return;
    }

    let applied = 0;
    let skipped = 0;
    const byId = new Map(list.map((b) => [String(b.id), b]));

    for (const m of moves) {
      const book = byId.get(String(m.id));
      const cabId = normalizeCabId(m.to_cab || m.cabinet_id);
      const cab = CABINETS.find((c) => c.id === cabId);
      const shelf = Number(m.to_shelf || m.shelf_number);

      if (!book || book.is_pinned || !cab || shelf < 1 || shelf > cab.shelves) {
        skipped++;
        continue;
      }

      const dims = getBookDims(book);
      if (cab.noChildren && isChildBook(book)) { skipped++; continue; }
      if (cab.id === 'П1' && !isPocketOrManga(book)) { skipped++; continue; }
      if (dims.w > cab.depth || dims.h > getShelfMaxHeight(cab, shelf)) {
        skipped++;
        continue;
      }

      book.cabinet_id = cab.id;
      book.shelf_number = shelf;
      book.row_position = ['front', 'middle', 'back'].includes(m.to_row) ? m.to_row : 'front';
      applied++;
    }

    renderAll();
    if (applied > 0) {
      await persistBooksToCloud(list);
    }
    showToast(`ИИ-проверка завершена: переставлено ${applied} кн. (пропущено по габаритам: ${skipped}).`);
  } catch (err) {
    console.error('AI verify error:', err);
    showToast(`Ошибка ИИ-проверки: ${err.message}`);
  } finally {
    __aiBusy = false;
  }
}

/* ==========================================================================
   6. ОТРИСОВКА ВКЛАДОК И ИНТЕРФЕЙСА (ТОЧНОЕ СООТВЕТСТВИЕ INDEX.HTML)
   ========================================================================== */

function updateTopbarUI() {
  const syncLabel = document.getElementById('sync-status-label');
  if (syncLabel) {
    const modeLabel = (state.settings.storage_mode === 'supabase' && hasSupabaseConfig())
      ? 'Облачная база'
      : 'Локально на устройстве';
    syncLabel.textContent = `${modeLabel} • ${state.books.length} книг`;
  }

  const aiBtn = document.getElementById('toggle-ai-btn');
  const aiText = document.getElementById('toggle-ai-text');
  const isAiActive = Boolean(state.settings.ai_mode);
  if (aiBtn) {
    aiBtn.classList.toggle('ai-on', isAiActive);
    aiBtn.classList.toggle('offline-on', !isAiActive);
  }
  if (aiText) {
    aiText.textContent = isAiActive ? 'ИИ: Вкл' : 'Автономно';
  }

  const hintEl = document.getElementById('scanner-mode-hint');
  if (hintEl) {
    hintEl.textContent = isAiActive
      ? 'Режим Gemini AI: распознаёт стопки книг, собрания сочинений и старые издания'
      : 'Автономный режим: штрихкод ISBN, локальный OCR и Википедия';
  }

  const member = getActiveMember();
  const avEl = document.getElementById('active-profile-avatar');
  const nameEl = document.getElementById('active-profile-name');
  const formMemEl = document.getElementById('form-member-label');
  const recMemEl = document.getElementById('rec-member-name');
  if (avEl) avEl.textContent = member.avatar || member.name.charAt(0).toUpperCase();
  if (nameEl) nameEl.textContent = member.name;
  if (formMemEl) formMemEl.textContent = member.name;
  if (recMemEl) recMemEl.textContent = member.name;
}

function populateGenreControls() {
  const genres = Array.isArray(state.settings.genre_order) && state.settings.genre_order.length
    ? state.settings.genre_order
    : DEFAULT_GENRES;

  const fGenre = document.getElementById('f-genre');
  if (fGenre) {
    const prev = fGenre.value;
    fGenre.innerHTML = genres.map((g) => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join('');
    if (prev && genres.includes(prev)) fGenre.value = prev;
  }

  const filterGenre = document.getElementById('filter-genre');
  if (filterGenre) {
    const prev = filterGenre.value;
    filterGenre.innerHTML = `<option value="">Все жанры</option>` +
      genres.map((g) => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join('');
    if (prev) filterGenre.value = prev;
  }

  const authorsDl = document.getElementById('authors-datalist');
  if (authorsDl) {
    const uniqueAuthors = Array.from(new Set(state.books.map((b) => b.author).filter(Boolean))).sort((a, b) => a.localeCompare(b, 'ru'));
    authorsDl.innerHTML = uniqueAuthors.map((a) => `<option value="${escapeHtml(a)}"></option>`).join('');
  }

  const colsDl = document.getElementById('collections-datalist');
  if (colsDl) {
    const names = new Set([
      ...state.collections.map((c) => c.title),
      ...state.books.map((b) => b.series_name).filter(Boolean)
    ]);
    colsDl.innerHTML = Array.from(names).map((n) => `<option value="${escapeHtml(n)}"></option>`).join('');
  }
}

function getCabinetTopGenre(cabId) {
  const cabBooks = state.books.filter((b) => normalizeCabId(b.cabinet_id) === cabId);
  if (!cabBooks.length) return 'Пусто';
  const counts = {};
  for (const b of cabBooks) {
    const g = (b.genre || 'Разное').trim();
    counts[g] = (counts[g] || 0) + 1;
  }
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

function renderShelvesTab() {
  const totalBooks = state.books.length;
  const unplacedBooks = state.books.filter((b) => !normalizeCabId(b.cabinet_id) || !b.shelf_number);

  let totalCap = 0;
  let usedCap = 0;
  for (const cab of CABINETS) {
    const rowCount = getRowNames(cab).length;
    for (let s = 1; s <= cab.shelves; s++) {
      totalCap += getShelfUsableLength(cab, s) * rowCount;
    }
  }
  for (const b of state.books) {
    if (normalizeCabId(b.cabinet_id) && b.shelf_number) {
      usedCap += getBookDims(b).t;
    }
  }
  const fillPct = totalCap > 0 ? Math.min(100, Math.round((usedCap / totalCap) * 100)) : 0;

  const elTotal = document.getElementById('stat-total-books');
  const elFill = document.getElementById('stat-fill-pct');
  const elUnplaced = document.getElementById('stat-unplaced');
  if (elTotal) elTotal.textContent = String(totalBooks);
  if (elFill) elFill.textContent = `${fillPct}%`;
  if (elUnplaced) elUnplaced.textContent = String(unplacedBooks.length);

  // Плашка «Книги без свободного места на полках»
  const asideCard = document.getElementById('oversized-aside-card');
  const asideList = document.getElementById('oversized-aside-list');
  if (asideCard && asideList) {
    if (unplacedBooks.length > 0) {
      asideCard.style.display = 'block';
      asideList.innerHTML = unplacedBooks.slice(0, 25).map((b) => `
        <div class="placed-batch-row" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong>${escapeHtml(b.title)}</strong> (${escapeHtml(b.author)}) • ${escapeHtml(b.genre)}
            <span class="muted">[${getBookDims(b).h}×${getBookDims(b).w} см]</span>
          </div>
          <button type="button" class="btn btn-sm" onclick="openBookModal('${escapeHtml(b.id)}')">Поставить</button>
        </div>
      `).join('') + (unplacedBooks.length > 25 ? `<div class="muted">И ещё ${unplacedBooks.length - 25} кн.</div>` : '');
    } else {
      asideCard.style.display = 'none';
    }
  }

  // Лента выбора шкафов П1–П11
  const strip = document.getElementById('cabinet-strip');
  if (strip) {
    strip.innerHTML = CABINETS.map((cab) => {
      const cnt = state.books.filter((b) => normalizeCabId(b.cabinet_id) === cab.id).length;
      const g = getCabinetTopGenre(cab.id);
      const isActive = state.selectedCabinet === cab.id;
      return `
        <button type="button" class="cab-chip ${isActive ? 'active' : ''}" onclick="selectCabinet('${cab.id}')">
          ${cab.id}
          <span>${cnt} кн. • ${escapeHtml(g)}</span>
        </button>
      `;
    }).join('');
  }

  // Детали выбранного шкафа
  const cab = getCabinetById(state.selectedCabinet);
  const cabBooks = state.books.filter((b) => normalizeCabId(b.cabinet_id) === cab.id);
  const mainGenre = getCabinetTopGenre(cab.id);

  const titleEl = document.getElementById('cab-detail-title');
  if (titleEl) {
    titleEl.textContent = `${cab.title} • Раздел: ${mainGenre}`;
  }

  const specsEl = document.getElementById('cab-detail-specs');
  if (specsEl) {
    specsEl.textContent = `${cab.shelves} полок • Глубина ${cab.depth} см • Длина ${cab.length} см • ${cab.note}`;
  }

  const container = document.getElementById('shelves-container');
  if (!container) return;

  const eyeMin = Number(state.settings.eye_level_min) || 6;
  const eyeMax = Number(state.settings.eye_level_max) || 8;
  const rows = getRowNames(cab);
  const rowLabels = { front: 'Передний ряд', middle: 'Средний ряд', back: 'Задний ряд' };

  let shelvesHtml = '';
  for (let s = 1; s <= cab.shelves; s++) {
    const isEye = cab.shelves >= 8 && s >= eyeMin && s <= eyeMax;
    const maxH = getShelfMaxHeight(cab, s);
    const usableLen = getShelfUsableLength(cab, s);
    const shelfBooks = cabBooks
      .filter((b) => Number(b.shelf_number) === s)
      .sort((a, b) => (a.slot_index - b.slot_index) || (Number(a.volume_number) || 0) - (Number(b.volume_number) || 0));

    const badges = [];
    if (isEye) badges.push('<span class="badge badge-eye">Уровень глаз</span>');
    if (s === 1) {
      badges.push('<span class="badge badge-oversized">Без ограничений по высоте</span>');
    } else {
      badges.push(`<span class="badge badge-deep">До ${maxH} см</span>`);
    }
    if (cab.pipeShelf === s) {
      badges.push('<span class="badge badge-pipe">Труба (-15 см)</span>');
    }

    let bodyHtml = '';
    if (shelfBooks.length === 0) {
      bodyHtml = `<div class="muted" style="padding:6px 0;">Полка свободна (${usableLen} см)</div>`;
    } else {
      for (const r of rows) {
        const rBooks = shelfBooks.filter((b) => (b.row_position || 'front') === r);
        if (rows.length > 1 && rBooks.length === 0 && r !== 'front') continue;
        const usedCm = rBooks.reduce((acc, b) => acc + getBookDims(b).t, 0).toFixed(1);

        let trackInner = '';
        let prevSeries = '';
        for (const b of rBooks) {
          const curSeries = b.collection_id || b.series_name || '';
          if (prevSeries && curSeries && prevSeries !== curSeries) {
            trackInner += '<div class="block-marker" title="Разделитель серий"></div>';
          }
          prevSeries = curSeries;

          const bg = getSpineColor(b);
          const classes = ['book-spine'];
          if (b.is_pinned) classes.push('pinned');
          if (curSeries) classes.push(b.series_type === 'publisher' ? 'publisher-spine' : 'series-spine');
          const volTag = b.volume_number ? ` Т.${b.volume_number}` : '';
          const pinTag = b.is_pinned ? ' •' : '';

          trackInner += `
            <div class="${classes.join(' ')}" style="background:${bg};" onclick="openBookModal('${escapeHtml(b.id)}')" title="${escapeHtml(b.author)} — ${escapeHtml(b.title)}${volTag}">
              ${escapeHtml(b.title)}${escapeHtml(volTag)}${pinTag}
            </div>
          `;
        }

        bodyHtml += `
          ${rows.length > 1 ? `<div class="shelf-row-label"><span>${rowLabels[r]}</span><span>${usedCm} / ${usableLen} см</span></div>` : ''}
          <div class="books-track">${trackInner || '<span class="muted">Пусто</span>'}</div>
        `;
      }
    }

    shelvesHtml += `
      <div class="shelf-box ${isEye ? 'eye-level' : ''}">
        <div class="shelf-header">
          <strong>Полка №${s}${s === 1 ? ' (верхняя)' : s === cab.shelves ? ' (нижняя)' : ''}</strong>
          <div style="display:flex; gap:4px; flex-wrap:wrap;">${badges.join('')}</div>
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  container.innerHTML = shelvesHtml;
}

function renderCatalog() {
  const countEl = document.getElementById('catalog-count');
  const listEl = document.getElementById('catalog-list');
  const colsEl = document.getElementById('collections-list');

  if (colsEl) {
    // Собираем уникальные собрания сочинений и серии из state.collections и книг
    const seriesSummary = new Map();
    for (const c of state.collections) {
      seriesSummary.set(c.title, {
        id: c.id,
        title: c.title,
        author: c.author,
        genre: c.genre,
        series_type: c.series_type || 'author',
        count: 0
      });
    }
    for (const b of state.books) {
      if (!b.series_name) continue;
      if (!seriesSummary.has(b.series_name)) {
        seriesSummary.set(b.series_name, {
          id: b.collection_id || '',
          title: b.series_name,
          author: b.author,
          genre: b.genre,
          series_type: b.series_type || 'author',
          count: 0
        });
      }
      seriesSummary.get(b.series_name).count++;
    }

    if (seriesSummary.size === 0) {
      colsEl.innerHTML = 'Пока нет заведённых собраний сочинений.';
    } else {
      colsEl.innerHTML = Array.from(seriesSummary.values()).map((s) => `
        <div class="placed-batch-row" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong>${escapeHtml(s.title)}</strong>
            <span class="series-tag ${s.series_type === 'publisher' ? 'publisher-tag' : ''}" style="margin-left:6px;">
              ${s.series_type === 'publisher' ? 'Издательская серия' : 'Собрание сочинений'}
            </span>
            <div class="muted">${escapeHtml(s.author)} • ${escapeHtml(s.genre)} • В каталоге: ${s.count} т.</div>
          </div>
        </div>
      `).join('');
    }
  }

  if (!listEl) return;
  const q = (document.getElementById('search-input')?.value || '').trim().toLowerCase();
  const genreFilter = (document.getElementById('filter-genre')?.value || '').trim();

  const filtered = state.books.filter((b) => {
    if (genreFilter && b.genre !== genreFilter) return false;
    if (!q) return true;
    return (
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      (b.annotation || '').toLowerCase().includes(q) ||
      (b.series_name || '').toLowerCase().includes(q)
    );
  });

  if (countEl) countEl.textContent = String(filtered.length);

  if (!filtered.length) {
    listEl.innerHTML = '<div class="muted" style="padding:12px 0;">Книги не найдены.</div>';
    return;
  }

  listEl.innerHTML = filtered.slice(0, 250).map((b) => {
    const loc = b.cabinet_id && b.shelf_number
      ? `Шкаф ${b.cabinet_id} → Полка ${b.shelf_number} (${b.row_position === 'middle' ? 'средний ряд' : b.row_position === 'back' ? 'задний ряд' : 'передний ряд'})`
      : 'Без места на полке';
    const rev = getReview(b.id);
    const ratingBadge = Number(rev.rating) > 0 ? ` • Оценка: ${rev.rating}/10` : '';
    const seriesBadge = b.series_name ? ` • Серия: ${b.series_name}${b.volume_number ? ` (Т.${b.volume_number})` : ''}` : '';

    return `
      <div class="book-item">
        <div style="flex:1;">
          <div class="book-item-title">${escapeHtml(b.title)}${b.is_pinned ? ' [Закреплена]' : ''}</div>
          <div class="book-item-meta">${escapeHtml(b.author)} • ${escapeHtml(b.genre)}${escapeHtml(seriesBadge)}${escapeHtml(ratingBadge)}</div>
          <div class="book-item-loc">${escapeHtml(loc)}</div>
        </div>
        <button type="button" class="btn btn-sm" onclick="openBookModal('${escapeHtml(b.id)}')">Изменить</button>
      </div>
    `;
  }).join('');
}

function renderRecommendations() {
  const listEl = document.getElementById('recommendations-list');
  if (!listEl) return;

  const member = getActiveMember();
  const favoriteGenres = new Set();
  for (const b of state.books) {
    const rev = getReview(b.id, member.id);
    if (rev.reaction === 'like' || Number(rev.rating) >= 8) {
      favoriteGenres.add(b.genre);
    }
  }

  const candidates = state.books
    .map((b) => {
      const rev = getReview(b.id, member.id);
      if (rev.status === 'read' || rev.reaction === 'dislike') return null;
      let score = 0;
      if (rev.status === 'want') score += 50;
      if (favoriteGenres.has(b.genre)) score += 30;
      if (rev.status === 'reading') score += 40;
      // Рекомендации от других членов семьи
      const familyLikes = state.reviews.filter((r) => r.book_id === b.id && r.member_id !== member.id && (r.reaction === 'like' || Number(r.rating) >= 8)).length;
      score += familyLikes * 15;
      return { book: b, score, familyLikes, status: rev.status };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 30);

  if (!candidates.length) {
    listEl.innerHTML = '<div class="muted">Отметьте понравившиеся книги или статус «Хочу прочитать», чтобы сформировать персональную подборку.</div>';
    return;
  }

  listEl.innerHTML = candidates.map(({ book: b, familyLikes, status }) => {
    const loc = b.cabinet_id && b.shelf_number ? `${b.cabinet_id}, полка ${b.shelf_number}` : 'Без места';
    const reason = status === 'want'
      ? 'В вашем списке «Хочу прочитать»'
      : familyLikes > 0
        ? `Понравилось в семье (${familyLikes})`
        : `По любимому жанру: ${b.genre}`;
    return `
      <div class="book-item">
        <div>
          <div class="book-item-title">${escapeHtml(b.title)}</div>
          <div class="book-item-meta">${escapeHtml(b.author)} • ${escapeHtml(b.genre)} • ${escapeHtml(reason)}</div>
          <div class="book-item-loc">${escapeHtml(loc)}</div>
        </div>
        <button type="button" class="btn btn-sm" onclick="openBookModal('${escapeHtml(b.id)}')">Открыть</button>
      </div>
    `;
  }).join('');
}

function renderSettingsUI() {
  const s = state.settings;
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = String(val);
  };
  setVal('set-ai-mode', s.ai_mode ? 'true' : 'false');
  setVal('set-gemini-key', s.gemini_api_key || '');
  setVal('set-placement-prefs', s.placement_prefs || DEFAULT_PLACEMENT_PREFS);
  setVal('set-storage-mode', s.storage_mode === 'supabase' ? 'supabase' : 'local');
  setVal('set-sb-url', s.sb_url || '');
  setVal('set-sb-key', s.sb_key || '');
  setVal('set-two-rows', s.two_rows_always ? 'true' : 'false');
  setVal('set-eye-min', s.eye_level_min || 6);
  setVal('set-eye-max', s.eye_level_max || 8);
  setVal('set-reserve', s.reserve_percent ?? 5);

  const famEl = document.getElementById('family-list');
  if (famEl) {
    famEl.innerHTML = state.members.map((m) => `
      <div class="book-item">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="avatar-monogram">${escapeHtml(m.avatar || m.name.charAt(0))}</span>
          <div>
            <div class="book-item-title">${escapeHtml(m.name)} ${m.id === state.activeMemberId ? '(активен)' : ''}</div>
            <div class="book-item-meta">${m.role === 'admin' ? 'Администратор' : 'Участник семьи'}</div>
          </div>
        </div>
        <button type="button" class="btn btn-sm" onclick="selectActiveMember('${escapeHtml(m.id)}')">Выбрать</button>
      </div>
    `).join('');
  }
}

function renderAll() {
  updateTopbarUI();
  populateGenreControls();
  renderShelvesTab();
  renderCatalog();
  renderRecommendations();
  renderSettingsUI();
}

/* ==========================================================================
   7. НАВИГАЦИЯ И МОДАЛЬНОЕ ОКНО КНИГИ
   ========================================================================== */

function switchTab(tabName) {
  const clean = String(tabName || '').replace(/^tab-/, '');
  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.toggle('active', panel.id === `tab-${clean}`);
  });
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === clean);
  });
  if (clean === 'shelves') renderShelvesTab();
  if (clean === 'catalog') renderCatalog();
  if (clean === 'recs') renderRecommendations();
  if (clean === 'settings') renderSettingsUI();
}

function selectCabinet(cabId) {
  const norm = normalizeCabId(cabId);
  if (!norm) return;
  state.selectedCabinet = norm;
  saveStateLocal();
  renderShelvesTab();
}

function openModal(html) {
  const backdrop = document.getElementById('modal-backdrop');
  const content = document.getElementById('modal-content');
  if (!backdrop || !content) return;
  content.innerHTML = html;
  backdrop.classList.add('open');
}

function closeModal() {
  const backdrop = document.getElementById('modal-backdrop');
  if (backdrop) backdrop.classList.remove('open');
}

function closeModalOnBackdrop(event) {
  if (event.target && event.target.id === 'modal-backdrop') {
    closeModal();
  }
}

function openBookModal(bookId) {
  const b = state.books.find((x) => String(x.id) === String(bookId));
  if (!b) return;
  const rev = getReview(b.id);
  const genres = state.settings.genre_order || DEFAULT_GENRES;

  const cabOptions = `<option value="">Без места</option>` +
    CABINETS.map((c) => `<option value="${c.id}" ${b.cabinet_id === c.id ? 'selected' : ''}>${c.id} (${c.shelves} полок, гл. ${c.depth} см)</option>`).join('');

  openModal(`
    <div class="card-header">
      <div>
        <div class="card-title">${escapeHtml(b.title)}</div>
        <div class="muted">${escapeHtml(b.author)}</div>
      </div>
      <button type="button" class="btn btn-sm" onclick="closeModal()">Закрыть</button>
    </div>

    <div class="form-grid">
      <div class="field">
        <label>Название</label>
        <input type="text" id="m-title" value="${escapeHtml(b.title)}" />
      </div>
      <div class="field">
        <label>Автор</label>
        <input type="text" id="m-author" value="${escapeHtml(b.author)}" />
      </div>
    </div>

    <div class="form-grid">
      <div class="field">
        <label>Жанр</label>
        <select id="m-genre">
          ${genres.map((g) => `<option value="${escapeHtml(g)}" ${b.genre === g ? 'selected' : ''}>${escapeHtml(g)}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label>Серия / Собрание сочинений</label>
        <input type="text" id="m-series" value="${escapeHtml(b.series_name || '')}" placeholder="Нет" />
      </div>
      <div class="field">
        <label>Том</label>
        <input type="number" id="m-vol" value="${b.volume_number ?? ''}" />
      </div>
    </div>

    <div class="form-grid">
      <div class="field">
        <label>Шкаф</label>
        <select id="m-cab">${cabOptions}</select>
      </div>
      <div class="field">
        <label>Полка (1 — верхняя)</label>
        <input type="number" id="m-shelf" min="1" max="9" value="${b.shelf_number ?? 6}" />
      </div>
      <div class="field">
        <label>Ряд</label>
        <select id="m-row">
          <option value="front" ${b.row_position === 'front' ? 'selected' : ''}>Передний</option>
          <option value="middle" ${b.row_position === 'middle' ? 'selected' : ''}>Средний</option>
          <option value="back" ${b.row_position === 'back' ? 'selected' : ''}>Задний</option>
        </select>
      </div>
    </div>

    <div class="form-grid">
      <div class="field">
        <label>Статус чтения (${escapeHtml(getActiveMember().name)})</label>
        <select id="m-status">
          <option value="unread" ${rev.status === 'unread' ? 'selected' : ''}>Не прочитано</option>
          <option value="want" ${rev.status === 'want' ? 'selected' : ''}>Хочу прочитать</option>
          <option value="reading" ${rev.status === 'reading' ? 'selected' : ''}>Читаю сейчас</option>
          <option value="read" ${rev.status === 'read' ? 'selected' : ''}>Прочитано</option>
        </select>
      </div>
      <div class="field">
        <label>Впечатление</label>
        <select id="m-reaction">
          <option value="none" ${rev.reaction === 'none' ? 'selected' : ''}>Без оценки</option>
          <option value="like" ${rev.reaction === 'like' ? 'selected' : ''}>Понравилось</option>
          <option value="neutral" ${rev.reaction === 'neutral' ? 'selected' : ''}>Нейтрально</option>
          <option value="dislike" ${rev.reaction === 'dislike' ? 'selected' : ''}>Не понравилось</option>
        </select>
      </div>
      <div class="field">
        <label>Оценка (0–10)</label>
        <input type="number" id="m-rating" min="0" max="10" value="${rev.rating || 0}" />
      </div>
    </div>

    <div style="margin:10px 0;">
      <label style="display:flex; align-items:center; gap:8px; font-size:13px; font-weight:600; cursor:pointer;">
        <input type="checkbox" id="m-pinned" style="width:auto;" ${b.is_pinned ? 'checked' : ''} />
        Закрепить книгу на этом месте (не двигать при пересчёте)
      </label>
    </div>

    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
      <button type="button" class="btn btn-primary" onclick="saveBookFromModal('${escapeHtml(b.id)}')">Сохранить изменения</button>
      <button type="button" class="btn btn-danger" onclick="deleteBook('${escapeHtml(b.id)}')">Удалить книгу</button>
    </div>
  `);
}

async function saveBookFromModal(bookId) {
  const b = state.books.find((x) => String(x.id) === String(bookId));
  if (!b) return;

  b.title = (document.getElementById('m-title')?.value || b.title).trim();
  b.author = (document.getElementById('m-author')?.value || b.author).trim();
  b.genre = document.getElementById('m-genre')?.value || b.genre;
  b.series_name = (document.getElementById('m-series')?.value || '').trim();
  const volRaw = document.getElementById('m-vol')?.value;
  b.volume_number = volRaw !== '' && volRaw != null ? Number(volRaw) : null;

  const cabVal = normalizeCabId(document.getElementById('m-cab')?.value);
  const shelfVal = Number(document.getElementById('m-shelf')?.value);
  if (cabVal) {
    const cab = getCabinetById(cabVal);
    b.cabinet_id = cab.id;
    b.shelf_number = Math.max(1, Math.min(cab.shelves, shelfVal || 1));
    b.row_position = document.getElementById('m-row')?.value || 'front';
    state.selectedCabinet = cab.id;
  } else {
    b.cabinet_id = null;
    b.shelf_number = null;
    b.row_position = null;
  }

  b.is_pinned = Boolean(document.getElementById('m-pinned')?.checked);
  b.updated_at = new Date().toISOString();

  const rev = upsertReviewLocal(b.id, state.activeMemberId, {
    status: document.getElementById('m-status')?.value || 'unread',
    reaction: document.getElementById('m-reaction')?.value || 'none',
    rating: Number(document.getElementById('m-rating')?.value) || 0
  });

  closeModal();
  renderAll();
  await persistBooksToCloud([b]);
  await persistReviewToCloud(rev);
  showToast('Изменения сохранены.');
}

async function deleteBook(bookId) {
  if (!confirm('Удалить эту книгу из каталога?')) return;
  state.books = state.books.filter((b) => String(b.id) !== String(bookId));
  state.reviews = state.reviews.filter((r) => String(r.book_id) !== String(bookId));
  closeModal();
  saveStateLocal();
  renderAll();

  if (hasSupabaseConfig() && state.settings.storage_mode === 'supabase') {
    try {
      await sbFetch(`books?id=eq.${encodeURIComponent(bookId)}`, { method: 'DELETE' });
    } catch (e) {
      console.warn('Cloud delete warning:', e);
    }
  }
  showToast('Книга удалена.');
}

/* ==========================================================================
   8. СКАНЕР (GEMINI AI, ПАКЕТНОЕ РАСПОЗНАВАНИЕ СТОПКИ, ОФЛАЙН OCR И ISBN)
   ========================================================================== */

function setScanPurpose(mode) {
  state.scanPurpose = mode === 'info' ? 'info' : 'place';
  document.getElementById('scan-mode-place')?.classList.toggle('active', state.scanPurpose === 'place');
  document.getElementById('scan-mode-info')?.classList.toggle('active', state.scanPurpose === 'info');

  const form = document.getElementById('book-form');
  const lookupBox = document.getElementById('lookup-only-result');
  if (form) form.style.display = state.scanPurpose === 'place' ? 'block' : 'none';
  if (lookupBox && state.scanPurpose === 'place') lookupBox.style.display = 'none';
}

function toggleSingleSeriesBox() {
  const checked = Boolean(document.getElementById('f-is-series')?.checked);
  const box = document.getElementById('single-series-inputs');
  const vol = document.getElementById('volume-field');
  if (box) box.style.display = checked ? 'block' : 'none';
  if (vol) vol.style.display = checked ? 'flex' : 'none';
}

function resetBookForm() {
  document.getElementById('book-form')?.reset();
  toggleSingleSeriesBox();
  const prev = document.getElementById('cover-preview');
  if (prev) prev.style.display = 'none';
  const prog = document.getElementById('scan-progress');
  if (prog) prog.textContent = '';
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const res = String(reader.result || '');
      const base64 = res.split(',')[1] || '';
      resolve({ dataUrl: res, base64, mimeType: file.type || 'image/jpeg' });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function handleImageUpload(event) {
  const file = event.target?.files?.[0];
  if (!file) return;

  const prog = document.getElementById('scan-progress');
  const prev = document.getElementById('cover-preview');
  const { dataUrl, base64, mimeType } = await fileToBase64(file);

  if (prev) {
    prev.src = dataUrl;
    prev.style.display = 'block';
  }

  const useAi = Boolean(state.settings.ai_mode) && Boolean((state.settings.gemini_api_key || '').trim());

  if (useAi) {
    if (prog) prog.textContent = 'Gemini AI распознаёт книги на снимке...';
    try {
      const genresList = (state.settings.genre_order || DEFAULT_GENRES).join(', ');
      const prompt = `Распознай все книги на фото (это может быть одна обложка или стопка из 2–20 книг по корешкам).
Для каждой книги определи:
- title: точное название
- author: автор (Фамилия И.О.)
- genre: один из жанров [${genresList}]
- series_name: название серии или собрания сочинений (если видно, иначе "")
- volume_number: номер тома числом (если есть, иначе null)
- height_cm: примерная высота в см (обычно 20.5–22.0, покетбук 17.5–18.5)
- width_cm: примерная ширина/глубина в см (обычно 13.5–14.5, покетбук 11.5)
- thickness_cm: примерная толщина корешка в см (1.5–4.5)
- annotation: краткое описание 1–2 предложения на русском языке

Верни JSON строго в формате:
{"books":[{"title":"...","author":"...","genre":"...","series_name":"","volume_number":null,"height_cm":21.0,"width_cm":14.0,"thickness_cm":2.5,"annotation":"..."}]}`;

      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(state.settings.gemini_api_key.trim())}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [
                { text: prompt },
                { inline_data: { mime_type: mimeType, data: base64 } }
              ]
            }],
            generationConfig: {
              temperature: 0.15,
              responseMimeType: 'application/json'
            }
          })
        }
      );

      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      const parsed = JSON.parse(raw);
      const recognized = Array.isArray(parsed.books) ? parsed.books : [];

      if (!recognized.length) {
        if (prog) prog.textContent = 'Не удалось разобрать текст на снимке. Заполните поля вручную.';
        return;
      }

      if (state.scanPurpose === 'info' || recognized.length === 1) {
        const b = recognized[0];
        if (state.scanPurpose === 'info') {
          showLookupCard(b);
        } else {
          fillSingleForm(b);
        }
        if (prog) prog.textContent = `Распознано: «${b.title}»`;
      } else {
        state.batchItems = recognized.map((item) => ({
          ...normalizeBookRecord(item),
          reaction: 'none',
          status: 'unread'
        }));
        renderBatchStack();
        if (prog) prog.textContent = `Распознано книг в стопке: ${state.batchItems.length}`;
      }
      return;
    } catch (err) {
      console.error('Gemini scan error:', err);
      if (prog) prog.textContent = `Ошибка ИИ (${err.message}). Пробуем локальный OCR...`;
    }
  }

  // Автономный режим: Tesseract.js OCR
  if (window.Tesseract) {
    if (prog) prog.textContent = 'Локальное распознавание текста (OCR)...';
    try {
      const { data: { text } } = await window.Tesseract.recognize(dataUrl, 'rus+eng');
      const lines = text.split('\n').map((l) => l.trim()).filter((l) => l.length > 2);
      const guessedTitle = lines[0] || '';
      const guessedAuthor = lines[1] || '';
      fillSingleForm({ title: guessedTitle, author: guessedAuthor });
      if (prog) prog.textContent = guessedTitle ? `Текст распознан: ${guessedTitle}` : 'Текст не распознан, введите вручную.';
    } catch (e) {
      if (prog) prog.textContent = 'Не удалось распознать текст локально.';
    }
  } else if (prog) {
    prog.textContent = 'Введите название и автора в форму ниже.';
  }
}

function fillSingleForm(b) {
  if (b.title) document.getElementById('f-title').value = b.title;
  if (b.author) document.getElementById('f-author').value = b.author;
  if (b.genre) {
    const sel = document.getElementById('f-genre');
    if (sel && Array.from(sel.options).some((o) => o.value === b.genre)) sel.value = b.genre;
  }
  if (b.series_name) {
    document.getElementById('f-is-series').checked = true;
    toggleSingleSeriesBox();
    document.getElementById('f-series-name').value = b.series_name;
    if (b.volume_number) document.getElementById('f-volume').value = b.volume_number;
  }
  if (b.height_cm) document.getElementById('f-height').value = b.height_cm;
  if (b.width_cm) document.getElementById('f-width').value = b.width_cm;
  if (b.thickness_cm) document.getElementById('f-thickness').value = b.thickness_cm;
  if (b.annotation) document.getElementById('f-annotation').value = b.annotation;
}

function showLookupCard(b) {
  state.lastLookupBook = b;
  const box = document.getElementById('lookup-only-result');
  if (!box) return;
  box.style.display = 'block';
  document.getElementById('lookup-genre-badge').textContent = b.genre || 'Книга';
  const existing = state.books.find((x) => x.title.toLowerCase() === (b.title || '').toLowerCase());
  document.getElementById('lookup-in-library-badge').textContent = existing
    ? `Уже есть в библиотеке (${existing.cabinet_id || 'без места'})`
    : 'Ещё нет в каталоге';
  document.getElementById('lookup-title').textContent = b.title || '';
  document.getElementById('lookup-author').textContent = b.author || '';
  document.getElementById('lookup-annotation').textContent = b.annotation || 'Аннотация отсутствует.';
}

function convertLookupToAdd() {
  if (!state.lastLookupBook) return;
  const b = state.lastLookupBook;
  setScanPurpose('place');
  fillSingleForm(b);
}

function renderBatchStack() {
  const box = document.getElementById('batch-stack-container');
  const listEl = document.getElementById('batch-items-list');
  const cntEl = document.getElementById('batch-count');
  if (!box || !listEl) return;

  if (!state.batchItems.length) {
    box.style.display = 'none';
    return;
  }

  box.style.display = 'block';
  if (cntEl) cntEl.textContent = String(state.batchItems.length);
  const genres = state.settings.genre_order || DEFAULT_GENRES;

  listEl.innerHTML = state.batchItems.map((item, idx) => `
    <div class="batch-item-card ${item.series_name ? 'is-series' : ''}">
      <div class="batch-item-top">
        <span class="batch-num">#${idx + 1}</span>
        ${item.series_name ? `<span class="series-tag">${escapeHtml(item.series_name)}</span>` : ''}
        <button type="button" class="btn btn-sm btn-danger" onclick="removeBatchRow(${idx})">Удалить</button>
      </div>
      <div class="form-grid">
        <input type="text" value="${escapeHtml(item.title)}" onchange="state.batchItems[${idx}].title=this.value" placeholder="Название" />
        <input type="text" value="${escapeHtml(item.author)}" onchange="state.batchItems[${idx}].author=this.value" placeholder="Автор" />
        <select onchange="state.batchItems[${idx}].genre=this.value">
          ${genres.map((g) => `<option value="${escapeHtml(g)}" ${item.genre === g ? 'selected' : ''}>${escapeHtml(g)}</option>`).join('')}
        </select>
      </div>
      <div class="quick-pills">
        <button type="button" class="q-pill ${item.reaction === 'like' ? 'active-like' : ''}" onclick="state.batchItems[${idx}].reaction='like'; renderBatchStack()">Понравилось</button>
        <button type="button" class="q-pill ${item.status === 'want' ? 'active-want' : ''}" onclick="state.batchItems[${idx}].status='want'; renderBatchStack()">Хочу прочитать</button>
        <button type="button" class="q-pill ${item.status === 'read' ? 'active-read' : ''}" onclick="state.batchItems[${idx}].status='read'; renderBatchStack()">Прочитано</button>
      </div>
    </div>
  `).join('');
}

function addEmptyBatchRow() {
  state.batchItems.push({
    ...normalizeBookRecord({ title: '', author: '', genre: 'Современная проза' }),
    reaction: 'none',
    status: 'unread'
  });
  renderBatchStack();
}

function removeBatchRow(idx) {
  state.batchItems.splice(idx, 1);
  renderBatchStack();
}

function clearBatchStack() {
  state.batchItems = [];
  renderBatchStack();
}

async function saveAllBatchBooks() {
  const valid = state.batchItems.filter((x) => (x.title || '').trim());
  if (!valid.length) {
    showToast('Добавьте хотя бы одну книгу с названием.');
    return;
  }

  const newBooks = [];
  for (const item of valid) {
    const b = normalizeBookRecord(item);
    state.books.push(b);
    newBooks.push(b);
    upsertReviewLocal(b.id, state.activeMemberId, {
      status: item.status || 'unread',
      reaction: item.reaction || 'none',
      rating: 0
    });
  }

  clearBatchStack();
  await runFullReflow(false);

  const placedSummary = newBooks.map((b) =>
    `<div class="placed-batch-row"><strong>${escapeHtml(b.title)}</strong> → ${b.cabinet_id ? `Шкаф ${b.cabinet_id}, полка ${b.shelf_number}` : 'Без места'}</div>`
  ).join('');

  const placedBox = document.getElementById('just-placed-box');
  if (placedBox) {
    placedBox.style.display = 'block';
    document.getElementById('just-placed-header').textContent = `Добавлено книг: ${newBooks.length}`;
    document.getElementById('just-placed-coords').textContent = 'Места на полках распределены';
    document.getElementById('just-placed-details').innerHTML = placedSummary;
    state.lastPlacedBookId = newBooks[0].id;
  }
}

async function saveBookFromForm(event) {
  event.preventDefault();
  const isSeries = Boolean(document.getElementById('f-is-series')?.checked);
  const newBook = normalizeBookRecord({
    id: uid('b'),
    title: document.getElementById('f-title').value,
    author: document.getElementById('f-author').value,
    genre: document.getElementById('f-genre').value,
    series_name: isSeries ? document.getElementById('f-series-name').value : '',
    series_type: isSeries ? document.getElementById('f-series-type').value : 'author',
    volume_number: isSeries ? document.getElementById('f-volume').value : null,
    height_cm: document.getElementById('f-height').value,
    width_cm: document.getElementById('f-width').value,
    thickness_cm: document.getElementById('f-thickness').value,
    binding: document.getElementById('f-binding').value,
    annotation: document.getElementById('f-annotation').value
  });

  state.books.push(newBook);
  const rev = upsertReviewLocal(newBook.id, state.activeMemberId, {
    status: document.getElementById('f-status').value,
    reaction: document.getElementById('f-reaction').value,
    rating: Number(document.getElementById('f-rating').value) || 0
  });

  await runFullReflow(false);
  await persistReviewToCloud(rev);

  const placedBox = document.getElementById('just-placed-box');
  if (placedBox) {
    placedBox.style.display = 'block';
    document.getElementById('just-placed-header').textContent = `Книга «${newBook.title}» добавлена:`;
    document.getElementById('just-placed-coords').textContent = newBook.cabinet_id
      ? `Шкаф ${newBook.cabinet_id} → Полка ${newBook.shelf_number} → ${newBook.row_position === 'back' ? 'Задний ряд' : newBook.row_position === 'middle' ? 'Средний ряд' : 'Передний ряд'}`
      : 'Нет подходящего места (проверьте габариты)';
    document.getElementById('just-placed-details').textContent = `${newBook.author} • ${newBook.genre}`;
    state.lastPlacedBookId = newBook.id;
  }

  resetBookForm();
}

function jumpToCabinetFromPlaced() {
  const b = state.books.find((x) => x.id === state.lastPlacedBookId);
  if (b && b.cabinet_id) {
    state.selectedCabinet = b.cabinet_id;
  }
  switchTab('shelves');
}

async function toggleBarcodeScanner() {
  const isbn = prompt('Введите штрихкод ISBN (10 или 13 цифр) для поиска книги:');
  if (!isbn) return;
  const cleanIsbn = isbn.replace(/[^0-9Xx]/g, '');
  if (!cleanIsbn) return;

  showToast('Ищем книгу по ISBN...');
  try {
    const resp = await fetch(`https://openlibrary.org/api/books?bibkeys=ISBN:${cleanIsbn}&format=json&jscmd=data`);
    const data = await resp.json();
    const info = data[`ISBN:${cleanIsbn}`];
    if (info) {
      fillSingleForm({
        title: info.title || '',
        author: info.authors?.[0]?.name || '',
        isbn: cleanIsbn
      });
      showToast(`Найдено: ${info.title}`);
    } else {
      showToast('Книга не найдена в открытой базе ISBN, заполните вручную.');
    }
  } catch (e) {
    showToast('Нет сети для проверки ISBN, заполните вручную.');
  }
}

/* ==========================================================================
   9. КАТАЛОГ, НАСТРОЙКИ, СЕМЬЯ И РЕЗЕРВНЫЕ КОПИИ
   ========================================================================== */

function openCollectionModal() {
  const genres = state.settings.genre_order || DEFAULT_GENRES;
  openModal(`
    <div class="card-header">
      <div class="card-title">Новое собрание сочинений или серия</div>
      <button type="button" class="btn btn-sm" onclick="closeModal()">Закрыть</button>
    </div>
    <div class="form-grid">
      <div class="field">
        <label>Название серии / собрания *</label>
        <input type="text" id="col-title" placeholder="Например: Собрание сочинений в 12 томах" />
      </div>
      <div class="field">
        <label>Автор *</label>
        <input type="text" id="col-author" placeholder="Толстой Л.Н." />
      </div>
    </div>
    <div class="form-grid">
      <div class="field">
        <label>Жанр</label>
        <select id="col-genre">
          ${genres.map((g) => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label>Тип</label>
        <select id="col-type">
          <option value="author">Собрание сочинений одного автора</option>
          <option value="publisher">Издательская / тематическая серия</option>
        </select>
      </div>
    </div>
    <button type="button" class="btn btn-primary btn-block" onclick="saveNewCollection()">Создать</button>
  `);
}

async function saveNewCollection() {
  const title = (document.getElementById('col-title')?.value || '').trim();
  const author = (document.getElementById('col-author')?.value || 'Разные авторы').trim();
  const genre = document.getElementById('col-genre')?.value || 'Классика русская';
  const series_type = document.getElementById('col-type')?.value || 'author';
  if (!title) {
    showToast('Укажите название серии.');
    return;
  }
  state.collections.push({ id: uid('col'), title, author, genre, series_type, total_volumes: 0, notes: '' });
  closeModal();
  saveStateLocal();
  renderAll();
  showToast('Серия добавлена.');
}

async function mergeBooksBatch(event) {
  const file = event.target?.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const items = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.books) ? parsed.books : []);
    if (!items.length) {
      showToast('В файле не найден массив книг.');
      return;
    }
    for (const raw of items) {
      state.books.push(normalizeBookRecord(raw));
    }
    await runFullReflow(false);
    showToast(`Загружено книг: ${items.length}`);
  } catch (e) {
    showToast(`Ошибка чтения JSON: ${e.message}`);
  }
}

async function seedDemoBooks() {
  const demo = [
    { title: 'Евгений Онегин', author: 'Пушкин А.С.', genre: 'Классика русская', height_cm: 20.5, width_cm: 13.5, thickness_cm: 2.0 },
    { title: 'Война и мир. Том 1', author: 'Толстой Л.Н.', genre: 'Классика русская', series_name: 'Собрание сочинений Л.Н. Толстого', volume_number: 1, height_cm: 21.5, width_cm: 14.0, thickness_cm: 3.2 },
    { title: 'Война и мир. Том 2', author: 'Толстой Л.Н.', genre: 'Классика русская', series_name: 'Собрание сочинений Л.Н. Толстого', volume_number: 2, height_cm: 21.5, width_cm: 14.0, thickness_cm: 3.2 },
    { title: 'Дюна', author: 'Герберт Ф.', genre: 'Фантастика', height_cm: 21.0, width_cm: 14.2, thickness_cm: 4.0 },
    { title: 'Тетрадь смерти. Том 1', author: 'Оба Ц.', genre: 'Манга', height_cm: 18.0, width_cm: 11.5, thickness_cm: 1.8 }
  ];
  for (const d of demo) state.books.push(normalizeBookRecord(d));
  await runFullReflow(false);
}

async function saveSettingsFromUI() {
  state.settings.ai_mode = document.getElementById('set-ai-mode')?.value === 'true';
  state.settings.gemini_api_key = (document.getElementById('set-gemini-key')?.value || '').trim();
  state.settings.placement_prefs = (document.getElementById('set-placement-prefs')?.value || DEFAULT_PLACEMENT_PREFS).trim();
  state.settings.storage_mode = document.getElementById('set-storage-mode')?.value === 'supabase' ? 'supabase' : 'local';
  state.settings.sb_url = (document.getElementById('set-sb-url')?.value || '').trim();
  state.settings.sb_key = (document.getElementById('set-sb-key')?.value || '').trim();
  state.settings.two_rows_always = document.getElementById('set-two-rows')?.value === 'true';
  state.settings.eye_level_min = Number(document.getElementById('set-eye-min')?.value) || 6;
  state.settings.eye_level_max = Number(document.getElementById('set-eye-max')?.value) || 8;
  state.settings.reserve_percent = Number(document.getElementById('set-reserve')?.value) ?? 5;

  saveStateLocal();
  updateTopbarUI();
  renderShelvesTab();
}

function disableAiAndSwitchOffline() {
  state.settings.ai_mode = false;
  state.settings.gemini_api_key = '';
  localStorage.removeItem('gemini_api_key');
  localStorage.removeItem('GEMINI_API_KEY');
  saveStateLocal();
  renderAll();
  showToast('API-ключ очищен. Приложение переведено в автономный режим.');
}

function resetDefaultPlacementPrefs() {
  state.settings.placement_prefs = DEFAULT_PLACEMENT_PREFS;
  saveStateLocal();
  renderSettingsUI();
  showToast('Чек-лист восстановлен.');
}

function copyInviteLink() {
  const url = (state.settings.sb_url || '').trim();
  const key = (state.settings.sb_key || '').trim();
  if (!url || !key) {
    showToast('Сначала укажите Supabase URL и Anon Key.');
    return;
  }
  const base = window.location.origin + window.location.pathname;
  const invite = `${base}?sb_url=${encodeURIComponent(url)}&sb_key=${encodeURIComponent(key)}`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(invite).then(() => showToast('Ссылка-приглашение для семьи скопирована.'));
  } else {
    prompt('Скопируйте ссылку для семьи:', invite);
  }
}

function openProfileSwitcher() {
  openModal(`
    <div class="card-header">
      <div class="card-title">Кто сейчас пользуется библиотекой?</div>
      <button type="button" class="btn btn-sm" onclick="closeModal()">Закрыть</button>
    </div>
    ${state.members.map((m) => `
      <div class="book-item">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="avatar-monogram">${escapeHtml(m.avatar || m.name.charAt(0))}</span>
          <strong>${escapeHtml(m.name)}</strong>
        </div>
        <button type="button" class="btn btn-sm ${m.id === state.activeMemberId ? 'btn-primary' : ''}" onclick="selectActiveMember('${escapeHtml(m.id)}'); closeModal();">
          ${m.id === state.activeMemberId ? 'Выбран' : 'Переключить'}
        </button>
      </div>
    `).join('')}
  `);
}

function selectActiveMember(memberId) {
  if (!state.members.some((m) => m.id === memberId)) return;
  state.activeMemberId = memberId;
  saveStateLocal();
  renderAll();
}

function openAddMemberModal() {
  const name = prompt('Имя нового участника семьи:');
  if (!name || !name.trim()) return;
  const clean = name.trim();
  const m = {
    id: uid('m'),
    name: clean,
    avatar: clean.charAt(0).toUpperCase(),
    role: 'member',
    can_scan: true,
    can_edit: true,
    can_move: true,
    can_config: false,
    prioritize_eye_level: false
  };
  state.members.push(m);
  state.activeMemberId = m.id;
  saveStateLocal();
  renderAll();
  showToast(`Добавлен профиль: ${clean}`);
}

function openGenreOrderModal() {
  const genres = state.settings.genre_order || DEFAULT_GENRES;
  openModal(`
    <div class="card-header">
      <div class="card-title">Порядок жанров (слева направо П1 → П11)</div>
      <button type="button" class="btn btn-sm" onclick="closeModal()">Закрыть</button>
    </div>
    <div id="genre-order-list">
      ${genres.map((g, i) => `
        <div class="placed-batch-row" style="display:flex; justify-content:space-between; align-items:center;">
          <span>${i + 1}. ${escapeHtml(g)}</span>
          <div style="display:flex; gap:4px;">
            <button type="button" class="btn btn-sm" onclick="moveGenre(${i}, -1)" ${i === 0 ? 'disabled' : ''}>↑</button>
            <button type="button" class="btn btn-sm" onclick="moveGenre(${i}, 1)" ${i === genres.length - 1 ? 'disabled' : ''}>↓</button>
          </div>
        </div>
      `).join('')}
    </div>
  `);
}

function moveGenre(idx, dir) {
  const arr = [...(state.settings.genre_order || DEFAULT_GENRES)];
  const target = idx + dir;
  if (target < 0 || target >= arr.length) return;
  [arr[idx], arr[target]] = [arr[target], arr[idx]];
  state.settings.genre_order = arr;
  saveStateLocal();
  openGenreOrderModal();
}

function exportBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `library-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}

async function importBackup(event) {
  const file = event.target?.files?.[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (Array.isArray(parsed.books)) state.books = parsed.books.map(normalizeBookRecord);
    if (Array.isArray(parsed.collections)) state.collections = parsed.collections;
    if (Array.isArray(parsed.members) && parsed.members.length) state.members = parsed.members;
    if (Array.isArray(parsed.reviews)) state.reviews = parsed.reviews;
    saveStateLocal();
    renderAll();
    if (hasSupabaseConfig() && state.settings.storage_mode === 'supabase') {
      await persistBooksToCloud(state.books);
    }
    showToast(`Восстановлено из резервной копии: ${state.books.length} кн.`);
  } catch (e) {
    showToast(`Ошибка восстановления: ${e.message}`);
  }
}

/* ==========================================================================
   10. ИНИЦИАЛИЗАЦИЯ ПРИЛОЖЕНИЯ
   ========================================================================== */

document.addEventListener('DOMContentLoaded', async () => {
  loadState();

  const toggleAiBtn = document.getElementById('toggle-ai-btn');
  if (toggleAiBtn) {
    toggleAiBtn.addEventListener('click', () => {
      state.settings.ai_mode = !state.settings.ai_mode;
      saveStateLocal();
      updateTopbarUI();
      renderSettingsUI();
      showToast(state.settings.ai_mode ? 'Режим Gemini AI включён.' : 'Включён автономный режим.');
    });
  }

  renderAll();

  if (hasSupabaseConfig() && state.settings.storage_mode === 'supabase') {
    await syncWithSupabase(true);
  }
});
