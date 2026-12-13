// ============================================================================
// ДОМАШНЯЯ БИБЛИОТЕКА — ЯДРО ПРИЛОЖЕНИЯ (П1–П11, 90 ПОЛОК)
// ============================================================================

const CABINET_TEMPLATES = [
  { id: 'П1', name: 'Шкаф П1 (крайний левый)', shelvesCount: 6, depth: 13.2, length: 74.5, h1: 22.5, h2: 24.5, eyeMin: 4, eyeMax: 6, pipeShelf9: false, note: 'Узкий шкаф (13.2 см): заполняется в последнюю очередь узкими книгами (фантастика, манга, покетбуки); детские сюда не ставятся' },
  { id: 'П2', name: 'Шкаф П2 (левая стена)', shelvesCount: 9, depth: 27.0, length: 79.5, h1: 22.3, h2: 25.0, eyeMin: 6, eyeMax: 8, pipeShelf9: false, note: 'Стандартная глубина 27 см' },
  { id: 'П3', name: 'Шкаф П3 (левая стена)', shelvesCount: 9, depth: 41.5, length: 79.5, h1: 22.5, h2: 25.0, eyeMin: 6, eyeMax: 8, pipeShelf9: false, note: 'Глубокий 41.5 см (2 ряда)' },
  { id: 'П4', name: 'Шкаф П4 (левая стена)', shelvesCount: 9, depth: 41.5, length: 79.5, h1: 22.5, h2: 25.0, eyeMin: 6, eyeMax: 8, pipeShelf9: false, note: 'Глубокий 41.5 см (2 ряда)' },
  { id: 'П5', name: 'Шкаф П5 (левый угол)', shelvesCount: 9, depth: 41.5, length: 96.0, h1: 22.0, h2: 24.3, eyeMin: 6, eyeMax: 8, pipeShelf9: false, note: 'Самый широкий глубокий шкаф (96 см)' },
  { id: 'П6', name: 'Шкаф П6 (слева от двери)', shelvesCount: 9, depth: 27.0, length: 70.0, h1: 22.0, h2: 24.8, eyeMin: 6, eyeMax: 8, pipeShelf9: false, note: 'Секция слева от дверного проёма' },
  { id: 'П7', name: 'Шкаф П7 (над дверью)', shelvesCount: 3, depth: 27.0, length: 90.0, h1: 22.0, h2: 24.8, eyeMin: 99, eyeMax: 99, pipeShelf9: false, note: 'Антресоль над дверью (редкие / архив)' },
  { id: 'П8', name: 'Шкаф П8 (угол Г, длинный)', shelvesCount: 9, depth: 27.0, length: 101.0, h1: 22.0, h2: 24.0, eyeMin: 6, eyeMax: 8, pipeShelf9: false, note: 'Длинное плечо углового шкафа' },
  { id: 'П9', name: 'Шкаф П9 (угол Г, короткий)', shelvesCount: 9, depth: 41.0, length: 27.0, h1: 23.0, h2: 25.2, eyeMin: 6, eyeMax: 8, pipeShelf9: true, note: 'Короткое плечо угла; на 9-й полке труба (глубина 27 см)' },
  { id: 'П10', name: 'Шкаф П10 (правая стена)', shelvesCount: 9, depth: 41.0, length: 80.0, h1: 22.0, h2: 24.3, eyeMin: 6, eyeMax: 8, pipeShelf9: true, note: 'Глубокий 41 см; на 9-й полке труба (глубина 27 см)' },
  { id: 'П11', name: 'Шкаф П11 (крайний правый)', shelvesCount: 9, depth: 41.0, length: 80.0, h1: 22.0, h2: 24.3, eyeMin: 6, eyeMax: 8, pipeShelf9: false, note: 'Глубокий 41 см на всех 9 полках' }
];

const DEFAULT_GENRES = [
  'Классика русская',
  'Классика зарубежная',
  'Поэзия и драматургия',
  'Романы',
  'Мелодрамы',
  'Современная проза',
  'Фэнтези',
  'Фантастика',
  'Детективы и триллеры',
  'Приключения',
  'Манга и комиксы',
  'Исторические',
  'Биографии и мемуары',
  'Юридические',
  'Экономика и бизнес',
  'Психология и саморазвитие',
  'Религия и эзотерика',
  'Философия',
  'Медицина и здоровье',
  'Учебники и наука',
  'Иностранные языки и словари',
  'Энциклопедии и справочники',
  'Альбомы фотографий и искусство',
  'Путеводители и путешествия',
  'Кулинария',
  'Хобби (вязание, макраме, бисероплетение)',
  'Автомобили и техника',
  'Детская: для малышей',
  'Детская: сказки',
  'Детская: приключения и рассказы',
  'Детская: раскраски и развивашки'
];

// Благородная палитра корешков (орех, коньяк, шалфей, терракота, латунь, умбра)
const GENRE_COLORS = [
  '#4A3528', '#6B442E', '#526653', '#7D4438', '#5C4E63', '#43545E',
  '#85683E', '#665B50', '#4A5948', '#7A4F47', '#4B4E5C', '#70593D',
  '#5A3E31', '#69533D', '#3F4F44', '#825242', '#524756', '#465259',
  '#7A613B', '#5E5349', '#49574B', '#734A3E', '#4F4A54', '#6E573C',
  '#573D30', '#63523E', '#3D4B43', '#7D5141', '#544857', '#445057', '#755E3A'
];

let state = {
  settings: {
    aiMode: true,
    geminiApiKey: '',
    storageMode: 'local',
    supabaseUrl: '',
    supabaseKey: '',
    twoRowsAlways: true,
    reservePercent: 5,
    eyeLevelMin: 6,
    eyeLevelMax: 8,
    genreOrder: [...DEFAULT_GENRES],
  },
  members: [
    {
      id: 'admin-1',
      name: 'Анастасия',
      avatar: 'А',
      role: 'admin',
      canScan: true,
      canEdit: true,
      canMove: true,
      canConfig: true,
      prioritizeEyeLevel: true
    }
  ],
  activeMemberId: 'admin-1',
  collections: [],
  books: [],
  reviews: {},
  selectedCabinetId: 'П1',
  scanPurpose: 'place',
  lastLookupBook: null,
  batchItems: []
};

const STORAGE_KEY = 'home_library_state_v3';

// ============================================================================
// ИНИЦИАЛИЗАЦИЯ И СОХРАНЕНИЕ
// ============================================================================
function initApp() {
  loadState();
  checkInviteUrlParams();
  ensureQuickSearchUI();
  populateGenreSelects();
  populateCollectionSelect();
  renderTopBar();
  renderCabinetStrip();
  renderActiveCabinet();
  renderCatalog();
  renderCollections();
  renderRecommendations();
  renderSettingsUI();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').then(reg => {
      reg.update().catch(() => {});
    }).catch(() => {});
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('home_library_state_v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      state = {
        ...state,
        ...parsed,
        settings: { ...state.settings, ...(parsed.settings || {}) }
      };
      if (!state.settings.genreOrder || !state.settings.genreOrder.length) {
        state.settings.genreOrder = [...DEFAULT_GENRES];
      }
      state.members.forEach(m => {
        if (!m.avatar || m.avatar.length > 2) {
          m.avatar = (m.name || 'П').trim().charAt(0).toUpperCase();
        }
        if (typeof m.prioritizeEyeLevel !== 'boolean') {
          m.prioritizeEyeLevel = (m.role === 'admin');
        }
      });
    }
  } catch (e) {
    console.error('Ошибка загрузки состояния:', e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    showToast('Внимание: память браузера заполнена, сохраните резервную копию.');
  }
  if (state.settings.storageMode === 'supabase' && state.settings.supabaseUrl && state.settings.supabaseKey) {
    pushToSupabaseDebounced();
  }
}

function checkInviteUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const sbUrl = params.get('sb_url');
  const sbKey = params.get('sb_key');
  const aiKey = params.get('ai_key');
  if (sbUrl && sbKey) {
    state.settings.storageMode = 'supabase';
    state.settings.supabaseUrl = sbUrl;
    state.settings.supabaseKey = sbKey;
    if (aiKey) state.settings.geminiApiKey = aiKey;
    saveState();
    window.history.replaceState({}, document.title, window.location.pathname);
    showToast('Семейная база подключена. Выберите или создайте профиль.');
    syncWithSupabase();
  }
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.style.display = 'block';
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { el.style.display = 'none'; }, 3800);
}

