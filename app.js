/* ==========================================================================
   Библиотека П1–П11 — Полное ядро приложения (v19)
   ========================================================================== */

const APP_VERSION = 'v19';
const STORAGE_KEY = 'home_library_state_v3';

const CABINETS = [
  { id: 'П1',  short: 'П1',  title: 'Шкаф П1 (крайний левый)',  shelves: 6, depth: 13.2, length: 74.5,  zone: 1, noChildren: true,  pocketOnly: true,  pipeShelf: null, note: 'Узкий шкаф (13.2 см) под покетбуки и мангу; детские книги сюда не ставятся' },
  { id: 'П2',  short: 'П2',  title: 'Шкаф П2',                  shelves: 9, depth: 27.0, length: 79.5,  zone: 2, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Зона классики и собраний сочинений (2 ряда по глубине)' },
  { id: 'П3',  short: 'П3',  title: 'Шкаф П3',                  shelves: 9, depth: 41.5, length: 79.5,  zone: 2, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Глубокий шкаф (3 ряда: передний, средний, задний)' },
  { id: 'П4',  short: 'П4',  title: 'Шкаф П4',                  shelves: 9, depth: 41.5, length: 79.5,  zone: 2, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Глубокий шкаф (3 ряда: передний, средний, задний)' },
  { id: 'П5',  short: 'П5',  title: 'Шкаф П5',                  shelves: 9, depth: 41.5, length: 96.0,  zone: 3, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Широкий глубокий шкаф (96 см, 3 ряда)' },
  { id: 'П6',  short: 'П6',  title: 'Шкаф П6',                  shelves: 9, depth: 27.0, length: 70.0,  zone: 3, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Средняя глубина (27 см, 2 ряда)' },
  { id: 'П7',  short: 'П7',  title: 'Шкаф П7',                  shelves: 3, depth: 27.0, length: 90.0,  zone: 3, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Низкий шкаф на 3 полки (27 × 90 см)' },
  { id: 'П8',  short: 'П8',  title: 'Шкаф П8',                  shelves: 9, depth: 27.0, length: 101.0, zone: 3, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Широкий шкаф (101 см, 2 ряда)' },
  { id: 'П9',  short: 'П9',  title: 'Шкаф П9',                  shelves: 9, depth: 41.0, length: 27.0,  zone: 4, noChildren: false, pocketOnly: false, pipeShelf: 9,    note: 'Узкая секция (27 см); на 9-й полке проходит труба' },
  { id: 'П10', short: 'П10', title: 'Шкаф П10',                 shelves: 9, depth: 41.0, length: 80.0,  zone: 4, noChildren: false, pocketOnly: false, pipeShelf: 9,    note: 'Правая зона (41 × 80 см); на 9-й полке проходит труба' },
  { id: 'П11', short: 'П11', title: 'Шкаф П11 (крайний правый)', shelves: 9, depth: 41.0, length: 80.0,  zone: 4, noChildren: false, pocketOnly: false, pipeShelf: null, note: 'Крайний правый шкаф (41 × 80 см, 3 ряда)' }
];

const GENRE_ZONE_ORDER = [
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

let state = {
  books: [],
  selectedCabinet: 'П1',
  activeTab: 'tab-shelves',
  activeProfile: 'Анастасия',
  settings: {
    aiMode: 'on',
    geminiKey: '',
    storageMode: 'cloud',
    supabaseUrl: '',
    supabaseKey: ''
  }
};

let supabaseClient = null;
window.__isSavingLayout = false;
let __reflowBusy = false;
let __aiBusy = false;
let toastTimer = null;

/* -------------------- УТИЛИТЫ И УВЕДОМЛЕНИЯ -------------------- */

function showToast(message, duration = 4500) {
  let toast = document.getElementById('app-toast') || document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.style.cssText = [
      'position:fixed',
      'left:50%',
      'top:86px',
      'transform:translateX(-50%)',
      'background:#2c221e',
      'color:#fbf7f2',
      'padding:12px 18px',
      'border-radius:16px',
      'font-size:14px',
      'line-height:1.35',
      'max-width:88vw',
      'text-align:center',
      'z-index:9999',
      'box-shadow:0 8px 24px rgba(44,34,30,0.28)',
      'transition:opacity 0.2s ease'
    ].join(';');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.display = 'block';
  toast.style.opacity = '1';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => { toast.style.display = 'none'; }, 220);
  }, duration);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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

function getShelfMaxHeight(cab, shelfNum) {
  if (shelfNum === 1) return 999;
  return shelfNum % 2 === 0 ? 22.5 : 24.5;
}

function getShelfUsableLength(cab, shelfNum) {
  if (cab.pipeShelf === shelfNum) return Math.max(12, cab.length - 15);
  return cab.length;
}

function getMaxRowsForDepth(depth) {
  if (depth >= 40) return 3;
  if (depth >= 26) return 2;
  return 1;
}

function getRowNames(cab) {
  const n = getMaxRowsForDepth(cab.depth);
  if (n === 3) return ['front', 'middle', 'back'];
  if (n === 2) return ['front', 'back'];
  return ['front'];
}

function getBookDims(b) {
  return {
    h: Number(b.height_cm) > 0 ? Number(b.height_cm) : 21.0,
    t: Number(b.thickness_cm) > 0 ? Number(b.thickness_cm) : 2.3,
    d: Number(b.depth_cm) > 0 ? Number(b.depth_cm) : 14.0
  };
}

function isChildBook(b) {
  const g = (b.genre || '').toLowerCase();
  return g.includes('детск') || g.includes('сказк');
}

function isPocketOrManga(b) {
  const g = (b.genre || '').toLowerCase();
  const dims = getBookDims(b);
  return g.includes('манга') || g.includes('покет') || (dims.d <= 13.0 && dims.h <= 20.5);
}

function genreRank(genre) {
  const g = (genre || 'Современная проза').trim();
  const idx = GENRE_ZONE_ORDER.findIndex((x) => x.toLowerCase() === g.toLowerCase());
  return idx === -1 ? 50 : idx;
}

/* -------------------- ХРАНИЛИЩЕ И SUPABASE -------------------- */

function loadLocalState() {
  const keys = [STORAGE_KEY, 'home_library_state_v2', 'home_library_state'];
  for (const k of keys) {
    try {
      const raw = localStorage.getItem(k);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (Array.isArray(parsed.books)) state.books = parsed.books;
        if (parsed.selectedCabinet) state.selectedCabinet = normalizeCabId(parsed.selectedCabinet) || 'П1';
        if (parsed.activeProfile) state.activeProfile = parsed.activeProfile;
        if (parsed.settings) {
          state.settings = { ...state.settings, ...parsed.settings };
        }
        break;
      }
    } catch (e) {
      console.warn('Local state parse error:', e);
    }
  }

  const extraGemini = localStorage.getItem('gemini_api_key') || localStorage.getItem('GEMINI_API_KEY');
  if (extraGemini && !state.settings.geminiKey) state.settings.geminiKey = extraGemini;
  const extraSbUrl = localStorage.getItem('supabase_url') || localStorage.getItem('SUPABASE_URL');
  if (extraSbUrl && !state.settings.supabaseUrl) state.settings.supabaseUrl = extraSbUrl;
  const extraSbKey = localStorage.getItem('supabase_key') || localStorage.getItem('SUPABASE_KEY');
  if (extraSbKey && !state.settings.supabaseKey) state.settings.supabaseKey = extraSbKey;
}

function saveLocalState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (state.settings.geminiKey) localStorage.setItem('gemini_api_key', state.settings.geminiKey);
    if (state.settings.supabaseUrl) localStorage.setItem('supabase_url', state.settings.supabaseUrl);
    if (state.settings.supabaseKey) localStorage.setItem('supabase_key', state.settings.supabaseKey);
  } catch (e) {
    console.error('Local save error:', e);
  }
}

function initSupabase() {
  const url = (state.settings.supabaseUrl || '').trim();
  const key = (state.settings.supabaseKey || '').trim();
  if (!url || !key || !window.supabase || typeof window.supabase.createClient !== 'function') {
    supabaseClient = null;
    updateHeaderBadges();
    return false;
  }
  try {
    supabaseClient = window.supabase.createClient(url, key);
    window.supabaseClient = supabaseClient;
    updateHeaderBadges();
    return true;
  } catch (e) {
    console.error('Supabase init failed:', e);
    supabaseClient = null;
    return false;
  }
}

async function syncFromCloud(silent = false) {
  if (window.__isSavingLayout) return;
  if (!supabaseClient && !initSupabase()) {
    updateHeaderBadges();
    return;
  }
  try {
    const { data, error } = await supabaseClient
      .from('books')
      .select('*')
      .order('id', { ascending: true })
      .range(0, 4999);

    if (error) throw error;
    if (Array.isArray(data)) {
      state.books = data.map((b) => ({
        ...b,
        cabinet_id: normalizeCabId(b.cabinet_id),
        shelf_number: b.shelf_number ? Number(b.shelf_number) : null,
        row_position: b.row_position || (b.cabinet_id ? 'front' : null),
        is_pinned: b.is_pinned === true
      }));
      saveLocalState();
      renderAll();
      if (!silent) showToast(`Синхронизировано из облака: ${state.books.length} кн.`);
    }
  } catch (err) {
    console.error('Cloud fetch error:', err);
    if (!silent) showToast(`Ошибка загрузки из Supabase: ${err.message}`);
  }
}

async function persistLayoutToCloud(list) {
  saveLocalState();
  if (!supabaseClient && !initSupabase()) {
    return { ok: true, localOnly: true };
  }

  window.__isSavingLayout = true;
  try {
    const updates = list.map((b) => ({
      id: b.id,
      cabinet_id: b.cabinet_id || null,
      shelf_number: b.shelf_number || null,
      row_position: b.row_position || null,
      is_pinned: b.is_pinned === true
    }));

    for (let i = 0; i < updates.length; i += 150) {
      const chunk = updates.slice(i, i + 150);
      const { error } = await supabaseClient.from('books').upsert(chunk, { onConflict: 'id' });
      if (error) throw error;
    }
    return { ok: true };
  } catch (err) {
    console.error('Supabase layout save error:', err);
    return { ok: false, error: err.message || 'Ошибка сохранения в облако' };
  } finally {
    setTimeout(() => { window.__isSavingLayout = false; }, 1800);
  }
}

/* -------------------- АЛГОРИТМ ПОЛНОГО ПЕРЕСЧЁТА (v19) -------------------- */

async function runFullReflow(forceReset = true) {
  if (__reflowBusy) return;
  __reflowBusy = true;

  try {
    const list = state.books;
    if (!list.length) {
      showToast('В базе пока нет книг для расстановки.');
      return;
    }

    const pinnedBooks = list.filter((b) => b.is_pinned === true);
    const movableBooks = list.filter((b) => b.is_pinned !== true);

    if (movableBooks.length === 0) {
      showToast(`Все ${list.length} кн. закреплены. Снимите замок хотя бы с части книг.`);
      return;
    }

    if (forceReset) {
      for (const b of movableBooks) {
        b.cabinet_id = null;
        b.shelf_number = null;
        b.row_position = null;
      }
    }

    const slotMap = {};
    const cabGenres = {};

    for (const cab of CABINETS) {
      cabGenres[cab.id] = new Set();
      const rows = getRowNames(cab);
      for (let s = 1; s <= cab.shelves; s++) {
        for (const r of rows) {
          slotMap[`${cab.id}_${s}_${r}`] = 0;
        }
      }
    }

    for (const b of pinnedBooks) {
      const cabId = normalizeCabId(b.cabinet_id);
      if (cabId && b.shelf_number) {
        const row = b.row_position || 'front';
        const key = `${cabId}_${b.shelf_number}_${row}`;
        slotMap[key] = (slotMap[key] || 0) + getBookDims(b).t;
        if (b.genre) cabGenres[cabId].add(b.genre.trim());
      }
    }

    const blocksMap = new Map();
    for (const b of movableBooks) {
      const seriesClean = b.series && String(b.series).trim();
      const key = seriesClean
        ? `SERIES::${(b.genre || '').trim().toLowerCase()}::${seriesClean.toLowerCase()}`
        : `SINGLE::${b.id}`;
      if (!blocksMap.has(key)) blocksMap.set(key, []);
      blocksMap.get(key).push(b);
    }

    const blocks = Array.from(blocksMap.values()).map((grp) => {
      grp.sort((a, b) =>
        (Number(a.volume) || 0) - (Number(b.volume) || 0) ||
        String(a.title || '').localeCompare(String(b.title || ''), 'ru')
      );
      return {
        books: grp,
        genre: (grp[0].genre || 'Современная проза').trim(),
        author: (grp[0].author || '').trim(),
        isChild: grp.some(isChildBook),
        isPocket: grp.every(isPocketOrManga),
        totalThickness: grp.reduce((sum, x) => sum + getBookDims(x).t, 0),
        maxHeight: grp.reduce((m, x) => Math.max(m, getBookDims(x).h), 0),
        maxDepth: grp.reduce((m, x) => Math.max(m, getBookDims(x).d), 0)
      };
    });

    blocks.sort((a, b) => {
      const gr = genreRank(a.genre) - genreRank(b.genre);
      if (gr !== 0) return gr;
      const gCmp = a.genre.localeCompare(b.genre, 'ru');
      if (gCmp !== 0) return gCmp;
      const aCmp = a.author.localeCompare(b.author, 'ru');
      if (aCmp !== 0) return aCmp;
      return b.books.length - a.books.length;
    });

    function getShelfOrder(cab, isChild) {
      const all = Array.from({ length: cab.shelves }, (_, i) => i + 1);
      if (isChild) return all;
      const eye = all.filter((s) => s >= 6 && s <= 8);
      const mid = all.filter((s) => s >= 2 && s <= 5);
      const edges = all.filter((s) => s === 9 || s === 1);
      return [...eye, ...mid, ...edges];
    }

    let placedCount = 0;

    function tryPlaceBlock(block, strictGenre) {
      const candidates = CABINETS.filter((cab) => {
        if (cab.noChildren && block.isChild) return false;
        if (cab.id === 'П1' && !block.isPocket) return false;
        if (block.maxDepth > cab.depth) return false;
        if (strictGenre && cabGenres[cab.id].size > 0 && !cabGenres[cab.id].has(block.genre)) {
          return false;
        }
        return true;
      });

      for (const cab of candidates) {
        const shelfOrder = getShelfOrder(cab, block.isChild);
        const rows = getRowNames(cab);

        for (const shelfNum of shelfOrder) {
          if (block.maxHeight > getShelfMaxHeight(cab, shelfNum)) continue;
          const usableLen = getShelfUsableLength(cab, shelfNum);

          for (const row of rows) {
            const key = `${cab.id}_${shelfNum}_${row}`;
            const used = slotMap[key] || 0;
            if (used + block.totalThickness <= usableLen) {
              for (const book of block.books) {
                book.cabinet_id = cab.id;
                book.shelf_number = shelfNum;
                book.row_position = row;
                placedCount++;
              }
              slotMap[key] = used + block.totalThickness;
              cabGenres[cab.id].add(block.genre);
              return true;
            }
          }
        }
      }
      return false;
    }

    const unplaced = [];
    for (const block of blocks) {
      if (!tryPlaceBlock(block, true)) unplaced.push(block);
    }

    for (const block of unplaced) {
      if (!tryPlaceBlock(block, false)) {
        for (const single of block.books) {
          tryPlaceBlock({
            books: [single],
            genre: block.genre,
            author: block.author,
            isChild: isChildBook(single),
            isPocket: isPocketOrManga(single),
            totalThickness: getBookDims(single).t,
            maxHeight: getBookDims(single).h,
            maxDepth: getBookDims(single).d
          }, false);
        }
      }
    }

    renderAll();
    const res = await persistLayoutToCloud(list);
    if (res.ok) {
      showToast(`Пересчёт ${APP_VERSION} готов: расставлено ${placedCount} из ${movableBooks.length} кн. (закреплено: ${pinnedBooks.length}).`);
    } else {
      showToast(`Расставлено локально (${placedCount} кн.), но ошибка облака: ${res.error}`);
    }
  } finally {
    __reflowBusy = false;
  }
}

/* -------------------- ИИ-АУДИТ И ШЛИФОВКА (v19) -------------------- */

async function aiVerifyAndRefinePlacement() {
  if (__aiBusy) return;
  __aiBusy = true;

  try {
    const list = state.books;
    if (!list.length) {
      showToast('Нет книг для проверки.');
      return;
    }

    const apiKey = (state.settings.geminiKey || localStorage.getItem('gemini_api_key') || '').trim();
    if (!apiKey || state.settings.aiMode === 'off') {
      showToast('ИИ выключен или не задан API-ключ в Настройках.');
      return;
    }

    showToast(`ИИ (${APP_VERSION}) проверяет ${list.length} книг...`, 8000);

    const compactBooks = list.map((b) => ({
      id: b.id,
      t: b.title,
      a: b.author || '',
      g: b.genre || '',
      s: b.series || '',
      cab: b.cabinet_id || 'НЕТ',
      sh: b.shelf_number || 0,
      pin: b.is_pinned === true ? 1 : 0
    }));

    const prompt = `Ты библиотечный аудитор системы П1–П11.
Правила расстановки:
1. Зонирование слева направо:
   - П1 (6 полок, глубина 13.2 см): ТОЛЬКО покетбуки и манга, БЕЗ детских книг.
   - П2–П4: классика русская/зарубежная, поэзия, собрания сочинений.
   - П5–П8: исторические, биографии, научпоп, фантастика.
   - П9–П11: современная проза, фэнтези, детективы.
2. Не смешивать разные жанры в одном шкафу, не разрывать серии.
3. Не трогать книги с pin=1.
4. Используй ТОЛЬКО кириллические названия шкафов: П1, П2, П3, П4, П5, П6, П7, П8, П9, П10, П11.

Найди книги, которые стоят не в своей зоне, вперемешку по жанрам или без места, и верни JSON строго в формате:
{"moves":[{"id":"...","to_cab":"П2","to_shelf":6,"to_row":"front","reason":"..."}]}
Если есть что улучшить — верни до 70 конкретных переносов. Если всё идеально — верни {"moves":[]}.

Каталог:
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
      const errText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errText.slice(0, 120)}`);
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const parsed = JSON.parse(rawText);
    const moves = Array.isArray(parsed.moves) ? parsed.moves : [];

    if (moves.length === 0) {
      showToast(`ИИ-аудит ${APP_VERSION}: проверено ${list.length} кн., нарушений не найдено.`);
      return;
    }

    let applied = 0;
    let rejected = 0;
    const bookById = new Map(list.map((b) => [String(b.id), b]));

    for (const m of moves) {
      const book = bookById.get(String(m.id));
      const cabId = normalizeCabId(m.to_cab || m.cabinet_id);
      const cab = CABINETS.find((c) => c.id === cabId);
      const shelf = Number(m.to_shelf || m.shelf_number);

      if (!book || book.is_pinned === true || !cab || shelf < 1 || shelf > cab.shelves) {
        rejected++;
        continue;
      }

      const dims = getBookDims(book);
      if (cab.noChildren && isChildBook(book)) { rejected++; continue; }
      if (cab.id === 'П1' && !isPocketOrManga(book)) { rejected++; continue; }
      if (dims.d > cab.depth || dims.h > getShelfMaxHeight(cab, shelf)) {
        rejected++;
        continue;
      }

      book.cabinet_id = cab.id;
      book.shelf_number = shelf;
      book.row_position = ['front', 'middle', 'back'].includes(m.to_row) ? m.to_row : 'front';
      applied++;
    }

    renderAll();
    if (applied > 0) {
      await persistLayoutToCloud(list);
    }
    showToast(`ИИ-аудит ${APP_VERSION}: переставлено ${applied} кн. (отклонено по габаритам: ${rejected}).`);
  } catch (err) {
    console.error('AI audit error:', err);
    showToast(`Ошибка ИИ-проверки: ${err.message}`);
  } finally {
    __aiBusy = false;
  }
}

/* -------------------- ОТРИСОВКА ИНТЕРФЕЙСА -------------------- */

function updateHeaderBadges() {
  const isOn = state.settings.aiMode !== 'off' && Boolean(state.settings.geminiKey);
  const aiBadge = document.getElementById('ai-status-badge') || document.querySelector('[data-role="ai-badge"]');
  if (aiBadge) {
    aiBadge.textContent = isOn ? 'ИИ: Вкл' : 'ИИ: Выкл';
  }
  const syncLabel = document.getElementById('sync-status-label');
  if (syncLabel) {
    syncLabel.textContent = supabaseClient
      ? `Облачная база • ${state.books.length} книг (${APP_VERSION})`
      : `Локальная база • ${state.books.length} книг (${APP_VERSION})`;
  }
}

function getCabinetGenreSummary(cabId) {
  const cabBooks = state.books.filter((b) => normalizeCabId(b.cabinet_id) === cabId);
  if (!cabBooks.length) return 'Пусто';
  const counts = {};
  for (const b of cabBooks) {
    const g = (b.genre || 'Разное').trim();
    counts[g] = (counts[g] || 0) + 1;
  }
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

function renderStats() {
  const total = state.books.length;
  const unplaced = state.books.filter((b) => !normalizeCabId(b.cabinet_id) || !b.shelf_number).length;

  let totalCapacityCm = 0;
  let usedCm = 0;
  for (const cab of CABINETS) {
    const rows = getMaxRowsForDepth(cab.depth);
    for (let s = 1; s <= cab.shelves; s++) {
      totalCapacityCm += getShelfUsableLength(cab, s) * rows;
    }
  }
  for (const b of state.books) {
    if (normalizeCabId(b.cabinet_id) && b.shelf_number) {
      usedCm += getBookDims(b).t;
    }
  }
  const fillPct = totalCapacityCm > 0 ? Math.min(100, Math.round((usedCm / totalCapacityCm) * 100)) : 0;

  const elTotal = document.getElementById('stats-total-books');
  const elFill = document.getElementById('stats-fill-percent');
  const elUnplaced = document.getElementById('stats-unplaced-books');

  if (elTotal) elTotal.textContent = String(total);
  if (elFill) elFill.textContent = `${fillPct}%`;
  if (elUnplaced) elUnplaced.textContent = String(unplaced);
}

function renderCabinetStrip() {
  const strip = document.getElementById('cabinet-strip');
  if (!strip) return;

  strip.innerHTML = CABINETS.map((cab) => {
    const count = state.books.filter((b) => normalizeCabId(b.cabinet_id) === cab.id).length;
    const genre = getCabinetGenreSummary(cab.id);
    const active = state.selectedCabinet === cab.id ? 'active' : '';
    return `
      <button type="button" class="cab-pill ${active}" data-cab="${cab.id}" onclick="selectCabinet('${cab.id}')">
        <div class="cab-pill-id">${cab.id}</div>
        <div class="cab-pill-sub">${count} кн. • ${escapeHtml(genre)}</div>
      </button>
    `;
  }).join('');
}

function renderSelectedCabinet() {
  const cab = getCabinetById(state.selectedCabinet);
  const cabBooks = state.books.filter((b) => normalizeCabId(b.cabinet_id) === cab.id);
  const mainGenre = getCabinetGenreSummary(cab.id);

  const titleEl = document.getElementById('cab-detail-title');
  if (titleEl) {
    titleEl.textContent = `${cab.title} • Раздел: ${mainGenre}`;
  }

  const descEl = document.getElementById('cab-detail-desc');
  if (descEl) {
    const heightInfo = `Полка №1: высота без ограничений; полки 2–${cab.shelves}: H1=22.5 / H2=24.5 см.`;
    descEl.textContent = `${cab.shelves} полок • Глубина ${cab.depth} см • Длина ${cab.length} см • ${heightInfo} ${cab.note}`;
  }

  const ruleEl = document.getElementById('cab-numbering-note');
  if (ruleEl) {
    const eyeText = cab.shelves >= 8
      ? 'уровень глаз (полки 6–8)'
      : cab.shelves === 6
        ? 'уровень глаз (полки 4–5)'
        : 'уровень глаз (полка 2)';
    ruleEl.innerHTML = `Нумерация: <strong>1</strong> — самая верхняя полка (без ограничений по высоте), <strong>${cab.shelves}</strong> — нижняя. Акцентная рамка слева обозначает <strong>${eyeText}</strong>. Нажмите на корешок, чтобы переставить или закрепить книгу.`;
  }

  const container = document.getElementById('shelves-container');
  if (!container) return;

  const rows = getRowNames(cab);
  const rowLabels = { front: 'Передний ряд', middle: 'Средний ряд', back: 'Задний ряд' };

  let html = '';
  for (let s = 1; s <= cab.shelves; s++) {
    const isEyeLevel = (cab.shelves >= 8 && s >= 6 && s <= 8) || (cab.shelves === 6 && (s === 4 || s === 5));
    const maxH = getShelfMaxHeight(cab, s);
    const usableLen = getShelfUsableLength(cab, s);
    const shelfBooks = cabBooks.filter((b) => Number(b.shelf_number) === s);

    const hBadge = s === 1 ? 'Высота без ограничений' : `До ${maxH} см`;
    const rBadge = `${rows.length} ${rows.length === 1 ? 'ряд' : 'ряда'} (${cab.depth} см)`;
    const topLabel = s === 1 ? ' (самая верхняя)' : s === cab.shelves ? ' (нижняя)' : '';

    let rowsHtml = '';
    if (shelfBooks.length === 0) {
      rowsHtml = `<div class="empty-shelf-text">Пустая полка</div>`;
    } else {
      for (const r of rows) {
        const rBooks = shelfBooks.filter((b) => (b.row_position || 'front') === r);
        if (rows.length > 1 && rBooks.length === 0) continue;
        const usedLen = rBooks.reduce((sum, b) => sum + getBookDims(b).t, 0).toFixed(1);
        const spines = rBooks.map((b) => {
          const pinIcon = b.is_pinned ? ' [Закреплена]' : '';
          return `
            <button type="button" class="book-spine ${b.is_pinned ? 'pinned' : ''}" onclick="openBookActionModal('${escapeHtml(b.id)}')" title="${escapeHtml(b.author || '')} — ${escapeHtml(b.title)}${pinIcon}">
              <span class="spine-author">${escapeHtml((b.author || '').split(' ')[0] || '')}</span>
              <span class="spine-title">${escapeHtml(b.title || 'Без названия')}</span>
              ${b.is_pinned ? '<span class="spine-pin">•</span>' : ''}
            </button>
          `;
        }).join('');

        rowsHtml += `
          <div class="shelf-row-block">
            ${rows.length > 1 ? `<div class="shelf-row-title">${rowLabels[r]} (${usedLen} / ${usableLen} см)</div>` : ''}
            <div class="spines-strip">${spines}</div>
          </div>
        `;
      }
    }

    html += `
      <div class="shelf-card ${isEyeLevel ? 'eye-level' : ''}">
        <div class="shelf-card-head">
          <strong>Полка №${s}${topLabel}</strong>
          <span class="badge">${hBadge}</span>
          <span class="badge">${rBadge}</span>
        </div>
        ${rowsHtml}
      </div>
    `;
  }

  container.innerHTML = html;
}

function renderShelfSearch(query) {
  const box = document.getElementById('shelf-search-results');
  const q = (query || '').trim().toLowerCase();
  if (!box) return;
  if (!q) {
    box.innerHTML = '';
    box.style.display = 'none';
    return;
  }

  const matches = state.books.filter((b) =>
    (b.title || '').toLowerCase().includes(q) ||
    (b.author || '').toLowerCase().includes(q) ||
    (b.series || '').toLowerCase().includes(q) ||
    (b.genre || '').toLowerCase().includes(q)
  ).slice(0, 20);

  box.style.display = 'block';
  if (!matches.length) {
    box.innerHTML = `<div class="search-empty">Ничего не найдено по запросу «${escapeHtml(query)}»</div>`;
    return;
  }

  box.innerHTML = matches.map((b) => {
    const cab = normalizeCabId(b.cabinet_id);
    const loc = cab && b.shelf_number
      ? `${cab}, полка №${b.shelf_number} (${b.row_position || 'front'})`
      : 'Без места';
    return `
      <div class="search-hit" onclick="jumpToBook('${escapeHtml(b.id)}')">
        <div><strong>${escapeHtml(b.title)}</strong> — ${escapeHtml(b.author || 'Автор не указан')}</div>
        <div class="search-hit-loc">${escapeHtml(loc)} • ${escapeHtml(b.genre || '')}</div>
      </div>
    `;
  }).join('');
}

function renderCatalog() {
  const listEl = document.getElementById('catalog-list');
  if (!listEl) return;

  const q = (document.getElementById('search-input')?.value || '').trim().toLowerCase();
  const genreFilter = (document.getElementById('filter-genre')?.value || '').trim();

  const filtered = state.books.filter((b) => {
    if (genreFilter && (b.genre || '') !== genreFilter) return false;
    if (!q) return true;
    return (
      (b.title || '').toLowerCase().includes(q) ||
      (b.author || '').toLowerCase().includes(q) ||
      (b.series || '').toLowerCase().includes(q)
    );
  });

  listEl.innerHTML = filtered.slice(0, 200).map((b) => {
    const cab = normalizeCabId(b.cabinet_id);
    const loc = cab && b.shelf_number ? `${cab} • полка ${b.shelf_number}` : 'Без места';
    return `
      <div class="catalog-item" onclick="openBookActionModal('${escapeHtml(b.id)}')">
        <div class="catalog-item-main">
          <strong>${escapeHtml(b.title || 'Без названия')}</strong>
          <span>${escapeHtml(b.author || '')}</span>
        </div>
        <div class="catalog-item-meta">
          <span>${escapeHtml(b.genre || 'Без жанра')}</span>
          <span>${escapeHtml(loc)}</span>
        </div>
      </div>
    `;
  }).join('') || '<div class="empty-shelf-text">Книги не найдены</div>';
}

function fillSettingsUI() {
  const aiEl = document.getElementById('set-ai-mode');
  const gemEl = document.getElementById('set-gemini-key');
  const storEl = document.getElementById('set-storage-mode');
  const sbUrlEl = document.getElementById('set-sb-url');
  const sbKeyEl = document.getElementById('set-sb-key');

  if (aiEl) aiEl.value = state.settings.aiMode || 'on';
  if (gemEl) gemEl.value = state.settings.geminiKey || '';
  if (storEl) storEl.value = state.settings.storageMode || 'cloud';
  if (sbUrlEl) sbUrlEl.value = state.settings.supabaseUrl || '';
  if (sbKeyEl) sbKeyEl.value = state.settings.supabaseKey || '';
}

function renderAll() {
  updateHeaderBadges();
  renderStats();
  renderCabinetStrip();
  renderSelectedCabinet();
  renderCatalog();
}

/* -------------------- ДЕЙСТВИЯ ПОЛЬЗОВАТЕЛЯ -------------------- */

function selectCabinet(cabId) {
  const norm = normalizeCabId(cabId);
  if (!norm) return;
  state.selectedCabinet = norm;
  saveLocalState();
  renderCabinetStrip();
  renderSelectedCabinet();
}

function jumpToBook(bookId) {
  const book = state.books.find((b) => String(b.id) === String(bookId));
  if (!book) return;
  const cab = normalizeCabId(book.cabinet_id);
  if (cab) {
    state.selectedCabinet = cab;
    renderCabinetStrip();
    renderSelectedCabinet();
    showToast(`${book.title}: ${cab}, полка №${book.shelf_number || 1}`);
  } else {
    openBookActionModal(bookId);
  }
}

async function openBookActionModal(bookId) {
  const book = state.books.find((b) => String(b.id) === String(bookId));
  if (!book) return;

  const currentLoc = book.cabinet_id ? `${book.cabinet_id}, полка ${book.shelf_number}` : 'Без места';
  const action = prompt(
    `«${book.title}» (${book.author || 'без автора'})\nСейчас: ${currentLoc} | Закреплена: ${book.is_pinned ? 'Да' : 'Нет'}\n\n` +
    `Введите команду:\n` +
    `• 1 — ${book.is_pinned ? 'Снять закрепление' : 'Закрепить на этом месте'}\n` +
    `• П2 6 — переставить в шкаф П2 на полку 6\n` +
    `• 0 — убрать с полки (в «Без места»)`
  );

  if (action === null) return;
  const cmd = action.trim();

  if (cmd === '1') {
    book.is_pinned = !book.is_pinned;
    renderAll();
    await persistLayoutToCloud([book]);
    showToast(book.is_pinned ? 'Книга закреплена на месте.' : 'Закрепление снято.');
    return;
  }

  if (cmd === '0') {
    book.cabinet_id = null;
    book.shelf_number = null;
    book.row_position = null;
    book.is_pinned = false;
    renderAll();
    await persistLayoutToCloud([book]);
    showToast('Книга убрана в раздел «Без места».');
    return;
  }

  const match = cmd.match(/^([ПP]?\d{1,2})\s+(\d{1,2})$/i);
  if (match) {
    const rawCab = match[1].toUpperCase().startsWith('П') || match[1].toUpperCase().startsWith('P')
      ? match[1]
      : `П${match[1]}`;
    const cab = CABINETS.find((c) => c.id === normalizeCabId(rawCab));
    const shelf = Number(match[2]);
    if (!cab || shelf < 1 || shelf > cab.shelves) {
      showToast('Неверный номер шкафа или полки.');
      return;
    }
    book.cabinet_id = cab.id;
    book.shelf_number = shelf;
    book.row_position = 'front';
    book.is_pinned = true;
    state.selectedCabinet = cab.id;
    renderAll();
    await persistLayoutToCloud([book]);
    showToast(`Переставлено и закреплено: ${cab.id}, полка №${shelf}.`);
  }
}

function switchTab(tabId) {
  state.activeTab = tabId;
  document.querySelectorAll('.tab-panel, [data-tab-panel]').forEach((el) => {
    el.style.display = el.id === tabId ? 'block' : 'none';
    el.classList.toggle('active', el.id === tabId);
  });
  document.querySelectorAll('.nav-btn, [data-tab]').forEach((btn) => {
    const target = btn.getAttribute('data-tab');
    btn.classList.toggle('active', target === tabId);
  });
  if (tabId === 'tab-settings') fillSettingsUI();
  if (tabId === 'tab-catalog') renderCatalog();
}

async function saveSettingsFromUI() {
  state.settings.aiMode = document.getElementById('set-ai-mode')?.value || 'on';
  state.settings.geminiKey = (document.getElementById('set-gemini-key')?.value || '').trim();
  state.settings.storageMode = document.getElementById('set-storage-mode')?.value || 'cloud';
  state.settings.supabaseUrl = (document.getElementById('set-sb-url')?.value || '').trim();
  state.settings.supabaseKey = (document.getElementById('set-sb-key')?.value || '').trim();

  saveLocalState();
  initSupabase();
  if (supabaseClient) {
    await syncFromCloud(false);
  } else {
    renderAll();
    showToast('Настройки сохранены локально.');
  }
}

/* -------------------- ПРИВЯЗКА КНОПОК И ЗАПУСК -------------------- */

function bindEvents() {
  document.querySelectorAll('.nav-btn, [data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      if (target) switchTab(target);
    });
  });

  const btnReflow = document.getElementById('btn-reflow') || document.getElementById('btn-recalculate');
  if (btnReflow) btnReflow.onclick = () => runFullReflow(true);

  const btnAi = document.getElementById('btn-ai-verify') || document.getElementById('btn-ai-check');
  if (btnAi) btnAi.onclick = () => aiVerifyAndRefinePlacement();

  document.querySelectorAll('button').forEach((btn) => {
    const txt = (btn.textContent || '').trim();
    if (txt === 'Пересчитать') {
      btn.onclick = () => runFullReflow(true);
    }
    if (txt === 'Проверить через ИИ') {
      btn.onclick = () => aiVerifyAndRefinePlacement();
    }
  });

  const shelfSearchInput =
    document.getElementById('shelf-search-input') ||
    document.querySelector('#tab-shelves input[type="text"], #tab-shelves input[type="search"]');
  if (shelfSearchInput) {
    shelfSearchInput.addEventListener('input', (e) => renderShelfSearch(e.target.value));
  }

  const catalogSearch = document.getElementById('search-input');
  if (catalogSearch) catalogSearch.addEventListener('input', renderCatalog);

  const genreFilter = document.getElementById('filter-genre');
  if (genreFilter) genreFilter.addEventListener('change', renderCatalog);

  const saveSettingsBtn = document.getElementById('btn-save-settings');
  if (saveSettingsBtn) saveSettingsBtn.onclick = saveSettingsFromUI;
}

window.runFullReflow = runFullReflow;
window.recalculateLayout = () => runFullReflow(true);
window.aiVerifyAndRefinePlacement = aiVerifyAndRefinePlacement;
window.verifyWithAI = aiVerifyAndRefinePlacement;
window.selectCabinet = selectCabinet;
window.jumpToBook = jumpToBook;
window.openBookActionModal = openBookActionModal;
window.switchTab = switchTab;
window.saveSettingsFromUI = saveSettingsFromUI;
window.syncFromCloud = syncFromCloud;
window.renderAll = renderAll;
window.renderShelves = renderSelectedCabinet;

document.addEventListener('DOMContentLoaded', async () => {
  loadLocalState();
  bindEvents();
  fillSettingsUI();
  renderAll();
  if (initSupabase()) {
    await syncFromCloud(true);
  }
});