// ============================================================================
// УМНЫЙ БЫСТРЫЙ ПОИСК ПО ВСЕЙ БИБЛИОТЕКЕ (ШКАФ + ПОЛКА + ПЕРЕХОД)
// ============================================================================
function normalizeSearchStr(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[«»"'.,!?;:()\-—–]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function ensureQuickSearchUI() {
  // 1. Встраиваем быструю строку поиска прямо в раздел «Шкафы» (на главном экране!)
  const shelvesTab = document.getElementById('tab-shelves');
  if (shelvesTab && !document.getElementById('global-quick-search-card')) {
    const searchCard = document.createElement('div');
    searchCard.id = 'global-quick-search-card';
    searchCard.className = 'card';
    searchCard.style.cssText = 'margin-bottom: 12px; padding: 12px;';
    searchCard.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <span style="font-weight:700; font-size:13px; color:var(--brown-espresso);">Найти книгу в шкафах</span>
        <span id="quick-search-counter" class="muted" style="font-size:11px;"></span>
      </div>
      <div style="display:flex; gap:6px;">
        <input
          type="search"
          id="global-quick-search-input"
          placeholder="Введите: Пушкин Евгений Онегин, Семёрка, Дюна..."
          oninput="handleGlobalQuickSearch(this.value)"
          style="flex:1; padding:9px 11px; border-radius:8px; border:1px solid var(--border); background:var(--bg); color:var(--brown-espresso); font-size:14px;"
        />
        <button type="button" id="global-quick-search-clear" class="btn btn-sm" style="display:none;" onclick="clearGlobalQuickSearch()">Сброс</button>
      </div>
      <div id="global-quick-search-results" style="margin-top:8px; display:none;"></div>
    `;
    shelvesTab.prepend(searchCard);
  }

  // 2. Гарантируем, что в разделе «Каталог» тоже есть удобная строка поиска
  const catalogTab = document.getElementById('tab-catalog');
  if (catalogTab && !document.getElementById('search-input')) {
    const catSearchWrap = document.createElement('div');
    catSearchWrap.style.cssText = 'margin-bottom: 10px;';
    catSearchWrap.innerHTML = `
      <input
        type="search"
        id="search-input"
        placeholder="Поиск по автору, названию, серии или аннотации..."
        oninput="renderCatalog()"
        style="width:100%; padding:9px 11px; border-radius:8px; border:1px solid var(--border); background:var(--bg); color:var(--brown-espresso); font-size:14px;"
      />
    `;
    catalogTab.prepend(catSearchWrap);
  }
}

function searchBooksByQuery(rawQuery) {
  const normQ = normalizeSearchStr(rawQuery);
  if (!normQ) return [];
  const tokens = normQ.split(' ').filter(Boolean);
  const colMap = Object.fromEntries(state.collections.map(c => [c.id, c]));

  return state.books.filter(b => {
    const colTitle = b.collectionId ? (colMap[b.collectionId]?.title || '') : '';
    const volText = b.volumeNumber ? `том ${b.volumeNumber} т ${b.volumeNumber}` : '';
    const cabText = b.cabinetId ? `${b.cabinetId} полка ${b.shelfNumber}` : '';
    const haystack = normalizeSearchStr(`${b.author} ${b.title} ${colTitle} ${volText} ${b.genre} ${cabText} ${b.annotation || ''}`);
    return tokens.every(tok => haystack.includes(tok));
  });
}

function handleGlobalQuickSearch(val) {
  const resultsBox = document.getElementById('global-quick-search-results');
  const clearBtn = document.getElementById('global-quick-search-clear');
  const counter = document.getElementById('quick-search-counter');
  if (!resultsBox) return;

  const q = (val || '').trim();
  if (!q) {
    resultsBox.style.display = 'none';
    resultsBox.innerHTML = '';
    if (clearBtn) clearBtn.style.display = 'none';
    if (counter) counter.textContent = '';
    return;
  }

  if (clearBtn) clearBtn.style.display = 'inline-flex';
  const matches = searchBooksByQuery(q);
  if (counter) counter.textContent = `Найдено: ${matches.length}`;

  resultsBox.style.display = 'block';
  if (matches.length === 0) {
    resultsBox.innerHTML = `<div class="muted" style="padding:6px 2px; font-size:12px;">Ничего не найдено по запросу «${escapeHtml(q)}». Проверьте написание или загляните в «Каталог».</div>`;
    return;
  }

  const colMap = Object.fromEntries(state.collections.map(c => [c.id, c]));
  resultsBox.innerHTML = matches.slice(0, 15).map(b => {
    const colObj = b.collectionId ? colMap[b.collectionId] : null;
    const seriesBadge = colObj
      ? `<span style="font-size:11px; color:var(--sage);"> • ${escapeHtml(colObj.title)}${b.volumeNumber ? ` (Т.${b.volumeNumber})` : ''}</span>`
      : (b.volumeNumber ? ` <span style="font-size:11px; color:var(--sage);">(Том ${b.volumeNumber})</span>` : '');

    const locText = b.cabinetId
      ? `<b>${b.cabinetId} → Полка №${b.shelfNumber}</b> (${rowLabelRu(b.rowPosition)})`
      : `<span style="color:var(--terracotta);">Отложена (${escapeHtml(b.asideReason || 'вне полок')})</span>`;

    return `
      <div style="padding:8px 10px; background:var(--bg); border:1px solid var(--border); border-radius:8px; margin-bottom:6px; display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <div style="flex:1; min-width:0; cursor:pointer;" onclick="openBookDetailModal('${b.id}')">
          <div style="font-weight:700; font-size:13px; color:var(--brown-espresso);">${escapeHtml(b.title)}${seriesBadge}</div>
          <div class="muted" style="font-size:11px;">${escapeHtml(b.author)} • ${escapeHtml(b.genre)}</div>
          <div style="font-size:12px; color:var(--cognac); margin-top:2px;">Где стоит: ${locText}</div>
        </div>
        ${b.cabinetId ? `<button type="button" class="btn btn-sm" onclick="jumpToBookOnShelf('${b.id}')">Показать</button>` : ''}
      </div>
    `;
  }).join('') + (matches.length > 15 ? `<div class="muted" style="font-size:11px; text-align:center;">Показаны первые 15 из ${matches.length}. Остальные доступны во вкладке «Каталог».</div>` : '');
}

function clearGlobalQuickSearch() {
  const inp = document.getElementById('global-quick-search-input');
  if (inp) inp.value = '';
  handleGlobalQuickSearch('');
}

function jumpToBookOnShelf(bookId) {
  const book = state.books.find(b => b.id === bookId);
  if (!book || !book.cabinetId) return;
  state.selectedCabinetId = book.cabinetId;
  switchTab('shelves');
  setTimeout(() => {
    const spine = document.querySelector(`.book-spine[data-book-id="${book.id}"]`);
    if (spine) {
      spine.scrollIntoView({ behavior: 'smooth', block: 'center' });
      spine.style.outline = '3px solid #D97706';
      spine.style.transform = 'scale(1.04)';
      setTimeout(() => {
        spine.style.outline = '';
        spine.style.transform = '';
      }, 2600);
    }
  }, 80);
}

// ============================================================================
// НАВИГАЦИЯ И ВЕРХНЯЯ ПАНЕЛЬ
// ============================================================================
function switchTab(tabName) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`tab-${tabName}`).classList.add('active');
  document.querySelector(`.nav-btn[data-tab="${tabName}"]`).classList.add('active');

  if (tabName === 'shelves') {
    renderCabinetStrip();
    renderActiveCabinet();
  } else if (tabName === 'catalog') {
    renderCollections();
    renderCatalog();
  } else if (tabName === 'recs') {
    renderRecommendations();
  } else if (tabName === 'settings') {
    renderSettingsUI();
  }
}

function renderTopBar() {
  const aiBtn = document.getElementById('toggle-ai-btn');
  const aiText = document.getElementById('toggle-ai-text');
  const hint = document.getElementById('scanner-mode-hint');
  if (state.settings.aiMode) {
    aiBtn.className = 'mode-pill ai-on';
    if (aiText) aiText.textContent = 'ИИ: Вкл';
    if (hint) hint.textContent = 'Режим Gemini AI: распознаёт стопки книг, собрания сочинений и старые издания';
  } else {
    aiBtn.className = 'mode-pill offline-on';
    if (aiText) aiText.textContent = 'Автономно';
    if (hint) hint.textContent = 'Автономный режим (без ИИ): штрихкод ISBN, локальный OCR и Википедия';
  }

  const member = getActiveMember();
  const mono = (member.avatar && member.avatar.length <= 2)
    ? member.avatar
    : (member.name || 'А').trim().charAt(0).toUpperCase();
  document.getElementById('active-profile-avatar').textContent = mono;
  document.getElementById('active-profile-name').textContent = member.name;
  document.getElementById('form-member-label').textContent = member.name;
  document.getElementById('rec-member-name').textContent = member.name;

  const syncLbl = document.getElementById('sync-status-label');
  syncLbl.textContent = state.settings.storageMode === 'supabase'
    ? `Облачная база семьи • ${state.books.length} книг`
    : `Локально на устройстве • ${state.books.length} книг`;
}

document.getElementById('toggle-ai-btn').addEventListener('click', () => {
  if (!state.settings.aiMode && !state.settings.geminiApiKey) {
    switchTab('settings');
    showToast('Чтобы включить Gemini AI, вставьте API-ключ в настройках. Сейчас активен автономный режим.');
    return;
  }
  state.settings.aiMode = !state.settings.aiMode;
  saveState();
  renderTopBar();
  renderSettingsUI();
  showToast(state.settings.aiMode
    ? 'Включён гибридный режим с Gemini AI'
    : 'Включён автономный офлайн-режим (сетевые запросы к ИИ отключены)');
});

function getActiveMember() {
  return state.members.find(m => m.id === state.activeMemberId) || state.members[0];
}

// ============================================================================
// ГЕНЕРАЦИЯ ВСЕХ 90 ПОЛОК С ТОЧНЫМИ РАЗМЕРАМИ П1–П11
// ============================================================================
function buildAllShelves() {
  const shelves = [];
  const reserveFactor = 1 - (Number(state.settings.reservePercent || 5) / 100);
  const globalEyeMin = Number(state.settings.eyeLevelMin || 6);
  const globalEyeMax = Number(state.settings.eyeLevelMax || 8);

  for (const cab of CABINET_TEMPLATES) {
    for (let sNum = 1; sNum <= cab.shelvesCount; sNum++) {
      const hasPipe = cab.pipeShelf9 && sNum === 9;
      const effectiveDepth = hasPipe ? 27.0 : cab.depth;
      const effectiveLength = +(cab.length * reserveFactor).toFixed(2);
      const edgeLength = Math.min(6.0, effectiveLength * 0.2);
      const centerLength = Math.max(0, +(effectiveLength - edgeLength).toFixed(2));

      let tier = 'high';
      if (cab.id === 'П7') {
        tier = 'high';
      } else if (cab.id === 'П1') {
        if (sNum >= 4 && sNum <= 6) tier = 'eye';
        else tier = 'high';
      } else {
        if (sNum >= globalEyeMin && sNum <= globalEyeMax) tier = 'eye';
        else if (sNum === 9) tier = 'low';
        else tier = 'high';
      }

      const isTripleRow = effectiveDepth >= 41.0;
      const isDoubleRow = !isTripleRow && effectiveDepth >= 26.5; // П2, П6, П7, П8 и полки с трубой (27 см) — до 2 рядов
      const isDeep = isTripleRow || isDoubleRow;
      const rowsCapacity = isTripleRow ? 3 : (isDoubleRow ? 2 : 1);
      const isTopUnlimited = (sNum === 1);
      const initCenter = isTopUnlimited ? effectiveLength : centerLength;
      const initEdge = isTopUnlimited ? 0 : edgeLength;
      shelves.push({
        key: `${cab.id}-${sNum}`,
        cabinetId: cab.id,
        shelfNumber: sNum,
        depth: effectiveDepth,
        rawLength: cab.length,
        usableLength: effectiveLength,
        edgeLength: initEdge,
        centerLength: initCenter,
        h1: isTopUnlimited ? 999 : cab.h1,
        h2: isTopUnlimited ? 999 : cab.h2,
        regularH1: cab.h1,
        regularH2: cab.h2,
        isUnlimitedHeight: isTopUnlimited,
        isDeep,
        isTripleRow,
        rowsCapacity,
        hasPipe,
        tier,
        frontCenterFree: initCenter,
        frontEdgeFree: initEdge,
        middleCenterFree: isTripleRow ? initCenter : 0,
        middleEdgeFree: isTripleRow ? initEdge : 0,
        backCenterFree: isDeep ? initCenter : 0,
        backEdgeFree: isDeep ? initEdge : 0,
        assignedGenre: null
      });
    }
  }
  return shelves;
}

// ============================================================================
// АЛГОРИТМ УМНОЙ РАССТАНОВКИ КНИГ:
// 1. В ОДНОМ ШКАФУ — ОДИН ЖАНР (если не влез в один шкаф -> занимает соседний)
// 2. СОБРАНИЯ СОЧИНЕНИЙ И СЕРИИ («Семёрка» и т.п.) — СТРОГО В ОДНОМ МЕСТЕ ПОДРЯД
// 3. АВТОСШИВАНИЕ МНОГОТОМНИКОВ ПО НАЗВАНИЮ/АВТОРУ, ДАЖЕ ЕСЛИ ЗАЛИТЫ БЕЗ ПАПКИ
// ============================================================================
function getBookPriorityScore(book) {
  let totalRating = 0;
  let ratingCount = 0;
  let hasLike = false;
  let hasWant = false;
  let hasDislike = false;

  const prioritizedMembers = state.members.filter(m => m.prioritizeEyeLevel !== false);
  const effectiveMembers = prioritizedMembers.length > 0 ? prioritizedMembers : state.members;

  for (const m of effectiveMembers) {
    const rev = state.reviews[`${book.id}_${m.id}`];
    if (!rev) continue;
    if (rev.rating > 0) {
      totalRating += Number(rev.rating);
      ratingCount++;
    }
    if (rev.reaction === 'like') hasLike = true;
    if (rev.reaction === 'dislike') hasDislike = true;
    if (rev.status === 'want') hasWant = true;
  }

  const avgRating = ratingCount > 0 ? totalRating / ratingCount : 0;
  let desiredTier = 'high';
  if (hasLike || avgRating >= 8) {
    desiredTier = 'eye';
  } else if (hasWant) {
    desiredTier = 'low';
  } else if (hasDislike) {
    desiredTier = 'high';
  }

  let frontScore = 50;
  if (book.binding === 'beautiful') frontScore += 40;
  if (book.binding === 'worn') frontScore -= 40;
  if (hasLike || avgRating >= 8) frontScore += 30;
  if (book.collectionId) frontScore += 20;

  return { avgRating, hasLike, hasWant, desiredTier, frontScore };
}

function getRemainingShelfSpace(sh) {
  const frontFree = sh.frontCenterFree + sh.frontEdgeFree;
  const allowMulti = state.settings.twoRowsAlways !== false;
  const middleFree = (sh.isTripleRow && allowMulti) ? (sh.middleCenterFree + sh.middleEdgeFree) : 0;
  const backFree = (sh.isDeep && allowMulti) ? (sh.backCenterFree + sh.backEdgeFree) : 0;
  return +(frontFree + middleFree + backFree).toFixed(2);
}

// Определяем ключ неделимой серии/собрания сочинений для каждой книги:
// - Если есть collectionId -> используем его.
// - Если collectionId не задан, но в названии есть «Собрание сочинений», «Том 1..N», «Семёрка» и т.п. -> объединяем автоматически!
function detectImplicitSeriesKey(book, colMap) {
  if (book.collectionId && colMap[book.collectionId]) {
    const colObj = colMap[book.collectionId];
    if (colObj.seriesType === 'publisher') {
      return `pub_col::${book.collectionId}`;
    }
    return `author_col::${normalizeSearchStr(book.author)}::${book.collectionId}`;
  }

  const normTitle = normalizeSearchStr(book.title);
  const normAuthor = normalizeSearchStr(book.author);

  // Специальное правило для собраний сочинений и многотомников без папки (например, «Семёрка», «Собрание сочинений», «Том 1»)
  const cleanBaseTitle = normTitle
    .replace(/\b(собрание сочинений|собр соч|избранные произведения|избранное|в \d+ томах|в \d+ т|том \d+|т \d+|книга \d+|кн \d+|выпуск \d+|вып \d+|часть \d+|ч \d+)\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  const looksLikeMultiVolume = Boolean(book.volumeNumber) ||
    /\b(собрание сочинений|собр соч|в \d+ томах|том \d+|т \d+|семерка|семёрка)\b/i.test(book.title || '');

  if (looksLikeMultiVolume) {
    const seriesRoot = cleanBaseTitle || 'collected_works';
    return `implicit_series::${normAuthor}::${seriesRoot}`;
  }

  return `single::${normAuthor}::${book.id}`;
}

function extractVolumeOrder(book) {
  if (book.volumeNumber && Number(book.volumeNumber) > 0) return Number(book.volumeNumber);
  const m = String(book.title || '').match(/(?:том|т\.|книга|кн\.|выпуск|вып\.|часть|ч\.)\s*(\d+)/i);
  if (m) return Number(m[1]);
  return 0;
}

function isBvlBook(book, colMap) {
  const colTitle = book.collectionId ? (colMap[book.collectionId]?.title || '') : '';
  const hay = normalizeSearchStr(`${colTitle} ${book.title} ${book.annotation || ''}`);
  return /библиотека всемирной литературы|всемирка|бвл/.test(hay);
}

function isClassicOrOldGenre(genre) {
  return [
    'Классика русская',
    'Классика зарубежная',
    'Поэзия и драматургия'
  ].includes(genre);
}

function computePlacement(booksToPlace, applyToBooks = true) {
  const shelves = buildAllShelves();
  const shelfMap = Object.fromEntries(shelves.map(s => [s.key, s]));
  const genreOrder = state.settings.genreOrder || DEFAULT_GENRES;
  const colMap = Object.fromEntries(state.collections.map(c => [c.id, c]));

  // 1. Вручную закреплённые книги (isPinned === true) остаются на своих местах
  const pinnedBooks = booksToPlace.filter(b => b.isPinned && b.cabinetId && b.shelfNumber);
  const autoBooks = booksToPlace.filter(b => !(b.isPinned && b.cabinetId && b.shelfNumber));

  for (const b of pinnedBooks) {
    const sh = shelfMap[`${b.cabinetId}-${b.shelfNumber}`];
    if (sh) {
      b.asideReason = null;
      const r = (b.rowPosition === 'back' || b.rowPosition === 'middle') ? b.rowPosition : 'front';
      occupyShelfSpace(sh, b, r);
    }
  }

  // Вспомогательная сортировка книг внутри одного раздела
  const sortBooksNaturally = (list) => {
    return [...list].sort((a, b) => {
      const gA = genreOrder.indexOf(a.genre);
      const gB = genreOrder.indexOf(b.genre);
      const idxA = gA === -1 ? 999 : gA;
      const idxB = gB === -1 ? 999 : gB;
      if (idxA !== idxB) return idxA - idxB;

      const colObjA = a.collectionId ? colMap[a.collectionId] : null;
      const colObjB = b.collectionId ? colMap[b.collectionId] : null;
      const isPubA = colObjA && colObjA.seriesType === 'publisher';
      const isPubB = colObjB && colObjB.seriesType === 'publisher';

      if (isPubA !== isPubB) return isPubA ? 1 : -1;
      if (isPubA && isPubB) {
        const serCmp = (colObjA.title || '').localeCompare(colObjB.title || '', 'ru');
        if (serCmp !== 0) return serCmp;
        const vA = extractVolumeOrder(a);
        const vB = extractVolumeOrder(b);
        if (vA !== vB) return vA - vB;
        return (a.author || '').localeCompare(b.author || '', 'ru');
      }

      const authCmp = (a.author || '').localeCompare(b.author || '', 'ru');
      if (authCmp !== 0) return authCmp;

      const keyA = detectImplicitSeriesKey(a, colMap);
      const keyB = detectImplicitSeriesKey(b, colMap);
      const isSeriesA = !keyA.startsWith('single::');
      const isSeriesB = !keyB.startsWith('single::');
      if (isSeriesA !== isSeriesB) return isSeriesA ? -1 : 1;
      if (keyA !== keyB) return keyA.localeCompare(keyB, 'ru');

      const vA = extractVolumeOrder(a);
      const vB = extractVolumeOrder(b);
      if (vA !== vB) return vA - vB;

      return (a.title || '').localeCompare(b.title || '', 'ru');
    });
  };

  // Выделяем книги «Библиотеки всемирной литературы» (БВЛ / «Всемирка») в отдельный единый блок
  const bvlBooks = sortBooksNaturally(autoBooks.filter(b => isBvlBook(b, colMap)));
  const regularAutoBooks = sortBooksNaturally(autoBooks.filter(b => !isBvlBook(b, colMap)));

  // Группируем остальные книги по жанрам
  const booksByGenre = [];
  const genreMap = new Map();
  for (const b of regularAutoBooks) {
    const g = b.genre || 'Современная проза';
    if (!genreMap.has(g)) {
      genreMap.set(g, []);
      booksByGenre.push({ genre: g, items: genreMap.get(g) });
    }
    genreMap.get(g).push(b);
  }

  const cabinetIds = CABINET_TEMPLATES.map(c => c.id);
  const shelvesByCabinet = {};
  for (const cabId of cabinetIds) {
    shelvesByCabinet[cabId] = shelves.filter(s => s.cabinetId === cabId);
  }

  // Функция размещения группы книг на целевых полках с учётом всех физических правил и красоты переплётов
  function placeClusterOnShelves(items, rawTargetShelves, rawFallbackShelves, keepStrictlyContiguous = false) {
    const hasChildBook = items.some(b => isChildGenre(b.genre));
    const targetShelves = hasChildBook ? rawTargetShelves.filter(s => s.cabinetId !== 'П1') : rawTargetShelves;
    const allFallbackShelves = hasChildBook ? rawFallbackShelves.filter(s => s.cabinetId !== 'П1') : rawFallbackShelves;
    const authorUnits = [];
    const unitMap = new Map();
    for (const book of items) {
      const unitKey = keepStrictlyContiguous ? `bvl_item::${book.id}` : detectImplicitSeriesKey(book, colMap);
      if (!unitMap.has(unitKey)) {
        unitMap.set(unitKey, []);
        authorUnits.push(unitMap.get(unitKey));
      }
      unitMap.get(unitKey).push(book);
    }

    // Высокие книги (> 24 см, в т.ч. высокие детские) идут первыми, чтобы занять 1-е (верхние) полки;
    // затем идут многотомные собрания сочинений
    const sortedUnits = keepStrictlyContiguous
      ? authorUnits
      : [...authorUnits].sort((uA, uB) => {
          const tallA = uA.some(b => (Number(b.height) || 21.0) > 24.0) ? 0 : 1;
          const tallB = uB.some(b => (Number(b.height) || 21.0) > 24.0) ? 0 : 1;
          if (tallA !== tallB) return tallA - tallB;

          const isMultiA = uA.length > 1 ? 0 : 1;
          const isMultiB = uB.length > 1 ? 0 : 1;
          if (isMultiA !== isMultiB) return isMultiA - isMultiB;
          return 0;
        });

    const localPlacements = [];
    const localUnplaced = [];

    for (const unitBooks of sortedUnits) {
      if (!keepStrictlyContiguous) {
        unitBooks.sort((a, b) => extractVolumeOrder(a) - extractVolumeOrder(b));
      }

      let unitTier = 'high';
      let unitNeedsTopShelf = false;
      let unitTotalThickness = 0;
      let unitMaxWidth = 0;
      let unitMaxHeight = 0;

      for (const b of unitBooks) {
        const sc = getBookPriorityScore(b);
        if (sc.desiredTier === 'eye') unitTier = 'eye';
        else if (sc.desiredTier === 'low' && unitTier !== 'eye') unitTier = 'low';
        const h = Number(b.height) || 21.0;
        const w = Number(b.width) || 14.0;
        const t = Number(b.thickness) || 2.5;
        if (h > 24.0) unitNeedsTopShelf = true;
        unitTotalThickness += t;
        if (w > unitMaxWidth) unitMaxWidth = w;
        if (h > unitMaxHeight) unitMaxHeight = h;
      }

      const rankShelf = (sh) => {
        let score = 0;
        const rem = getRemainingShelfSpace(sh);

        if (unitBooks.length > 1 && rem >= unitTotalThickness && sh.depth >= unitMaxWidth && sh.h2 >= unitMaxHeight) {
          score += 500;
        }

        if (unitNeedsTopShelf) {
          if (sh.isUnlimitedHeight) score += 700;
        } else {
          if (sh.tier === unitTier) score += 120;
          else if (unitTier === 'eye' && (sh.shelfNumber >= 5 && sh.shelfNumber <= 8)) score += 70;
          else if (unitTier === 'low' && sh.shelfNumber >= 7) score += 50;
          if (sh.isUnlimitedHeight) score -= 25;
        }

        if (sh.depth <= 13.5 && unitMaxWidth <= 13.2) score += 80;
        score -= sh.shelfNumber * 0.5;
        return score;
      };

      const orderedTargets = keepStrictlyContiguous
        ? [...targetShelves]
        : [...targetShelves].sort((a, b) => rankShelf(b) - rankShelf(a));
      const orderedFallbacks = [...allFallbackShelves]
        .filter(s => !targetShelves.includes(s))
        .sort((a, b) => rankShelf(b) - rankShelf(a));

      let dedicatedShelfForSeries = null;
      let dedicatedRowForSeries = null;

      if (unitBooks.length > 1) {
        for (const sh of [...orderedTargets, ...orderedFallbacks]) {
          if (sh.depth < unitMaxWidth || sh.h2 < unitMaxHeight) continue;
          const frontFree = sh.frontCenterFree + sh.frontEdgeFree;
          const middleFree = (sh.isTripleRow && state.settings.twoRowsAlways !== false) ? (sh.middleCenterFree + sh.middleEdgeFree) : 0;
          const backFree = (sh.isDeep && state.settings.twoRowsAlways !== false) ? (sh.backCenterFree + sh.backEdgeFree) : 0;

          if (frontFree >= unitTotalThickness) {
            dedicatedShelfForSeries = sh;
            dedicatedRowForSeries = 'front';
            break;
          }
          if (middleFree >= unitTotalThickness) {
            dedicatedShelfForSeries = sh;
            dedicatedRowForSeries = 'middle';
            break;
          }
          if (backFree >= unitTotalThickness) {
            dedicatedShelfForSeries = sh;
            dedicatedRowForSeries = 'back';
            break;
          }
          if (frontFree + middleFree + backFree >= unitTotalThickness && !dedicatedShelfForSeries) {
            dedicatedShelfForSeries = sh;
            dedicatedRowForSeries = null;
          }
        }
      }

      let orderedSeriesChain = null;
      if (unitBooks.length > 1 && !dedicatedShelfForSeries && orderedTargets.length > 0) {
        const primaryCab = orderedTargets[0].cabinetId;
        const sameCabShelves = [...orderedTargets]
          .filter(s => s.cabinetId === primaryCab && s.depth >= unitMaxWidth && s.h2 >= unitMaxHeight)
          .sort((a, b) => a.shelfNumber - b.shelfNumber);
        const otherCabShelves = [...orderedTargets, ...orderedFallbacks]
          .filter(s => s.cabinetId !== primaryCab && s.depth >= unitMaxWidth && s.h2 >= unitMaxHeight);
        orderedSeriesChain = [...sameCabShelves, ...otherCabShelves];
      }

      for (const book of unitBooks) {
        const h = Number(book.height) || 21.0;
        const w = Number(book.width) || 14.0;
        const t = Number(book.thickness) || 2.5;
        const meta = getBookPriorityScore(book);

        const searchList = dedicatedShelfForSeries
          ? [dedicatedShelfForSeries, ...orderedTargets.filter(s => s !== dedicatedShelfForSeries), ...orderedFallbacks]
          : (orderedSeriesChain || [...orderedTargets, ...orderedFallbacks]);

        let placed = false;
        for (const sh of searchList) {
          if (w > sh.depth || h > sh.h2) continue;

          // Выбор ряда с учётом пожелания:
          // - Красивые переплёты ("beautiful") — строго на передний план ('front')
          // - Потрёпанные ("worn") — назад ('back')
          // - Обычные — в передний, средний или задний ряд в зависимости от вместимости (1 / 2 / 3 ряда)
          const allowMulti = state.settings.twoRowsAlways !== false;
          let rowsToTry = ['front'];

          if (allowMulti && sh.isTripleRow) {
            if (book.binding === 'beautiful' || unitBooks.length > 1 || keepStrictlyContiguous) {
              rowsToTry = ['front', 'middle', 'back'];
            } else if (book.binding === 'worn' || meta.frontScore < 45) {
              rowsToTry = ['back', 'middle', 'front'];
            } else {
              rowsToTry = ['front', 'middle', 'back'];
            }
          } else if (allowMulti && sh.isDeep) {
            if (book.binding === 'beautiful' || unitBooks.length > 1 || keepStrictlyContiguous) {
              rowsToTry = ['front', 'back'];
            } else if (book.binding === 'worn' || meta.frontScore < 45) {
              rowsToTry = ['back', 'front'];
            } else {
              rowsToTry = ['front', 'back'];
            }
          }

          if (dedicatedShelfForSeries && sh === dedicatedShelfForSeries && dedicatedRowForSeries) {
            rowsToTry = [dedicatedRowForSeries, ...rowsToTry.filter(r => r !== dedicatedRowForSeries)];
          }

          for (const row of rowsToTry) {
            if (tryFitStanding(sh, h, t, row)) {
              placed = { cabinetId: sh.cabinetId, shelfNumber: sh.shelfNumber, rowPosition: row };
              break;
            }
          }
          if (placed) break;
        }

        if (placed) {
          localPlacements.push({ book, ...placed });
          if (applyToBooks) {
            book.cabinetId = placed.cabinetId;
            book.shelfNumber = placed.shelfNumber;
            book.rowPosition = placed.rowPosition;
            book.asideReason = null;
          }
        } else {
          const reason = `Не хватило свободной длины/глубины на полках под габариты ${h}×${w} см`;
          localUnplaced.push({ book, reason });
          if (applyToBooks) {
            book.cabinetId = null;
            book.shelfNumber = null;
            book.rowPosition = 'aside';
            book.asideReason = reason;
          }
        }
      }
    }

    return { localPlacements, localUnplaced };
  }

  const placements = [];
  const unplaced = [];

  const isChildGenre = (gName) => String(gName || '').toLowerCase().includes('детск');

  // Вспомогательная функция выбора шкафов:
  // Правило: В ОДНОМ ШКАФУ — ОДИН ЖАНР (если не помещается в один шкаф, занимает соседние полки/шкафы того же раздела).
  // Детские книги в шкаф П1 не ставятся.
  function allocateCabinetsForGroup(groupGenre, items, preferredCabIds, allowSingleCabSharing = false) {
    const isChildGroup = isChildGenre(groupGenre);
    const totalThickness = items.reduce((sum, b) => sum + (Number(b.thickness) || 2.5), 0);
    const minBookWidth = Math.min(...items.map(b => Number(b.width) || 14.0));
    const maxBookWidth = Math.max(...items.map(b => Number(b.width) || 14.0));

    // Шкаф П1 заполняется строго в последнюю очередь на отдельном шаге (туда не попадают детские книги и широкие издания)
    const allowP1Here = preferredCabIds.includes('П1') && !isChildGroup;
    const basePool = allowP1Here ? cabinetIds : cabinetIds.filter(id => id !== 'П1');
    const filteredPrefs = allowP1Here ? preferredCabIds : preferredCabIds.filter(id => id !== 'П1');
    const orderedCabIds = [
      ...filteredPrefs,
      ...basePool.filter(id => !filteredPrefs.includes(id))
    ];

    const cabinetStats = orderedCabIds.map((cabId) => {
      const cabIdx = cabinetIds.indexOf(cabId);
      const cabShelves = shelvesByCabinet[cabId].filter(s => s.depth >= minBookWidth && getRemainingShelfSpace(s) > 5);
      const cleanShelves = cabShelves.filter(s => !s.assignedGenre || s.assignedGenre === groupGenre);
      const cleanCap = cleanShelves.reduce((sum, s) => sum + getRemainingShelfSpace(s), 0);
      const usedByOtherGenre = shelvesByCabinet[cabId].some(s => s.assignedGenre !== null && s.assignedGenre !== groupGenre);
      const cabDepth = CABINET_TEMPLATES[cabIdx].depth;
      const isPreferred = preferredCabIds.includes(cabId);
      return { cabId, cabIdx, cabDepth, cabShelves, cleanShelves, cleanCap, usedByOtherGenre, isPreferred };
    }).filter(c => c.cleanCap > 5 && c.cabDepth >= minBookWidth);

    const purePref = cabinetStats.filter(c => !c.usedByOtherGenre && c.isPreferred);
    const pureOther = cabinetStats.filter(c => !c.usedByOtherGenre && !c.isPreferred);
    const pureCabs = [...purePref, ...pureOther];
    const fallbackCabs = cabinetStats.filter(c => c.usedByOtherGenre);

    let chosenShelves = [];

    if (pureCabs.length > 0) {
      const singleFitCab = !allowSingleCabSharing
        ? (pureCabs.find(c => c.cleanCap >= totalThickness * 1.03 && c.cabDepth >= maxBookWidth) ||
           pureCabs.find(c => c.cleanCap >= totalThickness * 1.03))
        : null;

      if (singleFitCab) {
        chosenShelves = [...singleFitCab.cleanShelves];
      } else {
        let cap = 0;
        for (const c of pureCabs) {
          chosenShelves.push(...c.cleanShelves);
          cap += c.cleanCap;
          if (!allowSingleCabSharing && cap >= totalThickness * 1.03) break;
        }
      }
    }

    for (const c of fallbackCabs) {
      chosenShelves.push(...c.cleanShelves);
    }

    return isChildGroup ? chosenShelves.filter(s => s.cabinetId !== 'П1') : chosenShelves;
  }

  // ШАГ B: «Библиотека всемирной литературы» (БВЛ / Всемирка) — вся в одном месте подряд в левой классической части (П2–П5)
  if (bvlBooks.length > 0) {
    const bvlTargetShelves = allocateCabinetsForGroup('БВЛ (Всемирка)', bvlBooks, ['П5', 'П2', 'П3', 'П4'], false);
    const fallbackShelves = shelves.filter(s => getRemainingShelfSpace(s) > 10);
    const { localPlacements, localUnplaced } = placeClusterOnShelves(bvlBooks, bvlTargetShelves, fallbackShelves, true);
    placements.push(...localPlacements);
    unplaced.push(...localUnplaced);
    for (const p of localPlacements) {
      const sh = shelfMap[`${p.cabinetId}-${p.shelfNumber}`];
      if (sh && !sh.assignedGenre) sh.assignedGenre = 'БВЛ (Всемирка)';
    }
  }

  // ШАГ C: Русская классика — строго в самые большие глубокие шкафы П3 и П4 (далее П5, П2)
  const ruClassicIdx = booksByGenre.findIndex(g => g.genre === 'Классика русская');
  if (ruClassicIdx !== -1) {
    const ruGroup = booksByGenre.splice(ruClassicIdx, 1)[0];
    const ruShelves = allocateCabinetsForGroup(ruGroup.genre, ruGroup.items, ['П3', 'П4', 'П5', 'П2'], false);
    const fallbackShelves = shelves.filter(s => getRemainingShelfSpace(s) > 10);
    const { localPlacements, localUnplaced } = placeClusterOnShelves(ruGroup.items, ruShelves, fallbackShelves, false);
    placements.push(...localPlacements);
    unplaced.push(...localUnplaced);
    for (const p of localPlacements) {
      const sh = shelfMap[`${p.cabinetId}-${p.shelfNumber}`];
      if (sh && !sh.assignedGenre) sh.assignedGenre = ruGroup.genre;
    }
  }

  // ШАГ D: Остальная классика и поэзия — левая часть комнаты (П2, П5, П4, П3)
  const leftClassicalGroups = [];
  const rightModernGroups = [];
  for (const g of booksByGenre) {
    if (isClassicOrOldGenre(g.genre)) leftClassicalGroups.push(g);
    else rightModernGroups.push(g);
  }

  for (const group of leftClassicalGroups) {
    const isTinyRare = group.items.length <= 3;
    const targetShelves = allocateCabinetsForGroup(group.genre, group.items, ['П2', 'П5', 'П4', 'П3'], isTinyRare);
    const fallbackShelves = shelves.filter(s => getRemainingShelfSpace(s) > 10);
    const { localPlacements, localUnplaced } = placeClusterOnShelves(group.items, targetShelves, fallbackShelves, false);
    placements.push(...localPlacements);
    unplaced.push(...localUnplaced);
    for (const p of localPlacements) {
      const sh = shelfMap[`${p.cabinetId}-${p.shelfNumber}`];
      if (sh && !sh.assignedGenre) sh.assignedGenre = group.genre;
    }
  }

  // ШАГ E: Детские книги — единым блоком подряд (чтобы всё детское было в одном месте, не в П1);
  // затем остальные жанры (современная проза, фэнтези, фантастика и др.) — каждый жанр в свой шкаф без смешивания.
  const childGroups = rightModernGroups.filter(g => isChildGenre(g.genre));
  const nonChildRight = rightModernGroups.filter(g => !isChildGenre(g.genre));
  const majorRight = nonChildRight.filter(g => g.items.length > 3);
  const minorRight = nonChildRight.filter(g => g.items.length <= 3);

  for (const group of [...childGroups, ...majorRight, ...minorRight]) {
    const isTinyRare = group.items.length <= 3;
    const isChild = isChildGenre(group.genre);
    const rightPrefs = isChild
      ? ['П2', 'П3', 'П4', 'П6', 'П8', 'П10', 'П11', 'П9', 'П7']
      : ((group.genre === 'Энциклопедии и справочники' || group.genre === 'Альбомы фотографий и искусство')
          ? ['П7', 'П10', 'П11', 'П8', 'П6', 'П9']
          : ['П6', 'П8', 'П10', 'П11', 'П9', 'П7']);
    const targetShelves = allocateCabinetsForGroup(group.genre, group.items, rightPrefs, isTinyRare);
    const fallbackShelves = shelves.filter(s => s.cabinetId !== 'П1' && getRemainingShelfSpace(s) > 10);
    const { localPlacements, localUnplaced } = placeClusterOnShelves(group.items, targetShelves, fallbackShelves, false);
    placements.push(...localPlacements);
    unplaced.push(...localUnplaced);
    for (const p of localPlacements) {
      const sh = shelfMap[`${p.cabinetId}-${p.shelfNumber}`];
      if (sh && !sh.assignedGenre) sh.assignedGenre = group.genre;
    }
  }

  // ШАГ F (В ПОСЛЕДНЮЮ ОЧЕРЕДЬ): Узкий шкаф П1 (крайний левый, глубина 13.2 см, 1 ряд).
  // Сюда попадают в последнюю очередь узкие недетские издания (ширина <= 13.2 см): фантастика, манга, покетбуки, детективы.
  const p1PreferredGenres = ['Фантастика', 'Манга и комиксы', 'Фэнтези', 'Детективы и триллеры', 'Приключения', 'Современная проза', 'Романы'];
  const p1EligibleBooks = unplaced
    .map(u => u.book)
    .filter(b => !isChildGenre(b.genre) && (Number(b.width) || 14.0) <= 13.2)
    .sort((a, b) => {
      const idxA = p1PreferredGenres.indexOf(a.genre);
      const idxB = p1PreferredGenres.indexOf(b.genre);
      const rankA = idxA === -1 ? 99 : idxA;
      const rankB = idxB === -1 ? 99 : idxB;
      if (rankA !== rankB) return rankA - rankB;
      return (a.author || '').localeCompare(b.author || '', 'ru');
    });

  if (p1EligibleBooks.length > 0) {
    const p1Shelves = shelvesByCabinet['П1'].filter(s => getRemainingShelfSpace(s) > 2);
    const { localPlacements } = placeClusterOnShelves(p1EligibleBooks, p1Shelves, [], false);
    if (localPlacements.length > 0) {
      const placedIds = new Set(localPlacements.map(p => p.book.id));
      for (let i = unplaced.length - 1; i >= 0; i--) {
        if (placedIds.has(unplaced[i].book.id)) {
          unplaced.splice(i, 1);
        }
      }
      placements.push(...localPlacements);
      for (const p of localPlacements) {
        const sh = shelfMap[`${p.cabinetId}-${p.shelfNumber}`];
        if (sh && !sh.assignedGenre) sh.assignedGenre = p.book.genre;
      }
    }
  }

  return { shelves, placements, unplaced };
}

function tryFitStanding(shelf, height, thickness, row) {
  const r = (row === 'back' || row === 'middle') ? row : 'front';
  const centerKey = r === 'front' ? 'frontCenterFree' : (r === 'middle' ? 'middleCenterFree' : 'backCenterFree');
  const edgeKey = r === 'front' ? 'frontEdgeFree' : (r === 'middle' ? 'middleEdgeFree' : 'backEdgeFree');

  if (height <= shelf.h1) {
    if (shelf[edgeKey] >= thickness) {
      shelf[edgeKey] = +(shelf[edgeKey] - thickness).toFixed(2);
      return true;
    }
    if (shelf[centerKey] >= thickness) {
      shelf[centerKey] = +(shelf[centerKey] - thickness).toFixed(2);
      return true;
    }
    return false;
  }

  if (height <= shelf.h2) {
    if (shelf[centerKey] >= thickness) {
      shelf[centerKey] = +(shelf[centerKey] - thickness).toFixed(2);
      return true;
    }
  }
  return false;
}

function occupyShelfSpace(shelf, book, row) {
  const h = Number(book.height) || 21.0;
  const t = Number(book.thickness) || 2.5;
  const r = (row === 'back' || row === 'middle') ? row : 'front';
  tryFitStanding(shelf, h, t, r);
}

function runFullReflow(showShiftPlanModal = false) {
  const beforeMap = {};
  for (const b of state.books) {
    if (b.cabinetId && b.shelfNumber) {
      beforeMap[b.id] = `${b.cabinetId} → полка ${b.shelfNumber} (${rowLabelRu(b.rowPosition)})`;
    }
  }

  const result = computePlacement(state.books, true);
  saveState();
  renderCabinetStrip();
  renderActiveCabinet();
  renderCatalog();
  renderTopBar();

  const shifts = [];
  for (const b of state.books) {
    const oldLoc = beforeMap[b.id];
    const newLoc = b.cabinetId ? `${b.cabinetId} → полка ${b.shelfNumber} (${rowLabelRu(b.rowPosition)})` : null;
    if (oldLoc !== newLoc && newLoc) {
      shifts.push({
        book: b,
        from: oldLoc || 'Без места',
        to: newLoc
      });
    }
  }

  if (showShiftPlanModal) {
    if (state.books.length === 0) {
      showToast('В базе пока нет книг для распределения.');
    } else if (shifts.length === 0) {
      showToast(`Проверено книг: ${state.books.length}. Все стоят по жанрам и сериям, сдвигать ничего не нужно.`);
    } else {
      openShiftPlanModal(shifts);
    }
  }
  return { result, shifts };
}

function openShiftPlanModal(shifts) {
  const grouped = {};
  for (const s of shifts) {
    const key = `${s.book.genre}: ${s.from} → ${s.to}`;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(s.book.title);
  }

  const itemsHtml = Object.entries(grouped).map(([route, titles]) => `
    <div style="padding:10px; background:var(--bg); border:1px solid var(--border); border-radius:8px; margin-bottom:8px;">
      <div style="font-weight:700; color:var(--cognac); font-size:13px;">${escapeHtml(route)}</div>
      <div class="muted" style="margin-top:4px;">Книг к переносу: <b>${titles.length}</b> (${titles.slice(0, 4).map(escapeHtml).join(', ')}${titles.length > 4 ? '...' : ''})</div>
    </div>
  `).join('');

  openModal(`
    <div class="card-header">
      <div class="card-title">План перераспределения (${shifts.length} кн.)</div>
      <button class="btn btn-sm" onclick="closeModal()">Закрыть</button>
    </div>
    <p class="muted" style="margin-bottom:12px;">Книги перераспределены по шкафам (1 шкаф = 1 жанр) и собраниям сочинений:</p>
    ${itemsHtml}
    <button class="btn btn-primary btn-block" onclick="closeModal()">Готово</button>
  `);
}

// ============================================================================
// СКАНЕР КНИГ: РЕЖИМ GEMINI AI И АВТОНОМНЫЙ РЕЖИМ
// ============================================================================
function setScanPurpose(purpose) {
  state.scanPurpose = purpose;
  document.getElementById('scan-mode-place').classList.toggle('active', purpose === 'place');
  document.getElementById('scan-mode-info').classList.toggle('active', purpose === 'info');
  document.getElementById('book-form').style.display = (purpose === 'place' && state.batchItems.length === 0) ? 'block' : 'none';
  if (purpose === 'info') {
    document.getElementById('batch-stack-container').style.display = 'none';
  }
  document.getElementById('lookup-only-result').style.display = 'none';
  document.getElementById('scanner-card-title').textContent = purpose === 'place'
    ? 'Сфотографируйте одну книгу или стопку книг'
    : 'Сфотографируйте книгу, чтобы узнать аннотацию и жанр';
}

async function handleImageUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const progress = document.getElementById('scan-progress');
  const preview = document.getElementById('cover-preview');

  const base64DataUrl = await fileToCompressedDataUrl(file, 1400, 0.85);
  preview.src = base64DataUrl;
  preview.style.display = 'block';

  if (state.settings.aiMode) {
    if (!state.settings.geminiApiKey) {
      progress.textContent = 'Укажите бесплатный ключ Gemini API в разделе «Настройки» или переключитесь в автономный режим.';
      return;
    }
    progress.textContent = 'Gemini AI анализирует снимок, определяет книги и собрания сочинений...';
    try {
      const booksList = await recognizeStackWithGemini(base64DataUrl);
      if (booksList.length > 1 && state.scanPurpose === 'place') {
        openBatchStackReview(booksList);
        progress.textContent = `В стопке распознано книг: ${booksList.length}. Проверьте отметки ниже.`;
      } else if (booksList.length >= 1) {
        applyRecognizedBook(booksList[0], base64DataUrl);
        progress.textContent = 'Книга успешно распознана.';
      } else {
        progress.textContent = 'Не удалось разобрать названия на снимке. Попробуйте сфотографировать ближе.';
      }
    } catch (err) {
      console.error(err);
      progress.textContent = 'Ошибка Gemini AI: ' + (err.message || 'проверьте ключ или подключение');
    }
  } else {
    progress.textContent = 'Автономный режим: распознаём текст с обложки (OCR) и ищем в каталогах...';
    try {
      const bookInfo = await recognizeAutonomousOCR(base64DataUrl);
      applyRecognizedBook(bookInfo, base64DataUrl);
      progress.textContent = 'Распознано в автономном режиме. Проверьте поля ниже.';
    } catch (err) {
      console.error(err);
      progress.textContent = 'Не удалось автоматически прочитать обложку. Введите название вручную.';
    }
  }
  event.target.value = '';
}

function fileToCompressedDataUrl(file, maxDim, quality) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

async function recognizeStackWithGemini(dataUrl) {
  const base64 = dataUrl.split(',')[1];
  const genresList = state.settings.genreOrder.join(', ');
  const existingFolders = state.collections.map(c => `${c.title} (${c.seriesType === 'publisher' ? 'издательская серия' : 'собрание автора'})`).join('; ');
  const prompt = `Ты — опытный библиотекарь домашней библиотеки. На фотографии может быть ОДНА книга или СТОПКА из нескольких книг (корешками или обложками).
Распознай КАЖДУЮ книгу на фото (сверху вниз или слева направо).

КРИТИЧЕСКИ ВАЖНО — по внешнему виду обложки/корешка, оформлению переплёта, логотипам издательства и надписям различай ДВА РАЗНЫХ ТИПА многотомников:
1. "author" — СОБРАНИЕ СОЧИНЕНИЙ АВТОРА: многотомник произведений ОДНОГО автора (например, «Собрание сочинений А.П. Чехова в 12 томах», «Семёрка» в 7 томах, «Собрание сочинений Ф.М. Достоевского»). Все тома принадлежат одному автору.
2. "publisher" — ИЗДАТЕЛЬСКАЯ / ТЕМАТИЧЕСКАЯ СЕРИЯ: серия книг РАЗНЫХ авторов, объединённая единым оформлением обложек/корешков, издательством или темой (например, «Библиотека советской литературы», «Библиотека всемирной литературы (БВЛ)», «Жизнь замечательных людей (ЖЗЛ)», «Библиотека приключений», «Литературные памятники»). У каждой книги в такой серии СВОЙ реальный автор, но все они входят в одну серию!
3. Если книга одиночная и не входит ни в собрание автора, ни в серию — ставь "is_collected_works": false и "series_type": "none".

Уже заведённые папки в библиотеке: [${existingFolders || 'пока нет'}].

Верни ТОЛЬКО валидный JSON-массив объектов (даже если книга одна — массив из 1 объекта) без markdown-обёртки:
[
  {
    "title": "Точное название книги",
    "author": "Фамилия И.О. реального автора этой конкретной книги (если сборник разных авторов в одном томе — 'Сборник')",
    "genre": "Один наиболее подходящий жанр СТРОГО из списка: [${genresList}]",
    "is_collected_works": true или false,
    "series_type": "author" (если собрание сочинений одного автора) или "publisher" (если издательская/тематическая серия разных авторов) или "none",
    "series_name": "Точное название собрания автора или издательской серии (если совпадает с уже заведённой папкой — используй её точное название; если новое — сформулируй чёткое название)",
    "volume_number": число (номер тома или выпуска, если указан, иначе null),
    "annotation": "Краткая аннотация книги на русском языке (2-3 предложения)",
    "height_cm": примерная высота в см (обычно 20.5, для больших альбомов/энциклопедий 26-29, для покетбуков 17),
    "width_cm": примерная ширина в см (обычно 14.0, для больших 20.5, для покетбуков 11.5),
    "thickness_cm": примерная толщина корешка в см (обычно 2.0-3.5),
    "binding": "beautiful" если красивый/подарочный переплёт, "worn" если старый потрёпанный, иначе "normal"
  }
]`;

  const apiKey = encodeURIComponent(state.settings.geminiApiKey.trim());
  const models = ['gemini-3.8-flash', 'gemini-4-hydrogen', 'gemini-3.5-flash-lite'];
  let data = null;
  let lastErr = '';

  for (const model of models) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: prompt },
            { inlineData: { mimeType: 'image/jpeg', data: base64 } }
          ]
        }],
        generationConfig: { temperature: 0.1 }
      })
    });

    if (resp.ok) {
      data = await resp.json();
      break;
    }
    const errText = await resp.text();
    lastErr = `HTTP ${resp.status}: ${errText.slice(0, 120)}`;
    if (resp.status !== 404 && resp.status !== 429) {
      throw new Error(lastErr);
    }
  }

  if (!data) {
    throw new Error(lastErr || 'Не удалось связаться с Gemini API');
  }
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
  const cleaned = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
  const parsed = JSON.parse(cleaned);
  return Array.isArray(parsed) ? parsed : [parsed];
}

async function recognizeAutonomousOCR(dataUrl) {
  let extractedText = '';
  if (window.Tesseract) {
    const res = await window.Tesseract.recognize(dataUrl, 'rus+eng');
    extractedText = (res.data?.text || '').replace(/\s+/g, ' ').trim();
  }
  const query = extractedText.slice(0, 80);
  if (!query) return { title: '', author: '', genre: DEFAULT_GENRES[0], annotation: '' };

  const meta = await fetchOpenBookMetadata(query);
  return {
    title: meta.title || query.slice(0, 50),
    author: meta.author || '',
    genre: meta.genre || DEFAULT_GENRES[0],
    annotation: meta.annotation || '',
    height_cm: 21.0,
    width_cm: 14.0,
    thickness_cm: meta.pages ? +(meta.pages * 0.0065 + 0.4).toFixed(1) : 2.5,
    binding: 'normal'
  };
}

let barcodeStream = null;
async function toggleBarcodeScanner() {
  const video = document.getElementById('barcode-video');
  if (barcodeStream) {
    barcodeStream.getTracks().forEach(t => t.stop());
    barcodeStream = null;
    video.style.display = 'none';
    return;
  }

  if (!('BarcodeDetector' in window)) {
    const manualIsbn = prompt('Введите цифры штрихкода ISBN с задней обложки:');
    if (manualIsbn) lookupByIsbn(manualIsbn.trim());
    return;
  }

  try {
    barcodeStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    video.srcObject = barcodeStream;
    video.style.display = 'block';
    await video.play();

    const detector = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8'] });
    const scanLoop = async () => {
      if (!barcodeStream) return;
      try {
        const barcodes = await detector.detect(video);
        if (barcodes.length > 0) {
          const code = barcodes[0].rawValue;
          toggleBarcodeScanner();
          showToast(`Штрихкод ISBN: ${code}`);
          lookupByIsbn(code);
          return;
        }
      } catch (_) {}
      requestAnimationFrame(scanLoop);
    };
    requestAnimationFrame(scanLoop);
  } catch (e) {
    showToast('Нет доступа к камере. Проверьте разрешения браузера.');
  }
}

async function lookupByIsbn(isbn) {
  const progress = document.getElementById('scan-progress');
  progress.textContent = `Поиск книги по ISBN ${isbn}...`;
  const meta = await fetchOpenBookMetadata(`isbn:${isbn}`);
  applyRecognizedBook({
    title: meta.title || `Книга ISBN ${isbn}`,
    author: meta.author || '',
    genre: meta.genre || DEFAULT_GENRES[0],
    annotation: meta.annotation || '',
    height_cm: 21.0,
    width_cm: 14.0,
    thickness_cm: meta.pages ? +(meta.pages * 0.0065 + 0.4).toFixed(1) : 2.5,
    binding: 'normal'
  }, '');
  progress.textContent = 'Данные по штрихкоду загружены.';
}

async function fetchOpenBookMetadata(query) {
  try {
    const resp = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=1&langRestrict=ru`);
    const data = await resp.json();
    const info = data.items?.[0]?.volumeInfo;
    if (info) {
      return {
        title: info.title || '',
        author: (info.authors || []).join(', '),
        annotation: info.description || '',
        pages: info.pageCount || 300,
        genre: mapExternalCategoryToGenre((info.categories || []).join(' '))
      };
    }
  } catch (_) {}
  return {};
}

function mapExternalCategoryToGenre(cat) {
  const c = (cat || '').toLowerCase();
  if (c.includes('fantasy')) return 'Фэнтези';
  if (c.includes('science fiction')) return 'Фантастика';
  if (c.includes('detective') || c.includes('mystery') || c.includes('thriller')) return 'Детективы и триллеры';
  if (c.includes('history')) return 'Исторические';
  if (c.includes('law') || c.includes('legal')) return 'Юридические';
  if (c.includes('business') || c.includes('economics')) return 'Экономика и бизнес';
  if (c.includes('medical')) return 'Медицина и здоровье';
  if (c.includes('cooking')) return 'Кулинария';
  if (c.includes('juvenile') || c.includes('children')) return 'Детская: приключения и рассказы';
  if (c.includes('romance')) return 'Романы';
  return 'Современная проза';
}

function applyRecognizedBook(info, coverData) {
  state.lastLookupBook = { ...info, coverData };

  if (state.scanPurpose === 'info') {
    const box = document.getElementById('lookup-only-result');
    box.style.display = 'block';
    document.getElementById('lookup-genre-badge').textContent = info.genre || 'Жанр не указан';
    document.getElementById('lookup-title').textContent = info.title || 'Без названия';
    document.getElementById('lookup-author').textContent = info.author || 'Автор неизвестен';
    document.getElementById('lookup-annotation').textContent = info.annotation || 'Аннотация не найдена.';

    const existing = state.books.find(b =>
      b.title.toLowerCase() === (info.title || '').toLowerCase()
    );
    document.getElementById('lookup-in-library-badge').textContent = existing
      ? `Уже в библиотеке: ${existing.cabinetId}, полка ${existing.shelfNumber}`
      : 'Отсутствует в каталоге';
    return;
  }

  document.getElementById('f-title').value = info.title || '';
  document.getElementById('f-author').value = info.author || '';
  if (info.genre && state.settings.genreOrder.includes(info.genre)) {
    document.getElementById('f-genre').value = info.genre;
  }
  document.getElementById('f-height').value = info.height_cm || 21.0;
  document.getElementById('f-width').value = info.width_cm || 14.0;
  document.getElementById('f-thickness').value = info.thickness_cm || 2.5;
  document.getElementById('f-binding').value = info.binding || 'normal';
  document.getElementById('f-annotation').value = info.annotation || '';

  const isSeries = Boolean(info.is_collected_works || info.series_name);
  const sType = (info.series_type === 'publisher') ? 'publisher' : 'author';
  document.getElementById('f-is-series').checked = isSeries;
  toggleSingleSeriesBox();
  if (isSeries) {
    if (document.getElementById('f-series-type')) {
      document.getElementById('f-series-type').value = sType;
    }
    document.getElementById('f-series-name').value = info.series_name || (
      sType === 'publisher' ? 'Издательская серия' : `Собрание сочинений (${info.author || 'без автора'})`
    );
    document.getElementById('f-volume').value = info.volume_number || '';
  }
}

function toggleSingleSeriesBox() {
  const checked = document.getElementById('f-is-series').checked;
  document.getElementById('single-series-inputs').style.display = checked ? 'block' : 'none';
  document.getElementById('volume-field').style.display = checked ? 'flex' : 'none';
}

function getOrCreateCollectionFolder(seriesName, author, genre, volumeNumber, seriesType = 'author') {
  const cleanName = (seriesName || '').trim();
  if (!cleanName) return null;
  const resolvedType = seriesType === 'publisher' ? 'publisher' : 'author';
  let col = state.collections.find(c =>
    c.title.toLowerCase() === cleanName.toLowerCase() &&
    (c.seriesType || 'author') === resolvedType
  );
  if (!col) {
    col = {
      id: 'col-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      title: cleanName,
      seriesType: resolvedType,
      author: resolvedType === 'publisher' ? 'Разные авторы (серия)' : (author || 'Сборник'),
      genre: genre || DEFAULT_GENRES[0],
      totalVolumes: Number(volumeNumber) || 0
    };
    state.collections.push(col);
  } else {
    if (volumeNumber && Number(volumeNumber) > (col.totalVolumes || 0)) {
      col.totalVolumes = Number(volumeNumber);
    }
    if (resolvedType === 'author' && author && col.author !== author && !col.author.includes(author)) {
      col.seriesType = 'publisher';
      col.author = 'Разные авторы (серия)';
    }
  }
  populateCollectionSelect();
  return col.id;
}

function convertLookupToAdd() {
  setScanPurpose('place');
  if (state.lastLookupBook) {
    applyRecognizedBook(state.lastLookupBook, state.lastLookupBook.coverData || '');
  }
}

// ============================================================================
// СОХРАНЕНИЕ КНИГИ И ПОКАЗ МЕСТА
// ============================================================================
function saveBookFromForm(e) {
  e.preventDefault();
  const member = getActiveMember();
  if (!member.canScan && member.role !== 'admin') {
    showToast('У вашего профиля нет прав на добавление книг.');
    return;
  }

  const title = document.getElementById('f-title').value.trim();
  const author = document.getElementById('f-author').value.trim();
  const genre = document.getElementById('f-genre').value;
  const isSeries = document.getElementById('f-is-series').checked;
  const seriesType = document.getElementById('f-series-type')?.value || 'author';
  const seriesName = isSeries ? (document.getElementById('f-series-name').value.trim() || (seriesType === 'publisher' ? 'Издательская серия' : `Собрание сочинений (${author})`)) : '';
  const rawVol = document.getElementById('f-volume').value;
  const volumeNumber = isSeries && rawVol ? Number(rawVol) : null;
  const collectionId = isSeries ? getOrCreateCollectionFolder(seriesName, author, genre, volumeNumber, seriesType) : null;

  const height = Number(document.getElementById('f-height').value) || 21.0;
  const width = Number(document.getElementById('f-width').value) || 14.0;
  const thickness = Number(document.getElementById('f-thickness').value) || 2.5;
  const binding = document.getElementById('f-binding').value;
  const annotation = document.getElementById('f-annotation').value.trim();

  const status = document.getElementById('f-status').value;
  const reaction = document.getElementById('f-reaction').value;
  const rating = Number(document.getElementById('f-rating').value) || 0;

  const book = {
    id: 'book-' + Date.now(),
    title,
    author,
    genre,
    collectionId,
    volumeNumber,
    height,
    width,
    thickness,
    binding,
    annotation,
    cabinetId: null,
    shelfNumber: null,
    rowPosition: 'front',
    isPinned: false,
    createdAt: new Date().toISOString()
  };

  state.books.push(book);
  state.reviews[`${book.id}_${member.id}`] = { status, reaction, rating };

  const { shifts } = runFullReflow(false);

  const banner = document.getElementById('just-placed-box');
  const header = document.getElementById('just-placed-header');
  const coords = document.getElementById('just-placed-coords');
  const details = document.getElementById('just-placed-details');
  banner.style.display = 'block';
  header.textContent = 'Книга добавлена. Рекомендуемое место:';

  if (book.cabinetId) {
    state.selectedCabinetId = book.cabinetId;
    coords.textContent = `Шкаф ${book.cabinetId} → Полка ${book.shelfNumber} (${rowLabelRu(book.rowPosition)})`;
    const isEye = book.shelfNumber >= state.settings.eyeLevelMin && book.shelfNumber <= state.settings.eyeLevelMax;
    details.innerHTML = `Раздел: <b>${escapeHtml(isSeries ? seriesName : genre)}</b>${isEye ? ' • Уровень глаз' : ''}` +
      (shifts.length > 0 ? `<br><span style="color:var(--cognac);">Для сохранения порядка сдвинулось книг: ${shifts.length}. <a href="#" style="color:var(--brown-espresso); font-weight:700;" onclick="openShiftPlanModal(window._lastShifts); return false;">Посмотреть план сдвига</a></span>` : '');
    window._lastShifts = shifts;
  } else {
    coords.textContent = 'Не хватило свободного места на полках';
    details.textContent = book.asideReason || 'Закончилась свободная длина или глубина полок в подходящих шкафах.';
  }

  resetBookForm(true);
}

function resetBookForm(keepBanner = false) {
  document.getElementById('book-form').reset();
  document.getElementById('single-series-inputs').style.display = 'none';
  document.getElementById('volume-field').style.display = 'none';
  document.getElementById('cover-preview').style.display = 'none';
  document.getElementById('scan-progress').textContent = '';
  if (!keepBanner) {
    document.getElementById('just-placed-box').style.display = 'none';
  }
}

function jumpToCabinetFromPlaced() {
  switchTab('shelves');
}

// ============================================================================
// ВИЗУАЛИЗАЦИЯ ШКАФОВ П1–П11 И РУЧНАЯ ПЕРЕСТАНОВКА
// ============================================================================
function renderCabinetStrip() {
  const { shelves, unplaced } = computePlacement(state.books, false);
  const totalCap = shelves.reduce((acc, s) => acc + s.usableLength * (state.settings.twoRowsAlways !== false ? s.rowsCapacity : 1), 0);
  const usedCap = state.books.filter(b => b.cabinetId).reduce((acc, b) => acc + (Number(b.thickness) || 2.5), 0);
  const pct = totalCap > 0 ? Math.min(100, Math.round((usedCap / totalCap) * 100)) : 0;

  document.getElementById('stat-total-books').textContent = state.books.length;
  document.getElementById('stat-fill-pct').textContent = `${pct}%`;
  document.getElementById('stat-unplaced').textContent = unplaced.length;

  const asideCard = document.getElementById('oversized-aside-card');
  const asideList = document.getElementById('oversized-aside-list');
  if (asideCard && asideList) {
    if (unplaced.length > 0) {
      asideCard.style.display = 'block';
      asideList.innerHTML = unplaced.map(({ book, reason }) => `
        <div style="padding:7px 9px; background:var(--bg-card); border:1px solid var(--border); border-radius:7px; margin-bottom:6px; font-size:12px; cursor:pointer;" onclick="openBookDetailModal('${book.id}')">
          <b>${escapeHtml(book.title)}</b> (${escapeHtml(book.author)}) • ${escapeHtml(book.genre)}
          <div class="muted" style="color:var(--terracotta); margin-top:2px;">${escapeHtml(reason)}</div>
        </div>
      `).join('');
    } else {
      asideCard.style.display = 'none';
    }
  }

  const strip = document.getElementById('cabinet-strip');
  strip.innerHTML = CABINET_TEMPLATES.map(cab => {
    const cabBooks = state.books.filter(b => b.cabinetId === cab.id);
    const count = cabBooks.length;
    const cabGenres = [...new Set(cabBooks.map(b => b.genre))];
    const genreHint = cabGenres.length === 1
      ? cabGenres[0].slice(0, 14)
      : (cabGenres.length > 1 ? `${cabGenres.length} жанра` : `${cab.depth} см`);
    const active = cab.id === state.selectedCabinetId ? 'active' : '';
    return `<button class="cab-chip ${active}" onclick="selectCabinet('${cab.id}')">
      ${cab.id}
      <span>${count} кн. • ${escapeHtml(genreHint)}</span>
    </button>`;
  }).join('');
}

function selectCabinet(cabId) {
  state.selectedCabinetId = cabId;
  renderCabinetStrip();
  renderActiveCabinet();
}

function renderActiveCabinet() {
  const cab = CABINET_TEMPLATES.find(c => c.id === state.selectedCabinetId) || CABINET_TEMPLATES[0];
  const cabBooksAll = state.books.filter(b => b.cabinetId === cab.id);
  const cabGenresAll = [...new Set(cabBooksAll.map(b => b.genre))];
  const genreHeaderTag = cabGenresAll.length > 0 ? ` • Раздел: ${cabGenresAll.join(', ')}` : '';

  document.getElementById('cab-detail-title').textContent = cab.name + genreHeaderTag;
  document.getElementById('cab-detail-specs').textContent =
    `${cab.shelvesCount} полок • Глубина ${cab.depth} см • Длина ${cab.length} см • Полка №1: высота без ограничений; полки 2–${cab.shelvesCount}: H1=${cab.h1} / H2=${cab.h2} см. ${cab.note}`;

  const allShelves = buildAllShelves().filter(s => s.cabinetId === cab.id);
  const container = document.getElementById('shelves-container');

  container.innerHTML = allShelves.map(sh => {
    const shelfBooks = state.books.filter(b => b.cabinetId === cab.id && b.shelfNumber === sh.shelfNumber);
    const frontBooks = shelfBooks.filter(b => b.rowPosition === 'front');
    const middleBooks = shelfBooks.filter(b => b.rowPosition === 'middle');
    const backBooks = shelfBooks.filter(b => b.rowPosition === 'back');

    const genresOnShelf = [...new Set(shelfBooks.map(b => b.genre))];
    const topUnlimitedBadge = sh.isUnlimitedHeight ? `<span class="badge badge-oversized">Высота без ограничений</span>` : '';
    const eyeBadge = sh.tier === 'eye' ? `<span class="badge badge-eye">Уровень глаз</span>` : '';
    const deepBadge = `<span class="badge badge-deep">${sh.rowsCapacity === 3 ? 'до 3 рядов' : sh.rowsCapacity === 2 ? 'до 2 рядов' : '1 ряд'} (${sh.depth} см)</span>`;
    const pipeBadge = sh.hasPipe ? `<span class="badge badge-pipe">Труба (глубина 27 см)</span>` : '';

    const leftTitle = sh.isUnlimitedHeight ? 'Левый край шкафа (высота без ограничений)' : `Левый брусок (H1=${sh.h1} см)`;
    const rightTitle = sh.isUnlimitedHeight ? 'Правый край шкафа (высота без ограничений)' : `Правый брусок (H1=${sh.h1} см)`;

    const renderTrack = (list) => {
      if (list.length === 0) return `<span class="muted" style="font-size:11px; padding:4px;">Свободно (${sh.usableLength} см)</span>`;
      return `<div class="block-marker" title="${leftTitle}"></div>` +
        list.map(b => {
          const colMeta = b.collectionId ? state.collections.find(c => c.id === b.collectionId) : null;
          const isCollectedOrSeries = Boolean(colMeta) || isBvlBook(b, Object.fromEntries(state.collections.map(c => [c.id, c]))) || /собрание сочинений|собр\.? соч\.?|избранные сочинения|том \d+|т\.\s*\d+/i.test(String(b.title || ''));
          // Единый цвет для всех собраний сочинений и серийных изданий типа «Всемирки»
          const color = isCollectedOrSeries ? '#364A5E' : getGenreColor(b.genre);
          const pinClass = b.isPinned ? 'pinned' : '';
          const seriesClass = isCollectedOrSeries ? 'series-spine' : '';
          const volNum = extractVolumeOrder(b);
          const volTag = volNum ? ` Т.${volNum}` : '';
          const serMark = isCollectedOrSeries ? '[Серия/Собр.] ' : '';
          return `<div class="book-spine ${pinClass} ${seriesClass}" data-book-id="${b.id}" style="background:${color};" onclick="openBookDetailModal('${b.id}')" title="${escapeHtml(b.author)} — ${escapeHtml(b.title)}${isCollectedOrSeries ? ' (собрание / серия)' : ''}">
            ${b.isPinned ? '[Закр.] ' : ''}${serMark}${escapeHtml(b.author.split(' ')[0])}: ${escapeHtml(b.title)}${volTag}
          </div>`;
        }).join('') +
        `<div class="block-marker" title="${rightTitle}"></div>`;
    };

    return `
      <div class="shelf-box ${sh.tier === 'eye' ? 'eye-level' : ''}">
        <div class="shelf-header" style="cursor:pointer;" onclick="openShelfDetailModal('${cab.id}', ${sh.shelfNumber})" title="Нажмите, чтобы открыть полный пронумерованный список книг на этой полке">
          <div>
            <b>Полка №${sh.shelfNumber}</b> ${sh.shelfNumber === 1 ? '(самая верхняя)' : sh.shelfNumber === cab.shelvesCount ? '(низ)' : ''}
            ${topUnlimitedBadge} ${eyeBadge} ${deepBadge} ${pipeBadge}
          </div>
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span class="muted">${genresOnShelf.join(' • ') || 'Пустая полка'}</span>
            <button type="button" class="btn btn-sm" style="padding:3px 9px; font-size:11px;" onclick="event.stopPropagation(); openShelfDetailModal('${cab.id}', ${sh.shelfNumber})">Весь список (${shelfBooks.length})</button>
          </div>
        </div>

        ${sh.isTripleRow ? `
          <div class="shelf-row-label"><span>Задний ряд (3-й от края, потрёпанные / архив)</span><span>${backBooks.length} кн.</span></div>
          <div class="books-track">${renderTrack(backBooks)}</div>
          <div class="shelf-row-label"><span>Средний ряд (2-й ряд)</span><span>${middleBooks.length} кн.</span></div>
          <div class="books-track">${renderTrack(middleBooks)}</div>
          <div class="shelf-row-label"><span>Передний ряд (на виду, красивые переплёты)</span><span>${frontBooks.length} кн.</span></div>
          <div class="books-track">${renderTrack(frontBooks)}</div>
        ` : sh.isDeep ? `
          <div class="shelf-row-label"><span>Задний ряд (потрёпанные / прочитанные)</span><span>${backBooks.length} кн.</span></div>
          <div class="books-track">${renderTrack(backBooks)}</div>
          <div class="shelf-row-label"><span>Передний ряд (красивые переплёты / любимое)</span><span>${frontBooks.length} кн.</span></div>
          <div class="books-track">${renderTrack(frontBooks)}</div>
        ` : `
          <div class="books-track">${renderTrack(frontBooks)}</div>
        `}
      </div>
    `;
  }).join('');
}


// ============================================================================
// ПОЛНЫЙ ПРОНУМЕРОВАННЫЙ СПИСОК КНИГ НА ВЫБРАННОЙ ПОЛКЕ (СЛЕВА НАПРАВО ПО РЯДАМ)
// ============================================================================
function openShelfDetailModal(cabId, shelfNumber) {
  const cab = CABINET_TEMPLATES.find(c => c.id === cabId);
  if (!cab) return;
  const allShelves = buildAllShelves();
  const sh = allShelves.find(s => s.cabinetId === cabId && s.shelfNumber === Number(shelfNumber));
  if (!sh) return;

  const shelfBooks = state.books.filter(b => b.cabinetId === cabId && b.shelfNumber === Number(shelfNumber));
  const frontBooks = shelfBooks.filter(b => b.rowPosition === 'front');
  const middleBooks = shelfBooks.filter(b => b.rowPosition === 'middle');
  const backBooks = shelfBooks.filter(b => b.rowPosition === 'back');
  const colMap = Object.fromEntries(state.collections.map(c => [c.id, c]));

  const calcRowThickness = (list) => list.reduce((sum, b) => sum + (Number(b.thickness) || 2.5), 0);

  const renderNumberedRow = (title, subtitle, list) => {
    const usedCm = calcRowThickness(list);
    const freeCm = Math.max(0, +(sh.usableLength - usedCm).toFixed(1));
    if (list.length === 0) {
      return `
        <div style="margin-bottom:14px; padding:10px; background:var(--bg); border:1px dashed var(--border); border-radius:8px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <b style="font-size:13px; color:var(--brown-espresso);">${escapeHtml(title)}</b>
            <span class="muted" style="font-size:11px;">0 книг • свободно ${sh.usableLength} см</span>
          </div>
          <div class="muted" style="font-size:12px; margin-top:4px;">Ряд пуст</div>
        </div>
      `;
    }

    const rowsHtml = list.map((b, idx) => {
      const posNum = idx + 1;
      const colObj = b.collectionId ? colMap[b.collectionId] : null;
      const volNum = extractVolumeOrder(b);
      const seriesTag = colObj
        ? ` • <span style="color:var(--sage); font-weight:600;">${escapeHtml(colObj.title)}${volNum ? ` (Т.${volNum})` : ''}</span>`
        : (volNum ? ` • <span style="color:var(--sage);">Том ${volNum}</span>` : '');
      const pinTag = b.isPinned ? `<span class="badge badge-eye" style="margin-left:4px;">Закреплена</span>` : '';
      const bindTag = b.binding === 'beautiful' ? 'Красивый переплёт' : (b.binding === 'worn' ? 'Потрёпанная' : '');

      return `
        <div onclick="openBookDetailModal('${b.id}')" style="display:flex; align-items:flex-start; gap:10px; padding:9px 10px; background:var(--bg-card); border:1px solid var(--border); border-radius:8px; margin-bottom:6px; cursor:pointer;">
          <div style="min-width:32px; height:32px; border-radius:7px; background:var(--brown-espresso); color:#FFFDF9; font-weight:700; font-size:13px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
            ${posNum}
          </div>
          <div style="flex:1; min-width:0;">
            <div style="font-weight:700; font-size:13px; color:var(--brown-espresso);">
              ${escapeHtml(b.title)}${pinTag}
            </div>
            <div style="font-size:12px; color:var(--text-muted); margin-top:2px;">
              <b>${escapeHtml(b.author)}</b> • ${escapeHtml(b.genre)}${seriesTag}
            </div>
            <div class="muted" style="font-size:11px; margin-top:3px;">
              №${posNum} слева направо • Габариты: ${b.height}×${b.width}×${b.thickness} см${bindTag ? ` • ${bindTag}` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div style="margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; padding-bottom:4px; border-bottom:1px solid var(--border);">
          <div>
            <b style="font-size:13px; color:var(--brown-espresso);">${escapeHtml(title)}</b>
            <div class="muted" style="font-size:11px;">${escapeHtml(subtitle)}</div>
          </div>
          <div style="text-align:right; font-size:11px;">
            <b>${list.length} кн.</b><br>
            <span class="muted">занято ${usedCm.toFixed(1)} из ${sh.usableLength} см (своб. ${freeCm} см)</span>
          </div>
        </div>
        ${rowsHtml}
      </div>
    `;
  };

  let bodyHtml = '';
  if (sh.isTripleRow) {
    bodyHtml += renderNumberedRow('Передний ряд (на виду, 1-й от края)', 'Порядок книг слева направо', frontBooks);
    bodyHtml += renderNumberedRow('Средний ряд (2-й ряд в глубину)', 'Порядок книг слева направо', middleBooks);
    bodyHtml += renderNumberedRow('Задний ряд (3-й ряд у стенки)', 'Порядок книг слева направо', backBooks);
  } else if (sh.isDeep) {
    bodyHtml += renderNumberedRow('Передний ряд (на виду)', 'Порядок книг слева направо', frontBooks);
    bodyHtml += renderNumberedRow('Задний ряд (у стенки)', 'Порядок книг слева направо', backBooks);
  } else {
    bodyHtml += renderNumberedRow('Единственный ряд (глубина ' + sh.depth + ' см)', 'Порядок книг слева направо', frontBooks);
  }

  const heightDesc = sh.isUnlimitedHeight
    ? 'Высота: без ограничений (верхняя полка)'
    : `Высота: у краёв H1=${sh.h1} см / в центре H2=${sh.h2} см`;

  openModal(`
    <div class="card-header">
      <div>
        <div class="card-title">Шкаф ${cab.id} → Полка №${sh.shelfNumber}</div>
        <div class="muted" style="margin-top:2px;">
          Всего на полке: <b>${shelfBooks.length} кн.</b> • Глубина ${sh.depth} см • Длина ${sh.rawLength} см • ${heightDesc}
        </div>
      </div>
      <button class="btn btn-sm" onclick="closeModal()">Закрыть</button>
    </div>
    <p class="muted" style="font-size:12px; margin-bottom:12px;">
      Книги перечислены по порядку <b>слева направо</b> (№1 — крайняя левая у бруска). Нажмите на любую книгу, чтобы открыть её карточку или переставить.
    </p>
    <div style="max-height:62vh; overflow-y:auto; padding-right:2px;">
      ${bodyHtml}
    </div>
  `);
}

// ============================================================================
// КАРТОЧКА КНИГИ: ОЦЕНКИ ЧЛЕНОВ СЕМЬИ И РУЧНАЯ ПЕРЕСТАНОВКА
// ============================================================================
function openBookDetailModal(bookId) {
  const book = state.books.find(b => b.id === bookId);
  if (!book) return;
  const member = getActiveMember();
  const rev = state.reviews[`${book.id}_${member.id}`] || { status: 'unread', reaction: 'none', rating: 0 };

  const cabOptions = CABINET_TEMPLATES.map(c =>
    `<option value="${c.id}" ${c.id === book.cabinetId ? 'selected' : ''}>${c.id} (${c.shelvesCount} полок, гл. ${c.depth} см)</option>`
  ).join('');

  const shelfOptions = Array.from({ length: 9 }, (_, i) => i + 1).map(n =>
    `<option value="${n}" ${n === book.shelfNumber ? 'selected' : ''}>Полка ${n}</option>`
  ).join('');

  const familyReviewsHtml = state.members.map(m => {
    const r = state.reviews[`${book.id}_${m.id}`];
    if (!r || (r.status === 'unread' && r.reaction === 'none' && !r.rating)) {
      return `<div class="muted">${escapeHtml(m.name)}: ещё не оценивал(а)</div>`;
    }
    const reactText = r.reaction === 'like' ? 'Понравилось' : r.reaction === 'dislike' ? 'Не понравилось' : 'Нейтрально';
    return `<div style="font-size:12px;"><b>${escapeHtml(m.name)}</b>: ${statusLabelRu(r.status)} • ${reactText}${r.rating ? ` • Оценка: <b>${r.rating}/10</b>` : ''}</div>`;
  }).join('');

  openModal(`
    <div class="card-header">
      <div>
        <span class="badge badge-eye">${escapeHtml(book.genre)}</span>
        <div class="card-title" style="margin-top:4px;">${escapeHtml(book.title)}</div>
        <div class="muted">${escapeHtml(book.author)} • ${book.height}×${book.width}×${book.thickness} см</div>
      </div>
      <button class="btn btn-sm" onclick="closeModal()">Закрыть</button>
    </div>

    ${book.annotation ? `<p style="font-size:13px; margin-bottom:12px; color:var(--brown-espresso);">${escapeHtml(book.annotation)}</p>` : ''}

    <div style="background:var(--bg); padding:11px; border-radius:8px; border:1px solid var(--border); margin-bottom:12px;">
      <div style="font-weight:700; font-size:13px; margin-bottom:6px;">Ваша отметка (${escapeHtml(member.name)}):</div>
      <div class="form-grid">
        <div class="field">
          <label>Статус</label>
          <select id="m-status">
            <option value="unread" ${rev.status === 'unread' ? 'selected' : ''}>Не прочитано</option>
            <option value="want" ${rev.status === 'want' ? 'selected' : ''}>Хочу прочитать</option>
            <option value="reading" ${rev.status === 'reading' ? 'selected' : ''}>Читаю</option>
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
          <label>Оценка (1–10)</label>
          <input type="number" id="m-rating" min="0" max="10" value="${rev.rating || 0}" />
        </div>
      </div>
      <div style="margin-top:6px;">
        <div class="muted" style="margin-bottom:4px;">Оценки семьи:</div>
        ${familyReviewsHtml}
      </div>
    </div>

    <div style="background:var(--bg); padding:11px; border-radius:8px; border:1px solid var(--border); margin-bottom:12px;">
      <div style="font-weight:700; font-size:13px; margin-bottom:6px;">Ручная перестановка и закрепление:</div>
      <div class="form-grid">
        <div class="field">
          <label>Шкаф</label>
          <select id="m-cab">${cabOptions}</select>
        </div>
        <div class="field">
          <label>Полка (1 = верх)</label>
          <select id="m-shelf">${shelfOptions}</select>
        </div>
        <div class="field">
          <label>Ряд / Положение</label>
          <select id="m-row">
            <option value="front" ${book.rowPosition === 'front' ? 'selected' : ''}>Передний ряд</option>
            <option value="middle" ${book.rowPosition === 'middle' ? 'selected' : ''}>Средний ряд (для глубоких 41 см)</option>
            <option value="back" ${book.rowPosition === 'back' ? 'selected' : ''}>Задний ряд</option>
          </select>
        </div>
      </div>
      <label style="display:flex; align-items:center; gap:8px; font-size:13px; cursor:pointer;">
        <input type="checkbox" id="m-pinned" style="width:auto;" ${book.isPinned ? 'checked' : ''} />
        Закрепить книгу на этом месте (не сдвигать при автосортировке)
      </label>
    </div>

    <div style="display:flex; gap:8px;">
      <button class="btn btn-primary btn-block" onclick="saveBookModalChanges('${book.id}')">Сохранить изменения</button>
      <button class="btn btn-danger" onclick="deleteBook('${book.id}')">Удалить</button>
    </div>
  `);
}

function saveBookModalChanges(bookId) {
  const book = state.books.find(b => b.id === bookId);
  if (!book) return;
  const member = getActiveMember();

  state.reviews[`${book.id}_${member.id}`] = {
    status: document.getElementById('m-status').value,
    reaction: document.getElementById('m-reaction').value,
    rating: Number(document.getElementById('m-rating').value) || 0
  };

  book.cabinetId = document.getElementById('m-cab').value;
  book.shelfNumber = Number(document.getElementById('m-shelf').value);
  book.rowPosition = document.getElementById('m-row').value;
  book.isPinned = document.getElementById('m-pinned').checked;

  if (!book.isPinned) {
    runFullReflow(false);
  } else {
    saveState();
    renderActiveCabinet();
    renderCatalog();
  }
  closeModal();
  showToast('Карточка книги обновлена.');
}

function deleteBook(bookId) {
  if (!confirm('Удалить эту книгу из каталога?')) return;
  state.books = state.books.filter(b => b.id !== bookId);
  runFullReflow(false);
  closeModal();
  showToast('Книга удалена.');
}

// ============================================================================
// КАТАЛОГ, СОБРАНИЯ СОЧИНЕНИЙ И ПОИСК
// ============================================================================
function renderCollections() {
  const el = document.getElementById('collections-list');
  if (state.collections.length === 0) {
    el.innerHTML = '<div class="muted">Собрания сочинений авторов и издательские серии можно завести здесь вручную или распознать по фото стопки книг.</div>';
    return;
  }

  el.innerHTML = state.collections.map(col => {
    const isPub = col.seriesType === 'publisher';
    const vols = state.books
      .filter(b => b.collectionId === col.id)
      .sort((a, b) => (a.volumeNumber || 0) - (b.volumeNumber || 0));
    const existingNums = new Set(vols.filter(v => v.volumeNumber).map(v => Number(v.volumeNumber)));
    const maxVol = Math.max(Number(col.totalVolumes) || 0, ...existingNums, 0);
    const missing = [];
    if (maxVol > 0 && existingNums.size > 0) {
      for (let i = 1; i <= maxVol; i++) {
        if (!existingNums.has(i)) missing.push(i);
      }
    }

    const typeBadge = isPub
      ? `<span class="badge badge-deep">Издательская серия</span>`
      : `<span class="badge badge-oversized">Собрание автора</span>`;

    const authorsPreview = isPub
      ? [...new Set(vols.map(v => v.author))].slice(0, 4).join(', ') || 'Разные авторы'
      : col.author;

    return `
      <div style="padding:10px 0; border-bottom:1px solid var(--border);">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <div>
            <b>${escapeHtml(col.title)}</b>
            ${typeBadge}
          </div>
          <span class="badge badge-eye">${escapeHtml(col.genre)}</span>
        </div>
        <div class="muted" style="margin-top:3px;">${escapeHtml(authorsPreview)} • Книг в каталоге: <b>${vols.length}</b>${maxVol > 0 ? ` из ${maxVol}` : ''}</div>
        ${missing.length > 0
          ? `<div style="font-size:12px; color:var(--terracotta); margin-top:3px;">Не хватает томов: № ${missing.join(', ')}</div>`
          : (maxVol > 0 && vols.length >= maxVol
              ? `<div style="font-size:12px; color:var(--sage); margin-top:3px;">Полный комплект на месте</div>`
              : '')}
      </div>
    `;
  }).join('');
}

function openCollectionModal() {
  const genreOpts = state.settings.genreOrder.map(g => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join('');
  openModal(`
    <div class="card-header">
      <div class="card-title">Новое собрание или издательская серия</div>
      <button class="btn btn-sm" onclick="closeModal()">Закрыть</button>
    </div>
    <div class="field" style="margin-bottom:10px;">
      <label>Тип многотомника *</label>
      <select id="col-type" onchange="document.getElementById('col-author-field').style.display = this.value === 'publisher' ? 'none' : 'flex';">
        <option value="author">Собрание сочинений одного автора</option>
        <option value="publisher">Издательская / тематическая серия (разные авторы)</option>
      </select>
    </div>
    <div class="field" style="margin-bottom:10px;">
      <label>Название папки собрания или серии *</label>
      <input type="text" id="col-title" placeholder="Например: Семёрка или Библиотека советской литературы" />
    </div>
    <div class="field" id="col-author-field" style="margin-bottom:10px;">
      <label>Автор (для собрания сочинений автора) *</label>
      <input type="text" id="col-author" placeholder="Толстой Л.Н." />
    </div>
    <div class="form-grid">
      <div class="field">
        <label>Жанр</label>
        <select id="col-genre">${genreOpts}</select>
      </div>
      <div class="field">
        <label>Всего томов (0, если серия без лимита)</label>
        <input type="number" id="col-total" min="0" max="200" value="10" />
      </div>
    </div>
    <button class="btn btn-primary btn-block" onclick="createCollection()">Создать папку</button>
  `);
}

function createCollection() {
  const title = document.getElementById('col-title').value.trim();
  const seriesType = document.getElementById('col-type').value;
  const author = seriesType === 'publisher'
    ? 'Разные авторы (серия)'
    : document.getElementById('col-author').value.trim();
  if (!title || (seriesType === 'author' && !author)) return showToast('Укажите название и автора');
  state.collections.push({
    id: 'col-' + Date.now(),
    title,
    seriesType,
    author,
    genre: document.getElementById('col-genre').value,
    totalVolumes: Number(document.getElementById('col-total').value) || 0
  });
  saveState();
  populateCollectionSelect();
  renderCollections();
  closeModal();
  showToast(seriesType === 'publisher' ? 'Папка издательской серии создана.' : 'Папка собрания сочинений автора создана.');
}

function renderCatalog() {
  const q = (document.getElementById('search-input')?.value || '').trim();
  const gf = document.getElementById('filter-genre')?.value || '';

  let filtered = q ? searchBooksByQuery(q) : [...state.books];
  if (gf) {
    filtered = filtered.filter(b => b.genre === gf);
  }

  document.getElementById('catalog-count').textContent = filtered.length;
  const list = document.getElementById('catalog-list');

  if (filtered.length === 0) {
    list.innerHTML = q
      ? `<div class="muted" style="padding:12px 0;">По запросу «${escapeHtml(q)}» книг не найдено.</div>`
      : '<div class="muted" style="padding:12px 0;">Книг пока нет. Отсканируйте стопку книг или добавьте тестовый набор.</div>';
    return;
  }

  const colMap = Object.fromEntries(state.collections.map(c => [c.id, c]));
  list.innerHTML = filtered.slice(0, 200).map(b => {
    const colObj = b.collectionId ? colMap[b.collectionId] : null;
    const seriesInfo = colObj ? ` • ${escapeHtml(colObj.title)}` : '';
    const loc = b.cabinetId
      ? `Шкаф ${b.cabinetId}, полка ${b.shelfNumber} (${rowLabelRu(b.rowPosition)})`
      : `Отложена (${b.asideReason || 'негабарит по высоте'})`;
    return `
      <div class="book-item" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <div style="flex:1; cursor:pointer;" onclick="openBookDetailModal('${b.id}')">
          <div class="book-item-title">${b.isPinned ? '[Закр.] ' : ''}${escapeHtml(b.title)}${b.volumeNumber ? ` (Том ${b.volumeNumber})` : ''}</div>
          <div class="book-item-meta">${escapeHtml(b.author)} • ${escapeHtml(b.genre)}${seriesInfo}</div>
          <div class="book-item-loc">${loc}</div>
        </div>
        <div style="display:flex; flex-direction:column; align-items:flex-end; gap:4px;">
          <span class="muted">${bindingLabel(b.binding)}</span>
          ${b.cabinetId ? `<button type="button" class="btn btn-sm" onclick="jumpToBookOnShelf('${b.id}')">К полке</button>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// ============================================================================
// ПОДБОРКА ДЛЯ ЧТЕНИЯ
// ============================================================================
function renderRecommendations() {
  const member = getActiveMember();
  const container = document.getElementById('recommendations-list');

  if (state.books.length === 0) {
    container.innerHTML = '<div class="muted">Добавьте книги в библиотеку и поставьте оценки, чтобы сформировать персональную подборку.</div>';
    return;
  }

  const favGenres = {};
  const favAuthors = {};
  for (const b of state.books) {
    const r = state.reviews[`${b.id}_${member.id}`];
    if (r && (r.reaction === 'like' || r.rating >= 8)) {
      favGenres[b.genre] = (favGenres[b.genre] || 0) + 3;
      favAuthors[b.author] = (favAuthors[b.author] || 0) + 4;
    }
  }

  const candidates = state.books.filter(b => {
    const r = state.reviews[`${b.id}_${member.id}`];
    return !r || r.status === 'unread' || r.status === 'want';
  }).map(b => {
    let score = 0;
    const reasons = [];
    const myRev = state.reviews[`${b.id}_${member.id}`];
    if (myRev?.status === 'want') {
      score += 50;
      reasons.push('В вашем списке «Хочу прочитать»');
    }
    if (favAuthors[b.author]) {
      score += favAuthors[b.author] * 10;
      reasons.push(`Ваш любимый автор: ${b.author}`);
    }
    if (favGenres[b.genre]) {
      score += favGenres[b.genre] * 8;
      reasons.push(`Ваш любимый жанр: ${b.genre}`);
    }
    for (const other of state.members) {
      if (other.id === member.id) continue;
      const or = state.reviews[`${b.id}_${other.id}`];
      if (or && (or.reaction === 'like' || or.rating >= 8)) {
        score += 25;
        reasons.push(`Рекомендует ${other.name}${or.rating ? ` (${or.rating}/10)` : ''}`);
      }
    }
    return { book: b, score, reasons };
  }).sort((a, b) => b.score - a.score).slice(0, 12);

  if (candidates.length === 0) {
    container.innerHTML = '<div class="muted">Все книги из текущего каталога уже прочитаны.</div>';
    return;
  }

  container.innerHTML = candidates.map(({ book, reasons }) => `
    <div class="book-item" onclick="openBookDetailModal('${book.id}')" style="cursor:pointer;">
      <div>
        <div class="book-item-title">${escapeHtml(book.title)}</div>
        <div class="book-item-meta">${escapeHtml(book.author)} • ${escapeHtml(book.genre)}</div>
        <div style="font-size:12px; color:var(--sage); margin-top:4px;">${reasons.join(' • ') || 'Новое поступление в библиотеку'}</div>
        <div class="book-item-loc">Место: ${book.cabinetId || '?'}, полка ${book.shelfNumber || '?'} (${rowLabelRu(book.rowPosition)})</div>
      </div>
    </div>
  `).join('');
}

// ============================================================================
// ПРОФИЛИ СЕМЬИ, ПРАВА, SUPABASE И РЕЗЕРВНОЕ КОПИРОВАНИЕ
// ============================================================================
function openProfileSwitcher() {
  const listHtml = state.members.map(m => {
    const active = m.id === state.activeMemberId;
    const mono = (m.name || 'П').trim().charAt(0).toUpperCase();
    return `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 12px; background:var(--bg); border:1px solid ${active ? 'var(--cognac)' : 'var(--border)'}; border-radius:8px; margin-bottom:8px; cursor:pointer;" onclick="switchActiveMember('${m.id}')">
        <div style="display:flex; align-items:center; gap:9px;">
          <span class="avatar-monogram">${mono}</span>
          <b>${escapeHtml(m.name)}</b>
          ${m.role === 'admin' ? '<span class="badge badge-eye">Администратор</span>' : ''}
        </div>
        <div class="muted" style="font-weight:600; color:${active ? 'var(--cognac)' : 'var(--text-muted)'};">${active ? 'Активен' : 'Выбрать'}</div>
      </div>
    `;
  }).join('');

  openModal(`
    <div class="card-header">
      <div class="card-title">Выбор профиля читателя</div>
      <button class="btn btn-sm" onclick="closeModal()">Закрыть</button>
    </div>
    ${listHtml}
    <button class="btn btn-primary btn-block" onclick="closeModal(); openAddMemberModal();">+ Добавить члена семьи</button>
  `);
}

function switchActiveMember(id) {
  state.activeMemberId = id;
  saveState();
  renderTopBar();
  renderRecommendations();
  closeModal();
  showToast(`Активный профиль: ${getActiveMember().name}`);
}

function openAddMemberModal() {
  openModal(`
    <div class="card-header">
      <div class="card-title">Новый профиль члена семьи</div>
      <button class="btn btn-sm" onclick="closeModal()">Закрыть</button>
    </div>
    <div class="field" style="margin-bottom:10px;">
      <label>Имя участника *</label>
      <input type="text" id="new-mem-name" placeholder="Например: Мама или Дмитрий" />
    </div>
    <label style="display:flex; align-items:center; gap:8px; font-size:13px; margin-bottom:14px; cursor:pointer;">
      <input type="checkbox" id="new-mem-eye" style="width:auto;" />
      Поднимать любимые книги этого участника на уровень глаз (полки 6–8)
    </label>
    <button class="btn btn-primary btn-block" onclick="addFamilyMember()">Создать профиль</button>
  `);
}

function addFamilyMember() {
  const name = document.getElementById('new-mem-name').value.trim();
  if (!name) return showToast('Введите имя участника');
  const prioritizeEyeLevel = Boolean(document.getElementById('new-mem-eye')?.checked);
  const newM = {
    id: 'mem-' + Date.now(),
    name,
    avatar: name.charAt(0).toUpperCase(),
    role: 'member',
    canScan: true,
    canEdit: true,
    canMove: true,
    canConfig: false,
    prioritizeEyeLevel
  };
  state.members.push(newM);
  state.activeMemberId = newM.id;
  saveState();
  renderTopBar();
  renderSettingsUI();
  closeModal();
  showToast(`Добавлен профиль: ${name}`);
}

function toggleMemberPerm(memberId, field) {
  const admin = getActiveMember();
  if (admin.role !== 'admin' && !admin.canConfig) {
    return showToast('Изменять права может только Главный администратор');
  }
  const m = state.members.find(x => x.id === memberId);
  if (!m) return;
  if (m.role === 'admin' && field !== 'prioritizeEyeLevel') return;
  m[field] = !m[field];
  saveState();
  renderSettingsUI();
  if (field === 'prioritizeEyeLevel') {
    runFullReflow(false);
    showToast(m.prioritizeEyeLevel
      ? `Любимые книги (${m.name}) теперь поднимаются на уровень глаз (полки 6–8).`
      : `Оценки (${m.name}) больше не влияют на уровень глаз.`);
  }
}

function renderSettingsUI() {
  document.getElementById('set-ai-mode').value = String(state.settings.aiMode);
  document.getElementById('set-gemini-key').value = state.settings.geminiApiKey || '';
  const prefArea = document.getElementById('set-placement-prefs');
  if (prefArea) prefArea.value = state.settings.placementPreferences || '';
  document.getElementById('set-storage-mode').value = state.settings.storageMode || 'local';
  document.getElementById('set-sb-url').value = state.settings.supabaseUrl || '';
  document.getElementById('set-sb-key').value = state.settings.supabaseKey || '';
  document.getElementById('set-two-rows').value = String(state.settings.twoRowsAlways);
  document.getElementById('set-eye-min').value = state.settings.eyeLevelMin;
  document.getElementById('set-eye-max').value = state.settings.eyeLevelMax;
  document.getElementById('set-reserve').value = state.settings.reservePercent;
  if (document.getElementById('set-series-together')) {
    document.getElementById('set-series-together').value = String(state.settings.seriesTogether !== false);
  }

  const famEl = document.getElementById('family-list');
  famEl.innerHTML = state.members.map(m => {
    const mono = (m.name || 'П').trim().charAt(0).toUpperCase();
    return `
      <div style="padding:10px 0; border-bottom:1px solid var(--border);">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="avatar-monogram">${mono}</span>
            <b>${escapeHtml(m.name)}</b>
            ${m.role === 'admin' ? '<span class="badge badge-eye">Главный админ</span>' : ''}
          </div>
          <button class="btn btn-sm" onclick="switchActiveMember('${m.id}')">Выбрать</button>
        </div>
        <div class="pill-row">
          <button class="chip-toggle ${m.prioritizeEyeLevel ? 'selected' : ''}" onclick="toggleMemberPerm('${m.id}', 'prioritizeEyeLevel')">Уровень глаз (полки 6–8)</button>
          ${m.role !== 'admin' ? `
            <button class="chip-toggle ${m.canScan ? 'selected' : ''}" onclick="toggleMemberPerm('${m.id}', 'canScan')">Сканирование</button>
            <button class="chip-toggle ${m.canEdit ? 'selected' : ''}" onclick="toggleMemberPerm('${m.id}', 'canEdit')">Редактирование</button>
            <button class="chip-toggle ${m.canMove ? 'selected' : ''}" onclick="toggleMemberPerm('${m.id}', 'canMove')">Перестановка</button>
            <button class="chip-toggle ${m.canConfig ? 'selected' : ''}" onclick="toggleMemberPerm('${m.id}', 'canConfig')">Настройки</button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function saveSettingsFromUI() {
  state.settings.aiMode = document.getElementById('set-ai-mode').value === 'true';
  state.settings.geminiApiKey = document.getElementById('set-gemini-key').value.trim();
  const prefAreaSave = document.getElementById('set-placement-prefs');
  if (prefAreaSave) state.settings.placementPreferences = prefAreaSave.value.trim();
  if (!state.settings.geminiApiKey && state.settings.aiMode) {
    state.settings.aiMode = false;
    document.getElementById('set-ai-mode').value = 'false';
  }
  state.settings.storageMode = document.getElementById('set-storage-mode').value;
  state.settings.supabaseUrl = document.getElementById('set-sb-url').value.trim();
  state.settings.supabaseKey = document.getElementById('set-sb-key').value.trim();
  state.settings.twoRowsAlways = document.getElementById('set-two-rows').value === 'true';
  state.settings.eyeLevelMin = Number(document.getElementById('set-eye-min').value) || 6;
  state.settings.eyeLevelMax = Number(document.getElementById('set-eye-max').value) || 8;
  state.settings.reservePercent = Number(document.getElementById('set-reserve').value) || 5;
  if (document.getElementById('set-series-together')) {
    state.settings.seriesTogether = document.getElementById('set-series-together').value === 'true';
  }
  saveState();
  renderTopBar();
  showToast('Настройки сохранены.');
}

function openGenreOrderModal() {
  const rowsHtml = state.settings.genreOrder.map((g, idx) => `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:7px 0; border-bottom:1px solid var(--border);">
      <div style="font-size:13px; flex:1;">
        <b>${idx + 1}.</b> ${escapeHtml(g)}
      </div>
      <div style="display:flex; gap:4px;">
        <button class="btn btn-sm" style="padding:3px 8px;" onclick="moveGenre(${idx}, -1)">Вверх</button>
        <button class="btn btn-sm" style="padding:3px 8px;" onclick="moveGenre(${idx}, 1)">Вниз</button>
      </div>
    </div>
  `).join('');

  openModal(`
    <div class="card-header">
      <div class="card-title">Порядок жанров в шкафах</div>
      <button class="btn btn-sm" onclick="closeModal()">Готово</button>
    </div>
    <p class="muted" style="margin-bottom:10px;">Жанр — главный уровень иерархии. В одном шкафу располагается один жанр (если книг больше одного шкафа — занимает соседний):</p>
    ${rowsHtml}
  `);
}

function moveGenre(idx, delta) {
  const target = idx + delta;
  if (target < 0 || target >= state.settings.genreOrder.length) return;
  const arr = state.settings.genreOrder;
  [arr[idx], arr[target]] = [arr[target], arr[idx]];
  saveState();
  populateGenreSelects();
  openGenreOrderModal();
}

function setOversizedShelfForGenre(genre, shelfKey) {
  if (!state.settings.oversizedPinnedShelves) state.settings.oversizedPinnedShelves = {};
  if (shelfKey) state.settings.oversizedPinnedShelves[genre] = shelfKey;
  else delete state.settings.oversizedPinnedShelves[genre];
  saveState();
  showToast(`Полка для больших книг (${genre}) обновлена.`);
}

let _syncTimer = null;
function pushToSupabaseDebounced() {
  clearTimeout(_syncTimer);
  _syncTimer = setTimeout(() => syncWithSupabase(true), 1500);
}

async function syncWithSupabase(pushOnly = false) {
  const { supabaseUrl, supabaseKey } = state.settings;
  if (!supabaseUrl || !supabaseKey) return showToast('Укажите Supabase URL и Key');
  const headers = {
    'apikey': supabaseKey,
    'Authorization': `Bearer ${supabaseKey}`,
    'Content-Type': 'application/json',
    'Prefer': 'resolution=merge-duplicates'
  };

  try {
    if (state.books.length > 0) {
      const payload = state.books.map(b => ({
        id: b.id,
        title: b.title,
        author: b.author,
        genre: b.genre,
        annotation: b.annotation || '',
        height_cm: b.height,
        width_cm: b.width,
        thickness_cm: b.thickness,
        binding: b.binding,
        collection_id: b.collectionId,
        volume_number: b.volumeNumber,
        cabinet_id: b.cabinetId,
        shelf_number: b.shelfNumber,
        row_position: b.rowPosition,
        is_pinned: b.isPinned
      }));
      await fetch(`${supabaseUrl}/rest/v1/books`, { method: 'POST', headers, body: JSON.stringify(payload) });
    }

    if (!pushOnly) {
      const resp = await fetch(`${supabaseUrl}/rest/v1/books?select=*`, { headers });
      if (resp.ok) {
        const remoteBooks = await resp.json();
        if (remoteBooks.length > 0) {
          state.books = remoteBooks.map(r => ({
            id: r.id,
            title: r.title,
            author: r.author,
            genre: r.genre,
            annotation: r.annotation,
            height: Number(r.height_cm) || 21,
            width: Number(r.width_cm) || 14,
            thickness: Number(r.thickness_cm) || 2.5,
            binding: r.binding || 'normal',
            collectionId: r.collection_id,
            volumeNumber: r.volume_number,
            cabinetId: r.cabinet_id,
            shelfNumber: r.shelf_number,
            rowPosition: r.row_position || 'front',
            isPinned: !!r.is_pinned
          }));
          runFullReflow(false);
        }
        showToast(`Синхронизация выполнена (${state.books.length} книг).`);
      }
    }
  } catch (e) {
    showToast('Нет связи с облачной базой. Данные сохранены локально.');
  }
}

function copyInviteLink() {
  const { supabaseUrl, supabaseKey, geminiApiKey } = state.settings;
  if (!supabaseUrl || !supabaseKey) {
    return showToast('Сначала подключите Supabase URL и Key');
  }
  const url = `${window.location.origin}${window.location.pathname}?sb_url=${encodeURIComponent(supabaseUrl)}&sb_key=${encodeURIComponent(supabaseKey)}&ai_key=${encodeURIComponent(geminiApiKey || '')}`;
  navigator.clipboard?.writeText(url);
  showToast('Ссылка-приглашение для семьи скопирована.');
}

function exportBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `library-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  showToast('Резервная копия сохранена.');
}

function importBackup(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (parsed.books) {
        state = { ...state, ...parsed };
        runFullReflow(false);
        initApp();
        showToast(`Восстановлено и распределено книг: ${state.books.length}`);
      }
    } catch (_) {
      showToast('Неверный формат файла резервной копии.');
    }
  };
  reader.readAsText(file);
}

function mergeBooksBatch(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      const incomingBooks = Array.isArray(parsed) ? parsed : (parsed.books || []);
      const incomingCols = Array.isArray(parsed.collections) ? parsed.collections : [];

      for (const col of incomingCols) {
        if (!state.collections.find(c => c.id === col.id || (c.title === col.title && c.author === col.author))) {
          state.collections.push(col);
        }
      }

      let addedCount = 0;
      for (const b of incomingBooks) {
        if (!state.books.find(existing => existing.id === b.id)) {
          state.books.push({
            id: b.id || ('batch-' + Date.now() + '-' + addedCount),
            title: b.title || 'Без названия',
            author: b.author || 'Автор неизвестен',
            genre: state.settings.genreOrder.includes(b.genre) ? b.genre : DEFAULT_GENRES[0],
            collectionId: b.collectionId || null,
            volumeNumber: b.volumeNumber || null,
            height: Number(b.height || b.height_cm) || 21.0,
            width: Number(b.width || b.width_cm) || 14.0,
            thickness: Number(b.thickness || b.thickness_cm) || 2.5,
            binding: b.binding || 'normal',
            annotation: b.annotation || '',
            isPinned: !!b.isPinned
          });
          addedCount++;
        }
      }

      populateCollectionSelect();
      runFullReflow(true);
      renderCollections();
      showToast(`Добавлено и распределено книг из пакета: ${addedCount} шт.`);
    } catch (err) {
      showToast('Ошибка чтения JSON-пакета книг.');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

// ============================================================================
// ПАКЕТНОЕ РАСПОЗНАВАНИЕ СТОПКИ КНИГ (ПРЕДЗАПОЛНЕННЫЙ СПИСОК)
// ============================================================================
function openBatchStackReview(booksList) {
  state.batchItems = booksList.map((info, idx) => {
    const isSeries = Boolean(info.is_collected_works || info.series_name);
    const seriesType = isSeries ? (info.series_type === 'publisher' ? 'publisher' : 'author') : 'none';
    return {
      tempId: 'tmp-' + Date.now() + '-' + idx,
      title: info.title || '',
      author: info.author || '',
      genre: state.settings.genreOrder.includes(info.genre) ? info.genre : DEFAULT_GENRES[0],
      isSeries,
      seriesType,
      seriesName: isSeries ? (info.series_name || (seriesType === 'publisher' ? 'Издательская серия' : `Собрание сочинений (${info.author || 'без автора'})`)) : '',
      volumeNumber: isSeries ? (Number(info.volume_number) || null) : null,
      height: Number(info.height_cm) || 21.0,
      width: Number(info.width_cm) || 14.0,
      thickness: Number(info.thickness_cm) || 2.5,
      binding: info.binding || 'normal',
      annotation: info.annotation || '',
      status: 'unread',
      reaction: 'none',
      rating: 0
    };
  });

  document.getElementById('book-form').style.display = 'none';
  document.getElementById('batch-stack-container').style.display = 'block';
  renderBatchStack();
}

function clearBatchStack() {
  state.batchItems = [];
  document.getElementById('batch-stack-container').style.display = 'none';
  document.getElementById('book-form').style.display = 'block';
}

function addEmptyBatchRow() {
  state.batchItems.push({
    tempId: 'tmp-' + Date.now(),
    title: '',
    author: '',
    genre: DEFAULT_GENRES[0],
    isSeries: false,
    seriesType: 'none',
    seriesName: '',
    volumeNumber: null,
    height: 21.0,
    width: 14.0,
    thickness: 2.5,
    binding: 'normal',
    annotation: '',
    status: 'unread',
    reaction: 'none',
    rating: 0
  });
  renderBatchStack();
}

function removeBatchItem(idx) {
  state.batchItems.splice(idx, 1);
  if (state.batchItems.length === 0) {
    clearBatchStack();
  } else {
    renderBatchStack();
  }
}

function updateBatchField(idx, field, val) {
  if (!state.batchItems[idx]) return;
  state.batchItems[idx][field] = val;
  if (field === 'seriesType') {
    state.batchItems[idx].isSeries = (val !== 'none');
    if (val === 'author' && !state.batchItems[idx].seriesName) {
      state.batchItems[idx].seriesName = `Собрание сочинений (${state.batchItems[idx].author || 'новая папка'})`;
    } else if (val === 'publisher' && !state.batchItems[idx].seriesName) {
      state.batchItems[idx].seriesName = 'Издательская серия';
    }
    renderBatchStack();
  }
}

function toggleBatchSeriesMode(idx, targetType) {
  const item = state.batchItems[idx];
  if (!item) return;
  if (item.isSeries && item.seriesType === targetType) {
    item.isSeries = false;
    item.seriesType = 'none';
  } else {
    item.isSeries = true;
    item.seriesType = targetType;
    if (!item.seriesName) {
      item.seriesName = targetType === 'publisher'
        ? 'Библиотека советской литературы'
        : `Собрание сочинений (${item.author || 'новая папка'})`;
    }
  }
  renderBatchStack();
}

function toggleBatchQuickReaction(idx, reaction) {
  const item = state.batchItems[idx];
  if (!item) return;
  item.reaction = item.reaction === reaction ? 'none' : reaction;
  if (item.reaction === 'like' && item.status === 'unread') {
    item.status = 'read';
  }
  renderBatchStack();
}

function toggleBatchQuickStatus(idx, status) {
  const item = state.batchItems[idx];
  if (!item) return;
  item.status = item.status === status ? 'unread' : status;
  renderBatchStack();
}

function cycleBatchBinding(idx) {
  const item = state.batchItems[idx];
  if (!item) return;
  const order = ['normal', 'beautiful', 'worn'];
  item.binding = order[(order.indexOf(item.binding) + 1) % order.length];
  renderBatchStack();
}

function renderBatchStack() {
  document.getElementById('batch-count').textContent = state.batchItems.length;
  const container = document.getElementById('batch-items-list');
  const genreOpts = (selected) => state.settings.genreOrder.map(g =>
    `<option value="${escapeHtml(g)}" ${g === selected ? 'selected' : ''}>${escapeHtml(g)}</option>`
  ).join('');

  container.innerHTML = state.batchItems.map((item, idx) => {
    const bindLabel = item.binding === 'beautiful' ? 'Красивый переплёт' : item.binding === 'worn' ? 'Потрёпанный' : 'Обычный переплёт';
    const isPub = item.isSeries && item.seriesType === 'publisher';
    const isAuthCol = item.isSeries && item.seriesType !== 'publisher';
    const tagText = isPub
      ? `Серия издания: ${escapeHtml(item.seriesName || 'Серия')}${item.volumeNumber ? ` (Вып.${item.volumeNumber})` : ''}`
      : `Собр. соч. автора: ${escapeHtml(item.seriesName || 'Папка')}${item.volumeNumber ? ` (Т.${item.volumeNumber})` : ''}`;

    return `
      <div class="batch-item-card ${item.isSeries ? 'is-series' : ''}">
        <div class="batch-item-top">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span class="batch-num">#${idx + 1}</span>
            ${item.isSeries ? `<span class="series-tag ${isPub ? 'publisher-tag' : ''}">${tagText}</span>` : ''}
          </div>
          <button type="button" class="btn btn-sm" style="padding:2px 8px;" onclick="removeBatchItem(${idx})" title="Убрать из стопки">Убрать</button>
        </div>

        <div class="form-grid" style="margin-bottom:6px;">
          <input type="text" value="${escapeHtml(item.title)}" placeholder="Название книги" onchange="updateBatchField(${idx}, 'title', this.value)" />
          <input type="text" value="${escapeHtml(item.author)}" placeholder="Автор" onchange="updateBatchField(${idx}, 'author', this.value)" />
          <select onchange="updateBatchField(${idx}, 'genre', this.value)">${genreOpts(item.genre)}</select>
        </div>

        <div class="quick-pills">
          <button type="button" class="q-pill ${item.reaction === 'like' ? 'active-like' : ''}" onclick="toggleBatchQuickReaction(${idx}, 'like')">Люблю</button>
          <button type="button" class="q-pill ${item.status === 'want' ? 'active-want' : ''}" onclick="toggleBatchQuickStatus(${idx}, 'want')">Хочу прочитать</button>
          <button type="button" class="q-pill ${item.status === 'read' ? 'active-read' : ''}" onclick="toggleBatchQuickStatus(${idx}, 'read')">Прочитано</button>
          <button type="button" class="q-pill ${item.reaction === 'dislike' ? 'active-dislike' : ''}" onclick="toggleBatchQuickReaction(${idx}, 'dislike')">Не моё</button>
          <button type="button" class="q-pill ${isAuthCol ? 'active-series' : ''}" onclick="toggleBatchSeriesMode(${idx}, 'author')">Собр. соч. автора</button>
          <button type="button" class="q-pill ${isPub ? 'active-pub-series' : ''}" onclick="toggleBatchSeriesMode(${idx}, 'publisher')">Издательская серия</button>
          <button type="button" class="q-pill ${item.binding !== 'normal' ? 'active-bind' : ''}" onclick="cycleBatchBinding(${idx})">${bindLabel}</button>
          <input type="number" min="0" max="10" value="${item.rating || ''}" placeholder="1–10" title="Оценка 1–10" style="width:62px; padding:4px 6px; font-size:11px;" onchange="updateBatchField(${idx}, 'rating', Number(this.value) || 0)" />
        </div>

        ${item.isSeries ? `
          <div class="series-inline-box">
            <input type="text" list="collections-datalist" value="${escapeHtml(item.seriesName)}" placeholder="${isPub ? 'Название серии (напр. Библиотека советской литературы)' : 'Название собрания сочинений автора'}" onchange="updateBatchField(${idx}, 'seriesName', this.value)" />
            <input type="number" min="1" max="200" value="${item.volumeNumber || ''}" placeholder="Том" title="Номер тома / выпуска" onchange="updateBatchField(${idx}, 'volumeNumber', Number(this.value) || null)" />
          </div>
        ` : ''}
      </div>
    `;
  }).join('');
}

function saveAllBatchBooks() {
  const member = getActiveMember();
  if (!member.canScan && member.role !== 'admin') {
    return showToast('У вашего профиля нет прав на добавление книг.');
  }

  const addedBooks = [];
  state.batchItems.forEach((item, idx) => {
    if (!item.title.trim()) return;
    const sType = item.seriesType === 'publisher' ? 'publisher' : 'author';
    const collectionId = item.isSeries
      ? getOrCreateCollectionFolder(
          item.seriesName || (sType === 'publisher' ? 'Издательская серия' : `Собрание сочинений (${item.author})`),
          item.author,
          item.genre,
          item.volumeNumber,
          sType
        )
      : null;

    const book = {
      id: 'book-' + Date.now() + '-' + idx,
      title: item.title.trim(),
      author: item.author.trim() || 'Автор неизвестен',
      genre: item.genre,
      collectionId,
      volumeNumber: item.isSeries ? (Number(item.volumeNumber) || null) : null,
      height: Number(item.height) || 21.0,
      width: Number(item.width) || 14.0,
      thickness: Number(item.thickness) || 2.5,
      binding: item.binding || 'normal',
      annotation: item.annotation || '',
      cabinetId: null,
      shelfNumber: null,
      rowPosition: 'front',
      isPinned: false,
      createdAt: new Date().toISOString()
    };

    state.books.push(book);
    state.reviews[`${book.id}_${member.id}`] = {
      status: item.status || 'unread',
      reaction: item.reaction || 'none',
      rating: Number(item.rating) || 0
    };
    addedBooks.push(book);
  });

  if (addedBooks.length === 0) {
    return showToast('Заполните название хотя бы у одной книги.');
  }

  const { shifts } = runFullReflow(false);
  renderCollections();
  clearBatchStack();

  const banner = document.getElementById('just-placed-box');
  const header = document.getElementById('just-placed-header');
  const coords = document.getElementById('just-placed-coords');
  const details = document.getElementById('just-placed-details');
  banner.style.display = 'block';

  header.textContent = `Добавлено книг из стопки: ${addedBooks.length} шт.`;
  coords.textContent = 'Распределение по шкафам:';
  details.innerHTML = addedBooks.map(b => {
    const loc = b.cabinetId ? `<b>${b.cabinetId} → Полка ${b.shelfNumber}</b> (${rowLabelRu(b.rowPosition)})` : `Отложить отдельно (${b.asideReason || 'не хватило места'})`;
    const colObj = b.collectionId ? state.collections.find(c => c.id === b.collectionId) : null;
    const colBadge = colObj ? (colObj.seriesType === 'publisher' ? ` • Серия: ${escapeHtml(colObj.title)}` : ` • Собр. соч.: ${escapeHtml(colObj.title)}`) : '';
    return `<div class="placed-batch-row"><b>${escapeHtml(b.title)}</b> (${escapeHtml(b.author)}) → ${loc}${colBadge}</div>`;
  }).join('') + (shifts.length > 0 ? `<div style="margin-top:6px; color:var(--cognac);">Сдвинулось ранее стоявших книг: ${shifts.length}. <a href="#" style="color:var(--brown-espresso); font-weight:700;" onclick="openShiftPlanModal(window._lastShifts); return false;">Посмотреть план сдвига</a></div>` : '');
  window._lastShifts = shifts;

  if (addedBooks[0]?.cabinetId) {
    state.selectedCabinetId = addedBooks[0].cabinetId;
  }
}

// ============================================================================
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ И ДЕМО-ЗАПОЛНЕНИЕ
// ============================================================================
function populateGenreSelects() {
  const opts = state.settings.genreOrder.map(g => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join('');
  document.getElementById('f-genre').innerHTML = opts;
  document.getElementById('filter-genre').innerHTML = `<option value="">Все жанры</option>` + opts;
}

function populateCollectionSelect() {
  const dl = document.getElementById('collections-datalist');
  if (dl) {
    dl.innerHTML = state.collections.map(c => `<option value="${escapeHtml(c.title)}"></option>`).join('');
  }
}

function getGenreColor(genre) {
  const idx = state.settings.genreOrder.indexOf(genre);
  return GENRE_COLORS[(idx >= 0 ? idx : 0) % GENRE_COLORS.length];
}

function rowLabelRu(row) {
  if (row === 'back') return 'задний ряд';
  if (row === 'middle') return 'средний ряд';
  if (row === 'aside') return 'отложено отдельно';
  return 'передний ряд';
}

function statusLabelRu(s) {
  return { read: 'Прочитано', reading: 'Читаю', want: 'Хочу прочитать', unread: 'Не прочитано' }[s] || s;
}

function bindingLabel(b) {
  return { beautiful: 'Красивый', worn: 'Потрёпанный', normal: 'Обычный' }[b] || '';
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function openModal(html) {
  document.getElementById('modal-content').innerHTML = html;
  document.getElementById('modal-backdrop').classList.add('open');
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.remove('open');
}

function closeModalOnBackdrop(e) {
  if (e.target.id === 'modal-backdrop') closeModal();
}

function seedDemoBooks() {
  const colAuthorId = 'col-dostoevsky';
  if (!state.collections.find(c => c.id === colAuthorId)) {
    state.collections.push({
      id: colAuthorId,
      title: 'Собрание сочинений в 10 томах (1956 г.)',
      seriesType: 'author',
      author: 'Достоевский Ф.М.',
      genre: 'Классика русская',
      totalVolumes: 10
    });
  }

  const colPubId = 'col-soviet-series';
  if (!state.collections.find(c => c.id === colPubId)) {
    state.collections.push({
      id: colPubId,
      title: 'Библиотека советской литературы',
      seriesType: 'publisher',
      author: 'Разные авторы (серия)',
      genre: 'Классика русская',
      totalVolumes: 0
    });
  }

  const samples = [
    { title: 'Преступление и наказание', author: 'Достоевский Ф.М.', genre: 'Классика русская', collectionId: colAuthorId, volumeNumber: 5, height: 21.5, width: 14.0, thickness: 3.2, binding: 'beautiful', reaction: 'like', rating: 10 },
    { title: 'Идиот', author: 'Достоевский Ф.М.', genre: 'Классика русская', collectionId: colAuthorId, volumeNumber: 6, height: 21.5, width: 14.0, thickness: 3.4, binding: 'beautiful', reaction: 'like', rating: 9 },
    { title: 'Братья Карамазовы', author: 'Достоевский Ф.М.', genre: 'Классика русская', collectionId: colAuthorId, volumeNumber: 9, height: 21.5, width: 14.0, thickness: 3.8, binding: 'worn', reaction: 'none', rating: 0 },
    { title: 'Тихий Дон', author: 'Шолохов М.А.', genre: 'Классика русская', collectionId: colPubId, volumeNumber: 1, height: 21.0, width: 14.0, thickness: 3.5, binding: 'beautiful', reaction: 'like', rating: 9 },
    { title: 'Молодая гвардия', author: 'Фадеев А.А.', genre: 'Классика русская', collectionId: colPubId, volumeNumber: 2, height: 21.0, width: 14.0, thickness: 3.1, binding: 'normal', reaction: 'none', rating: 0 },
    { title: 'Русский лес', author: 'Леонов Л.М.', genre: 'Классика русская', collectionId: colPubId, volumeNumber: 3, height: 21.0, width: 14.0, thickness: 3.3, binding: 'normal', reaction: 'none', rating: 0 },
    { title: 'Мастер и Маргарита', author: 'Булгаков М.А.', genre: 'Классика русская', height: 21.0, width: 13.5, thickness: 2.8, binding: 'beautiful', reaction: 'like', rating: 10 },
    { title: 'Граф Монте-Кристо', author: 'Дюма А.', genre: 'Классика зарубежная', height: 22.0, width: 14.5, thickness: 4.5, binding: 'beautiful', reaction: 'like', rating: 9 },
    { title: 'Властелин Колец: Братство Кольца', author: 'Толкин Дж.Р.Р.', genre: 'Фэнтези', height: 21.5, width: 14.0, thickness: 3.0, binding: 'beautiful', reaction: 'like', rating: 10 },
    { title: 'Дюна', author: 'Герберт Ф.', genre: 'Фантастика', height: 21.0, width: 14.0, thickness: 3.6, binding: 'normal', status: 'want', rating: 0 },
    { title: 'Наруто. Том 1 (покетбук)', author: 'Кисимото М.', genre: 'Манга и комиксы', height: 18.0, width: 12.0, thickness: 1.6, binding: 'normal', reaction: 'like', rating: 8 },
    { title: 'Большой атлас анатомии человека (формат А4, на 1-ю полку)', author: 'Сапин М.Р.', genre: 'Медицина и здоровье', height: 29.5, width: 21.5, thickness: 3.0, binding: 'beautiful', reaction: 'like', rating: 9 }
  ];

  const member = getActiveMember();
  samples.forEach((s, i) => {
    const id = 'demo-' + Date.now() + '-' + i;
    state.books.push({
      id,
      title: s.title,
      author: s.author,
      genre: s.genre,
      collectionId: s.collectionId || null,
      volumeNumber: s.volumeNumber || null,
      height: s.height,
      width: s.width,
      thickness: s.thickness,
      binding: s.binding,
      annotation: 'Тестовая книга для проверки расстановки по шкафам П1–П11.',
      isPinned: false
    });
    state.reviews[`${id}_${member.id}`] = {
      status: s.status || 'read',
      reaction: s.reaction || 'none',
      rating: s.rating || 0
    };
  });

  populateCollectionSelect();
  runFullReflow(false);
  renderCollections();
  showToast('Добавлено 12 тестовых книг (включая собрание автора и издательскую серию).');
}

window.addEventListener('DOMContentLoaded', initApp);


// ============================================================================
// ШАГ 2 И ШАГ 3: ИИ-РЕДАКТОР РАССТАНОВКИ (aiVerifyAndRefinePlacement),
// ЖЁСТКАЯ ФИЗИЧЕСКАЯ ВАЛИДАЦИЯ ПО САНТИМЕТРАМ И ЧИСТЫЙ ОФЛАЙН-РЕЖИМ
// ============================================================================
const DEFAULT_PLACEMENT_PREFS_TEXT = 'Строго один шкаф — один жанр (не смешивать разные жанры в одном шкафу). Все собрания сочинений и серийные издания типа «Всемирки» (БВЛ) помечаются единым цветом и ставятся подряд в одном месте. Русская классика — в самые большие шкафы П3 или П4. Левая часть комнаты (П1–П5) — старая и классическая литература (русская и зарубежная классика), правая часть (П6–П11) — современная литература и остальные жанры. Красивые переплёты — строго на передний план, потрёпанные — назад. Детские книги (в т.ч. детские сказки) — крупного удлинённого формата: в узкий шкаф П1 ставить нельзя, всё детское — рядом в одном месте (П2–П4 / соседние шкафы), высокие детские книги — на 1-е (верхние) полки. П1 (крайний левый, узкий 13.2 см, 1 ряд) — заполняется в последнюю очередь узкими книгами (фантастика, манга, покетбуки шириной до 13.2 см), детские книги сюда не ставятся. П2 (над столом), П6, П7, П8 (глубина 27 см) — до 2 рядов; глубокие шкафы П3, П4, П5, П9, П10, П11 (41–41.5 см) — до 3 рядов.';

function resetDefaultPlacementPrefs() {
  state.settings.placementPreferences = DEFAULT_PLACEMENT_PREFS_TEXT;
  saveState();
  renderSettingsUI();
  showToast('Чек-лист пожеланий восстановлен.');
}

function disableAiAndSwitchOffline() {
  state.settings.geminiApiKey = '';
  state.settings.aiMode = false;
  saveState();
  renderTopBar();
  renderSettingsUI();
  showToast('API-ключ очищен. Приложение переведено в полностью автономный офлайн-режим без сетевых запросов.');
}

function isAiNetworkAllowed() {
  return Boolean(state.settings.aiMode && state.settings.geminiApiKey && state.settings.geminiApiKey.trim().length > 5);
}

// Снимок текущего заполнения всех 90 полок (с точностью до 0.1 см по рядам и зонам высоты)
function computeShelfOccupancySnapshot(booksList) {
  const shelves = buildAllShelves();
  const shelfMap = Object.fromEntries(shelves.map(s => [s.key, s]));
  for (const sh of shelves) {
    sh.booksByRow = { front: [], middle: [], back: [] };
  }

  for (const b of booksList) {
    if (!b.cabinetId || !b.shelfNumber) continue;
    const sh = shelfMap[`${b.cabinetId}-${b.shelfNumber}`];
    if (!sh) continue;
    const row = (b.rowPosition === 'back' || b.rowPosition === 'middle') ? b.rowPosition : 'front';
    occupyShelfSpace(sh, b, row);
    sh.booksByRow[row].push(b);
  }
  return { shelves, shelfMap };
}

// Физическая валидация одной или пачки перестановок ИИ на виртуальной копии библиотеки
function validateAndSimulateAiEdits(proposedEdits) {
  const virtualBooks = state.books.map(b => ({ ...b }));
  const vBookMap = Object.fromEntries(virtualBooks.map(b => [b.id, b]));
  const validRows = new Set(['front', 'middle', 'back']);

  const accepted = [];
  const rejected = [];

  for (const edit of proposedEdits) {
    if (!edit || !edit.bookId || !vBookMap[edit.bookId]) {
      rejected.push({ edit, reason: 'Книга с таким ID не найдена в базе' });
      continue;
    }
    const book = vBookMap[edit.bookId];
    const targetCab = String(edit.toCabinetId || '').trim().toUpperCase();
    const targetShelfNum = Number(edit.toShelfNumber);
    const targetRow = validRows.has(edit.toRowPosition) ? edit.toRowPosition : 'front';

    const cabTpl = CABINET_TEMPLATES.find(c => c.id === targetCab);
    if (!cabTpl) {
      rejected.push({ edit, book, reason: `Несуществующий шкаф «${targetCab}»` });
      continue;
    }
    if (!Number.isInteger(targetShelfNum) || targetShelfNum < 1 || targetShelfNum > cabTpl.shelvesCount) {
      rejected.push({ edit, book, reason: `В шкафу ${targetCab} нет полки №${targetShelfNum} (всего ${cabTpl.shelvesCount})` });
      continue;
    }
    if (book.isPinned && !edit.forcePinned) {
      rejected.push({ edit, book, reason: 'Книга закреплена пользователем вручную' });
      continue;
    }

    const oldLoc = book.cabinetId
      ? `${book.cabinetId} → полка ${book.shelfNumber} (${rowLabelRu(book.rowPosition)})`
      : 'Без места';
    const newLoc = `${targetCab} → полка ${targetShelfNum} (${rowLabelRu(targetRow)})`;

    if (oldLoc === newLoc) {
      continue;
    }

    // Проверяем физику целевой полки с учётом всех остальных книг
    const otherBooks = virtualBooks.filter(x => x.id !== book.id);
    const { shelfMap } = computeShelfOccupancySnapshot(otherBooks);
    const sh = shelfMap[`${targetCab}-${targetShelfNum}`];

    const h = Number(book.height) || 21.0;
    const w = Number(book.width) || 14.0;
    const t = Number(book.thickness) || 2.5;

    if (targetCab === 'П1' && String(book.genre || '').toLowerCase().includes('детск')) {
      rejected.push({ edit, book, reason: `Детские книги запрещено ставить в узкий шкаф П1 (13.2 см, над столом)` });
      continue;
    }
    if (targetRow === 'back' && !sh.isDeep) {
      rejected.push({ edit, book, reason: `Полка ${targetCab}-${targetShelfNum} узкая (${sh.depth} см) — заднего ряда нет` });
      continue;
    }
    if (targetRow === 'middle' && !sh.isTripleRow) {
      rejected.push({ edit, book, reason: `Полка ${targetCab}-${targetShelfNum} вмещает максимум ${sh.rowsCapacity} ряд(а) — среднего ряда нет` });
      continue;
    }
    if (w > sh.depth) {
      rejected.push({ edit, book, reason: `Ширина книги (${w} см) больше глубины полки ${targetCab}-${targetShelfNum} (${sh.depth} см${sh.hasPipe ? ', труба' : ''})` });
      continue;
    }
    if (h > sh.h2) {
      rejected.push({ edit, book, reason: `Высота книги (${h} см) больше высоты полки ${targetCab}-${targetShelfNum} (${sh.h2} см)` });
      continue;
    }

    const fits = tryFitStanding(sh, h, t, targetRow);
    if (!fits) {
      const rem = targetRow === 'front'
        ? (sh.frontCenterFree + sh.frontEdgeFree)
        : targetRow === 'middle'
          ? (sh.middleCenterFree + sh.middleEdgeFree)
          : (sh.backCenterFree + sh.backEdgeFree);
      rejected.push({
        edit,
        book,
        reason: `Не хватает свободных сантиметров в ${rowLabelRu(targetRow)} на ${targetCab}-${targetShelfNum} (нужно ${t} см, свободно ${rem.toFixed(1)} см или мешают бруски H1=${sh.h1} см)`
      });
      continue;
    }

    book.cabinetId = targetCab;
    book.shelfNumber = targetShelfNum;
    book.rowPosition = targetRow;
    book.asideReason = null;

    accepted.push({
      bookId: book.id,
      book,
      fromCabinetId: state.books.find(x => x.id === book.id)?.cabinetId || null,
      fromShelfNumber: state.books.find(x => x.id === book.id)?.shelfNumber || null,
      fromRowPosition: state.books.find(x => x.id === book.id)?.rowPosition || 'aside',
      fromLabel: oldLoc,
      toCabinetId: targetCab,
      toShelfNumber: targetShelfNum,
      toRowPosition: targetRow,
      toLabel: newLoc,
      reason: String(edit.reason || 'Улучшение расстановки по пожеланиям').trim()
    });
  }

  return { accepted, rejected };
}

async function aiVerifyAndRefinePlacement() {
  if (!isAiNetworkAllowed()) {
    openModal(`
      <div class="card-header">
        <div class="card-title">Автономный режим (без ИИ)</div>
        <button class="btn btn-sm" onclick="closeModal()">Закрыть</button>
      </div>
      <p style="font-size:13px; margin-bottom:10px;">Сейчас приложение работает в полностью автономном офлайн-режиме и не отправляет сетевых запросов в Gemini.</p>
      <p class="muted" style="margin-bottom:12px;">Чтобы запустить ИИ-проверку и улучшение расстановки, вставьте бесплатный Gemini API Key в настройках и включите режим ИИ.</p>
      <div style="display:flex; gap:8px;">
        <button class="btn btn-primary btn-block" onclick="closeModal(); switchTab('settings');">Открыть настройки</button>
        <button class="btn" onclick="closeModal(); runFullReflow(true);">Локальный пересчёт</button>
      </div>
    `);
    return;
  }

  if (state.books.length === 0) {
    showToast('В каталоге пока нет книг для проверки.');
    return;
  }

  // Шаг 1: гарантируем, что базовый алгоритм computePlacement уже построил физически валидную основу
  computePlacement(state.books, true);
  saveState();
  renderCabinetStrip();
  renderActiveCabinet();

  const { shelves } = computeShelfOccupancySnapshot(state.books);
  const colMap = Object.fromEntries(state.collections.map(c => [c.id, c]));

  const booksSummary = state.books.map(b => ({
    id: b.id,
    t: b.title,
    a: b.author,
    s: b.collectionId ? (colMap[b.collectionId]?.title || '') : '',
    v: b.volumeNumber || null,
    g: b.genre,
    b: b.binding || 'normal',
    sz: `${b.height}x${b.width}x${b.thickness}`,
    p: b.isPinned ? 1 : 0,
    loc: b.cabinetId ? `${b.cabinetId}-${b.shelfNumber}-${b.rowPosition === 'back' ? 'B' : 'F'}` : null
  }));

  const shelvesSummary = shelves.map(sh => ({
    cab: sh.cabinetId,
    shelf: sh.shelfNumber,
    depth_cm: sh.depth,
    h1_cm: sh.h1 === 999 ? 'unlimited' : sh.h1,
    h2_cm: sh.h2 === 999 ? 'unlimited' : sh.h2,
    rows: sh.rowsCapacity,
    pipe: sh.hasPipe,
    free_cm: {
      front: +(sh.frontCenterFree + sh.frontEdgeFree).toFixed(1),
      middle: sh.isTripleRow ? +(sh.middleCenterFree + sh.middleEdgeFree).toFixed(1) : 0,
      back: sh.isDeep ? +(sh.backCenterFree + sh.backEdgeFree).toFixed(1) : 0
    },
    genres_here: [...new Set([
      ...sh.booksByRow.front,
      ...sh.booksByRow.middle,
      ...sh.booksByRow.back
    ].map(b => b.genre))]
  }));

  const wishlist = (state.settings.placementPreferences || DEFAULT_PLACEMENT_PREFS_TEXT).trim();

  openModal(`
    <div class="card-header">
      <div class="card-title">Шаг 2: ИИ-аудит расстановки</div>
    </div>
    <p style="font-size:13px; margin-bottom:8px;">Базовый алгоритм (Шаг 1) выполнил расчёт по сантиметрам для <b>${state.books.length}</b> книг.</p>
    <p class="muted">Отправляем схему шкафов П1–П11 и ваш чек-лист пожеланий в Gemini для поиска точечных улучшений...</p>
  `);

  const prompt = `Ты — главный библиотекарь-аудитор домашней библиотеки (шкафы П1–П11, всего 90 полок).
Базовый алгоритм уже расставил книги по физическим размерам. Твоя задача — проверить текущую расстановку по чек-листу пожеланий хозяйки и предложить ТОЛЬКО точечные, физически возможные перестановки (не выдумывая несуществующих шкафов или полок).

ЧЕК-ЛИСТ ПОЖЕЛАНИЙ:
${wishlist}

ТЕКУЩЕЕ СОСТОЯНИЕ ПОЛОК (остаток свободных сантиметров по рядам front / middle / back):
${JSON.stringify(shelvesSummary)}

СПИСОК ВСЕХ КНИГ И ИХ ТЕКУЩИХ МЕСТ:
${JSON.stringify(booksSummary)}

ПРАВИЛА ОТВЕТА:
1. Не трогай книги с "pinned": true.
2. Учитывай толщину книг (третье число в size_cm) и свободные сантиметры free_cm на целевой полке.
3. Проверь: не разорваны ли многотомники и серии («Всемирка» / БВЛ, собрания сочинений), стоят ли красивые переплёты ("beautiful") в переднем ряду ("front"), а потрёпанные ("worn") — в заднем ("back"), нет ли мешанины жанров в одном шкафу, стоит ли русская классика в П3/П4, а высокие книги — на 1-х полках.
4. Верни ТОЛЬКО валидный JSON-объект без markdown-обёртки вида:
{
  "summary": "Краткий вывод аудита на русском языке (2-3 предложения: что уже хорошо и что улучшено)",
  "moves": [
    {
      "bookId": "точный id книги из списка",
      "toCabinetId": "П3",
      "toShelfNumber": 4,
      "toRowPosition": "front",
      "reason": "Краткое понятное объяснение на русском языке, зачем переносим"
    }
  ]
}
Если расстановка уже оптимальна и улучшать нечего, верни "moves": [].`;

  try {
    const apiKey = encodeURIComponent(state.settings.geminiApiKey.trim());
    const models = ['gemini-3.8-flash', 'gemini-4-hydrogen', 'gemini-3.5-flash-lite'];
    let data = null;
    let lastErr = '';

    for (const model of models) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      let resp = null;
      let attemptOk = false;

      for (let attempt = 0; attempt < 3; attempt++) {
        const controller = new AbortController();
        const timerId = setTimeout(() => controller.abort(), 45000);
        try {
          resp = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { temperature: 0.15 }
            })
          });
        } finally {
          clearTimeout(timerId);
        }

        if (resp.ok) {
          data = await resp.json();
          attemptOk = true;
          break;
        }

        const errText = await resp.text();
        lastErr = `${model} (попытка ${attempt + 1}/3) — HTTP ${resp.status}: ${errText.slice(0, 140)}`;

        // При временной перегрузке сервера (503 / 429) ждём и повторяем попытку на той же модели
        if ((resp.status === 503 || resp.status === 429) && attempt < 2) {
          await new Promise(r => setTimeout(r, 1200 * (attempt + 1)));
          continue;
        }
        break;
      }

      if (attemptOk) break;
      if (resp && resp.status !== 404 && resp.status !== 429 && resp.status !== 503) {
        throw new Error(lastErr);
      }
    }

    if (!data) {
      throw new Error(lastErr || 'Не удалось получить ответ от Gemini API');
    }

    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const cleaned = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleaned);

    const summary = String(parsed.summary || 'Анализ расстановки завершён.').trim();
    const moves = Array.isArray(parsed.moves) ? parsed.moves : [];

    // Жёсткая физическая перепроверка каждой правки ИИ по сантиметрам и глубине
    const { accepted, rejected } = validateAndSimulateAiEdits(moves);
    window._pendingAiRefinement = { summary, accepted, rejected };

    openAiRefinementDiffModal(summary, accepted, rejected);
  } catch (err) {
    console.error(err);
    openModal(`
      <div class="card-header">
        <div class="card-title">Ошибка связи с Gemini AI</div>
        <button class="btn btn-sm" onclick="closeModal()">Закрыть</button>
      </div>
      <p style="font-size:13px; color:var(--terracotta); margin-bottom:10px;">${escapeHtml(err.message || 'Проверьте API-ключ или подключение к интернету.')}</p>
      <p class="muted" style="margin-bottom:12px;">Сервер Gemini не ответил вовремя или временно перегружен. Базовая расстановка для всех ваших книг уже выполнена и сохранена в базе — нажмите «Понятно» и продолжайте работу или повторите проверку позже.</p>
      <button class="btn btn-primary btn-block" onclick="closeModal()">Понятно</button>
    `);
  }
}

function openAiRefinementDiffModal(summary, accepted, rejected) {
  const acceptedHtml = accepted.length === 0
    ? `<div style="padding:10px; background:var(--sage-soft); border:1px solid var(--sage); border-radius:8px; font-size:13px; color:var(--brown-espresso); margin-bottom:10px;">
        Физически корректных перестановок не требуется — текущая расстановка уже соответствует вашим пожеланиям.
       </div>`
    : accepted.map((item, idx) => `
      <label style="display:block; padding:10px; background:var(--bg); border:1px solid var(--border); border-radius:8px; margin-bottom:8px; cursor:pointer;">
        <div style="display:flex; align-items:flex-start; gap:8px;">
          <input type="checkbox" class="ai-move-checkbox" data-idx="${idx}" checked style="width:auto; margin-top:3px;" />
          <div style="flex:1;">
            <div style="font-weight:700; font-size:13px; color:var(--brown-espresso);">
              ${escapeHtml(item.book.title)} <span class="muted" style="font-weight:400;">(${escapeHtml(item.book.author)})</span>
            </div>
            <div style="font-size:12px; color:var(--cognac); font-weight:600; margin:3px 0;">
              ${escapeHtml(item.fromLabel)} → ${escapeHtml(item.toLabel)}
            </div>
            <div class="muted" style="font-size:12px;">${escapeHtml(item.reason)}</div>
          </div>
        </div>
      </label>
    `).join('');

  const rejectedHtml = rejected.length > 0
    ? `<details style="margin-top:8px; margin-bottom:12px;">
        <summary class="muted" style="cursor:pointer; font-size:12px;">Отклонено программой по физике полок: ${rejected.length} (нажмите, чтобы посмотреть)</summary>
        <div style="margin-top:6px;">
          ${rejected.map(r => `
            <div style="padding:7px 9px; background:var(--terracotta-soft); border-radius:6px; font-size:11px; margin-bottom:5px;">
              <b>${escapeHtml(r.book ? r.book.title : (r.edit?.bookId || 'Книга'))}</b>: ${escapeHtml(r.reason)}
            </div>
          `).join('')}
        </div>
      </details>`
    : '';

  openModal(`
    <div class="card-header">
      <div>
        <div class="card-title">Предпросмотр правок ИИ (${accepted.length})</div>
        <div class="muted">Каждая перестановка перепроверена по сантиметрам, глубине и высоте полок</div>
      </div>
      <button class="btn btn-sm" onclick="closeModal()">Отмена</button>
    </div>

    <div style="padding:10px; background:var(--bg-elevated); border-radius:8px; font-size:13px; margin-bottom:12px;">
      <b>Вывод аудитора:</b> ${escapeHtml(summary)}
    </div>

    <div style="max-height:50vh; overflow-y:auto; margin-bottom:10px;">
      ${acceptedHtml}
      ${rejectedHtml}
    </div>

    ${accepted.length > 0 ? `
      <div style="display:flex; gap:8px;">
        <button class="btn btn-primary btn-block" onclick="applySelectedAiRefinements()">Применить выбранные правки</button>
        <button class="btn" onclick="closeModal()">Отклонить</button>
      </div>
    ` : `
      <button class="btn btn-primary btn-block" onclick="closeModal()">Готово</button>
    `}
  `);
}

function applySelectedAiRefinements() {
  const pending = window._pendingAiRefinement;
  if (!pending || !Array.isArray(pending.accepted)) {
    closeModal();
    return;
  }

  const checkboxes = [...document.querySelectorAll('.ai-move-checkbox')];
  const selectedEdits = checkboxes
    .filter(cb => cb.checked)
    .map(cb => pending.accepted[Number(cb.dataset.idx)])
    .filter(Boolean);

  if (selectedEdits.length === 0) {
    closeModal();
    showToast('Не выбрано ни одной перестановки.');
    return;
  }

  const { accepted: safeToApply } = validateAndSimulateAiEdits(selectedEdits);

  let appliedCount = 0;
  for (const move of safeToApply) {
    const book = state.books.find(b => b.id === move.bookId);
    if (!book) continue;
    book.cabinetId = move.toCabinetId;
    book.shelfNumber = move.toShelfNumber;
    book.rowPosition = move.toRowPosition;
    book.asideReason = null;
    appliedCount++;
  }

  saveState();
  renderCabinetStrip();
  renderActiveCabinet();
  renderCatalog();
  renderTopBar();
  closeModal();

  if (safeToApply[0]?.toCabinetId) {
    state.selectedCabinetId = safeToApply[0].toCabinetId;
    renderCabinetStrip();
    renderActiveCabinet();
  }

  showToast(`Применено и сохранено правок ИИ: ${appliedCount} из ${selectedEdits.length}.`);
}
