(function () {
  const STORAGE_KEY = 'mysli_i_shalosti_v2_modular';
  const ONBOARD_DAY_KEY = 'mysli_i_shalosti_v2_onboard_day';
  const ONBOARD_NIGHT_KEY = 'mysli_i_shalosti_v2_onboard_night';
  const DAY_MS = 24 * 60 * 60 * 1000;

  const SUPABASE_URL = 'https://hnhmdgkhlqpzzyvzkphs.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_M9X-KT8-LulbbfqbfAnhMA_R2we2O8N';
  const SUPABASE_REST_URL = `${SUPABASE_URL}/rest/v1`;

  const S = window.APP_STICKERS || {};
  const BASE_DAY_CATEGORIES = S.BASE_DAY_CATEGORIES || [];
  const NEW_YEAR_DAY_CATEGORY = S.NEW_YEAR_DAY_CATEGORY || { id: 'newyear', label: '🎄 Новый год', stickers: [] };
  const BRUTAL_DAY_CATEGORY = S.BRUTAL_DAY_CATEGORY || { id: 'brutal', label: '💼 Брутал', stickers: [] };
  const LAWN_DAY_CATEGORY = S.LAWN_DAY_CATEGORY || { id: 'lawn', label: '🌿 Газон', stickers: [] };
  const GIRLS_DAY_CATEGORY = S.GIRLS_DAY_CATEGORY || { id: 'girls', label: '🌸 For Girls', stickers: [] };
  const POSTAL_DAY_CATEGORY = S.POSTAL_DAY_CATEGORY || { id: 'postal', label: '📮 Почта', stickers: [] };
  const BIOHAZARD_DAY_CATEGORY = S.BIOHAZARD_DAY_CATEGORY || { id: 'biohazard', label: '☣️ Biohazard', stickers: [] };
  const ROYAL_DAY_CATEGORY = S.ROYAL_DAY_CATEGORY || { id: 'royal', label: '👑 Royal Black', stickers: [] };
  const CATS_DAY_CATEGORY = S.CATS_DAY_CATEGORY || { id: 'cats', label: '🐱 Котята', stickers: [] };
  const MARINE_DAY_CATEGORY = S.MARINE_DAY_CATEGORY || { id: 'marine', label: '🌊 Морской', stickers: [] };
  const ALL_DAY_STICKERS = S.ALL_DAY_STICKERS || [];
  const NIGHT_STICKERS = S.NIGHT_STICKERS || [];
  const DAY_STICKER_MAP = S.DAY_STICKER_MAP || new Map();
  const NIGHT_STICKER_MAP = S.NIGHT_STICKER_MAP || new Map();

  const canvas = document.getElementById('mistCanvas');
  const ctx = canvas.getContext('2d');
  const stickerOverlay = document.getElementById('stickerOverlay');

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function toLocalDatetimeValue(ts) {
    const d = new Date(ts || Date.now());
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function generateAppIcons() {
    try {
      const ic = document.createElement('canvas');
      ic.width = 180;
      ic.height = 180;
      const ictx = ic.getContext('2d');
      const bg = ictx.createRadialGradient(90, 68, 12, 90, 90, 125);
      bg.addColorStop(0, '#f7f9fc');
      bg.addColorStop(0.6, '#dfe7f2');
      bg.addColorStop(1, '#c5d3e6');
      ictx.fillStyle = bg;
      ictx.fillRect(0, 0, 180, 180);

      ictx.fillStyle = '#ffffff';
      ictx.strokeStyle = 'rgba(130,152,184,0.45)';
      ictx.lineWidth = 3;
      ictx.beginPath();
      ictx.arc(90, 94, 46, 0, Math.PI * 2);
      ictx.fill();
      ictx.stroke();

      const dataUrl = ic.toDataURL('image/png');
      const fav = document.getElementById('dynamicFavicon');
      const appIc = document.getElementById('dynamicAppleIcon');
      if (fav) fav.href = dataUrl;
      if (appIc) appIc.href = dataUrl;
    } catch (e) {}
  }

  const HORN_STYLES = ['curved', 'straight', 'tiny'];
  const HORN_TINTS = ['#e3a1cc', '#f2b885', '#c8a6f2', '#99d1f5', '#f59bb5', '#ffe08c'];

  const GIFT_ITEMS = [
    { id: 'none', icon: '✨', nameRu: 'Без эффекта', nameEn: 'No aura', descRu: 'Классический облик', descEn: 'Classic look', pack: 'base' },
    { id: 'golden_idea', icon: '💡', nameRu: 'Золотая идея', nameEn: 'Golden Idea', descRu: 'Сияющие лучи и золотой ореол', descEn: 'Radiant golden rays & halo', pack: 'base' },
    { id: 'fire_frame', icon: '🔥', nameRu: 'Живое пламя', nameEn: 'Living Flame', descRu: 'Языки огня строго по контуру', descEn: 'Contour-adaptive fire frame', pack: 'base' },
    { id: 'dirty_trail', icon: '🌫️', nameRu: 'Шлейф грязной мысли', nameEn: 'Smoky Trail', descRu: 'Густой дымный шлейф и облачка', descEn: 'Dense smoky trail & clouds', pack: 'base' },
    { id: 'cosmic_orbit', icon: '🪐', nameRu: 'Космическая орбита', nameEn: 'Cosmic Orbit', descRu: 'Кольцо сатурна и яркая звезда', descEn: 'Planetary ring & bright star', pack: 'base' },
    { id: 'bio_spores', icon: '🌿', nameRu: 'Лесные светлячки', nameEn: 'Forest Fireflies', descRu: 'Пак «Газон» • Изумрудные огоньки', descEn: 'Lawn Pack • Emerald fireflies', pack: 'lawn' },
    { id: 'mushroom_ring', icon: '🍄', nameRu: 'Грибной венок', nameEn: 'Mushroom Wreath', descRu: 'Пак «Газон» • Светящиеся грибочки', descEn: 'Lawn Pack • Glowing mushrooms', pack: 'lawn' },
    { id: 'sakura_ring', icon: '🌸', nameRu: 'Венок сакуры', nameEn: 'Sakura Wreath', descRu: 'For Girls • Лепестки сакуры вокруг', descEn: 'For Girls • Orbiting sakura petals', pack: 'girls' },
    { id: 'royal_halo', icon: '👑', nameRu: 'Королевский венец', nameEn: 'Royal Halo', descRu: 'For Girls • Парящий золотой нимб', descEn: 'For Girls • Floating golden halo', pack: 'girls' },
    { id: 'shadow_flame', icon: '🔮', nameRu: 'Тёмное пламя', nameEn: 'Shadow Flame', descRu: 'Brutal Pack • Мистический огонь', descEn: 'Brutal Pack • Mystic dark flame', pack: 'brutal' },
    { id: 'gold_bullion', icon: '💰', nameRu: 'Золотой капитал', nameEn: 'Gold Capital', descRu: 'Brutal Pack • Слитки и золотой блеск', descEn: 'Brutal Pack • Gold bars & shimmer', pack: 'brutal' },
    { id: 'wax_seal_aura', icon: '📮', nameRu: 'Сургучная печать', nameEn: 'Wax Seal', descRu: 'Почта • Алая печать и штемпели', descEn: 'Postal • Crimson seal & stamps', pack: 'postal' },
    { id: 'airmail_wings', icon: '✈️', nameRu: 'Авиапочта', nameEn: 'Airmail Express', descRu: 'Почта • Полосатый авиаконтур', descEn: 'Postal • Striped airmail border', pack: 'postal' },
    { id: 'toxic_spores', icon: '☣️', nameRu: 'Токсичные споры', nameEn: 'Toxic Spores', descRu: 'Biohazard • Кислотное свечение', descEn: 'Biohazard • Acidic spore glow', pack: 'biohazard' },
    { id: 'hazard_frame', icon: '⚠️', nameRu: 'Контур карантина', nameEn: 'Quarantine Frame', descRu: 'Biohazard • Сигнальная лента по краю', descEn: 'Biohazard • Hazard stripes border', pack: 'biohazard' },
    { id: 'garland_lights', icon: '🎄', nameRu: 'Гирлянда огоньков', nameEn: 'Holiday Lights', descRu: 'Новый год • Мигающие лампочки', descEn: 'New Year • Blinking fairy lights', pack: 'ny' },
    { id: 'aurora_sparkle', icon: '✨', nameRu: 'Северное сияние', nameEn: 'Northern Lights', descRu: 'Новый год • Полярное свечение', descEn: 'New Year • Polar aurora glow', pack: 'ny' },
    { id: 'royal_gold_aura', icon: '👑', nameRu: 'Золотая корона', nameEn: 'Royal Gold', descRu: 'Royal Black • Сияющее золото', descEn: 'Royal Black • Golden radiance', pack: 'royal' },
    { id: 'cat_yarn_aura', icon: '🧶', nameRu: 'Клубок с бантиком', nameEn: 'Yarn & Bow', descRu: 'Котята • Нежные клубочки', descEn: 'Cats • Cozy yarn orbit', pack: 'cats' },
    { id: 'marine_foam', icon: '🌊', nameRu: 'Морская пена', nameEn: 'Sea Foam', descRu: 'Морской • Брызги и волны', descEn: 'Marine • Ocean waves & foam', pack: 'marine' }
  ];

  function defaultState() {
    const now = Date.now();
    return {
      mode: 'day',
      soundEnabled: true,
      lang: 'ru',
      perWorldTheme: true,
      shop: {
        nyClaimed: false, nyActive: false,
        brutalClaimed: false, brutalActive: false,
        lawnClaimed: false, lawnActive: false,
        girlsClaimed: false, girlsActive: false,
        postalClaimed: false, postalActive: false,
        biohazardClaimed: false, biohazardActive: false,
        royalClaimed: false, royalActive: false,
        catsClaimed: false, catsActive: false,
        marineClaimed: false, marineActive: false,
        giftsPackClaimed: false, giftsPackActive: false
      },
      gifts: { lastDropAt: 0, inventory: {} },
      timers: [], // { id, title, timeHHMM, worldId, enabled, lastTriggeredDateKey }
      day: {
        activeSpaceId: 'space_1',
        theme: 'morning',
        spaces: [
          {
            id: 'space_1',
            name: 'Пространство 1',
            thoughts: [
              {
                id: 'th_hint_1',
                stickerId: 'd_sprout',
                emoji: '',
                title: 'Погладь меня 🤍',
                note: 'Поводи пальцем по кружочку — я зажмурюсь и замурлычу. А если уйти на денёк, у меня вырастут милые усики!',
                createdAt: now,
                lastInteractedAt: now,
                relatedIds: ['th_hint_2'],
                oppositeIds: [],
                children: []
              },
              {
                id: 'th_hint_2',
                stickerId: 'd_compass',
                emoji: '',
                title: 'Миры и связи',
                note: 'Нажми на меня и выбери «Войти в мир» или «Связи мысли». Связи отображаются бледной линией в цвет пака!',
                createdAt: now,
                lastInteractedAt: now,
                relatedIds: ['th_hint_1'],
                oppositeIds: [],
                children: []
              }
            ]
          }
        ]
      },
      night: {
        activeWorldId: 'nworld_1',
        theme: 'midnight',
        worlds: [{ id: 'nworld_1', habit: 'тревожусь', imps: [] }],
        historyLog: []
      },
      online: null
    };
  }

  function loadState() {
    const def = defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
      if (!p || typeof p !== 'object') return def;
      return {
        mode: p.mode === 'night' ? 'night' : 'day',
        lang: p.lang === 'en' ? 'en' : 'ru',
        perWorldTheme: p.perWorldTheme !== false,
        soundEnabled: p.soundEnabled !== false,
        shop: Object.assign({}, def.shop, (p.shop && typeof p.shop === 'object') ? p.shop : {}),
        gifts: {
          lastDropAt: Number(p.gifts?.lastDropAt || 0),
          inventory: (p.gifts && typeof p.gifts.inventory === 'object') ? p.gifts.inventory : {}
        },
        timers: Array.isArray(p.timers) ? p.timers : [],
        day: {
          activeSpaceId: p.day?.activeSpaceId || def.day.activeSpaceId,
          theme: p.day?.theme || 'morning',
          spaces: Array.isArray(p.day?.spaces) && p.day.spaces.length ? p.day.spaces : def.day.spaces
        },
        night: {
          activeWorldId: p.night?.activeWorldId || def.night.activeWorldId,
          theme: p.night?.theme || 'midnight',
          worlds: Array.isArray(p.night?.worlds) && p.night.worlds.length ? p.night.worlds : def.night.worlds,
          historyLog: Array.isArray(p.night?.historyLog) ? p.night.historyLog : []
        },
        online: (p.online && typeof p.online === 'object') ? p.online : null
      };
    } catch (e) {
      return def;
    }
  }

  let state = loadState();
  let dayPath = [];
  let creatures = [];
  let particles = [];
  let ripples = [];
  let dustMotes = [];
  let mistBlobs = [];
  let dropTargetId = null;
  let floatingGiftBox = null;
  let lastDeletedBackup = null;
  let toastTimer = null;
  let cloudSyncTimer = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    scheduleCloudSave();
  }

  function isNewYearActive() { return !!(state.shop?.nyClaimed && state.shop?.nyActive); }
  function isBrutalActive() { return !!(state.shop?.brutalClaimed && state.shop?.brutalActive); }
  function isLawnActive() { return !!(state.shop?.lawnClaimed && state.shop?.lawnActive); }
  function isGirlsActive() { return !!(state.shop?.girlsClaimed && state.shop?.girlsActive); }
  function isPostalActive() { return !!(state.shop?.postalClaimed && state.shop?.postalActive); }
  function isBiohazardActive() { return !!(state.shop?.biohazardClaimed && state.shop?.biohazardActive); }
  function isRoyalActive() { return !!(state.shop?.royalClaimed && state.shop?.royalActive); }
  function isCatsActive() { return !!(state.shop?.catsClaimed && state.shop?.catsActive); }
  function isMarineActive() { return !!(state.shop?.marineClaimed && state.shop?.marineActive); }

  function getActiveStylePack() {
    if (isRoyalActive()) return 'royal';
    if (isCatsActive()) return 'cats';
    if (isMarineActive()) return 'marine';
    if (isBiohazardActive()) return 'biohazard';
    if (isPostalActive()) return 'postal';
    if (isBrutalActive()) return 'brutal';
    if (isGirlsActive()) return 'girls';
    if (isNewYearActive()) return 'ny';
    if (isLawnActive()) return 'lawn';
    return 'base';
  }

  function getEffectivePack(c) {
    if (c && c.sourcePack && c.sourcePack !== 'base') return c.sourcePack;
    return getActiveStylePack();
  }

  function getAvailableDayCategories() {
    const list = [...BASE_DAY_CATEGORIES];
    if (isMarineActive()) list.unshift(MARINE_DAY_CATEGORY);
    if (isCatsActive()) list.unshift(CATS_DAY_CATEGORY);
    if (isRoyalActive()) list.unshift(ROYAL_DAY_CATEGORY);
    if (isGirlsActive()) list.unshift(GIRLS_DAY_CATEGORY);
    if (isPostalActive()) list.unshift(POSTAL_DAY_CATEGORY);
    if (isBiohazardActive()) list.unshift(BIOHAZARD_DAY_CATEGORY);
    if (isLawnActive()) list.unshift(LAWN_DAY_CATEGORY);
    if (isBrutalActive()) list.unshift(BRUTAL_DAY_CATEGORY);
    if (isNewYearActive()) list.unshift(NEW_YEAR_DAY_CATEGORY);
    return list;
  }

  function isGiftItemUnlockedByPack(item) {
    if (!item || item.pack === 'base') return true;
    if (item.pack === 'lawn') return !!state.shop?.lawnClaimed;
    if (item.pack === 'girls') return !!state.shop?.girlsClaimed;
    if (item.pack === 'brutal') return !!state.shop?.brutalClaimed;
    if (item.pack === 'ny') return !!state.shop?.nyClaimed;
    if (item.pack === 'postal') return !!state.shop?.postalClaimed;
    if (item.pack === 'biohazard') return !!state.shop?.biohazardClaimed;
    if (item.pack === 'royal') return !!state.shop?.royalClaimed;
    if (item.pack === 'cats') return !!state.shop?.catsClaimed;
    if (item.pack === 'marine') return !!state.shop?.marineClaimed;
    return false;
  }

  function getGiftCount(id) {
    if (id === 'none') return Infinity;
    return Number(state.gifts?.inventory?.[id] || 0);
  }

  function getLocalDateKey(ts = Date.now()) {
    const d = new Date(ts);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function formatBirthTime(ts = Date.now()) {
    const d = new Date(ts);
    return `Появилась в ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function getThoughtAgeStage(th) {
    if (!th) return 0;
    const ref = th.lastInteractedAt || th.createdAt || Date.now();
    const diff = Date.now() - ref;
    if (diff >= DAY_MS * 2) return 2;
    if (diff >= DAY_MS) return 1;
    return 0;
  }

  function touchThought(th) {
    if (!th) return;
    th.lastInteractedAt = Date.now();
    const c = creatures.find((item) => item.id === th.id);
    if (c) c.ageStage = 0;
  }

  function renderAnyIconToElement(el, item) {
    if (!el || !item) return;
    if (item.emoji && item.emoji.trim()) {
      el.innerHTML = `<span class="creature-emoji">${item.emoji.trim()}</span>`;
      return;
    }
    const svg = DAY_STICKER_MAP.get(item.stickerId) || NIGHT_STICKER_MAP.get(item.stickerId) || (ALL_DAY_STICKERS[0]?.svg || '');
    el.innerHTML = svg;
  }

  // Единая функция позиционирования DOM-смайлика строго по центру существа (без разъездов)
  function positionCreatureDom(c, drawX, drawY) {
    if (!c || !c.domEl) return;
    const iconY = drawY - 4 * (c.squashY || 1);
    c.domEl.style.transform = `translate3d(${drawX.toFixed(1)}px, ${iconY.toFixed(1)}px, 0) rotate(${(c.spinAngle || 0).toFixed(3)}rad) scale(${(c.squashX || 1).toFixed(3)}, ${(c.squashY || 1).toFixed(3)})`;
  }

  let audioCtx = null;
  function playAsmrSound(kind) {
    if (!state.soundEnabled) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      if (kind === 'spawn') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(560, now + 0.16);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.06, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.32);
      } else if (kind === 'purr') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(260, now + 0.14);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.035, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
      } else if (kind === 'dissolve') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.28);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.05, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.34);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(460, now);
        osc.frequency.exponentialRampToValueAtTime(610, now + 0.09);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.04, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.16);
      }
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    } catch (e) {}
  }

  function showToast(msg, withUndo = false) {
    const el = document.getElementById('toastPill');
    if (!el) return;
    el.innerHTML = '';
    const span = document.createElement('span');
    span.textContent = msg;
    el.appendChild(span);
    if (withUndo && lastDeletedBackup) {
      const undoBtn = document.createElement('button');
      undoBtn.type = 'button';
      undoBtn.className = 'toast-undo-btn';
      undoBtn.textContent = 'Отменить';
      undoBtn.addEventListener('click', () => {
        restoreLastDeleted();
        el.classList.remove('show');
      });
      el.appendChild(undoBtn);
    }
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('show');
      lastDeletedBackup = null;
    }, withUndo ? 4500 : 2300);
  }

  function restoreLastDeleted() {
    if (!lastDeletedBackup) return;
    const b = lastDeletedBackup;
    lastDeletedBackup = null;
    if (b.mode === 'day') {
      const sp = state.day.spaces.find((s) => s.id === b.spaceId) || getActiveDaySpace();
      let list = sp.thoughts;
      for (const pid of b.path) {
        const f = list.find((it) => it.id === pid);
        if (f) {
          if (!Array.isArray(f.children)) f.children = [];
          list = f.children;
        }
      }
      list.push(b.item);
    } else {
      const w = state.night.worlds.find((it) => it.id === b.worldId) || getActiveNightWorld();
      w.imps.push(b.item);
      if (b.historyItem) state.night.historyLog.push(b.historyItem);
    }
    saveState();
    playAsmrSound('spawn');
    renderTopHeader();
    syncCreaturesWithState(b.item.id);
    showToast('Возвращено в туман ✦');
  }

  function getActiveDaySpace() {
    let sp = state.day.spaces.find((s) => s.id === state.day.activeSpaceId);
    if (!sp) {
      sp = state.day.spaces[0];
      state.day.activeSpaceId = sp.id;
    }
    if (!Array.isArray(sp.thoughts)) sp.thoughts = [];
    return sp;
  }

  function findThoughtById(list, id) {
    for (const item of list) {
      if (item.id === id) return item;
      if (Array.isArray(item.children)) {
        const found = findThoughtById(item.children, id);
        if (found) return found;
      }
    }
    return null;
  }

  function removeThoughtById(list, id) {
    for (let i = 0; i < list.length; i++) {
      if (list[i].id === id) {
        list.splice(i, 1);
        return true;
      }
      if (Array.isArray(list[i].children) && removeThoughtById(list[i].children, id)) return true;
    }
    return false;
  }

  function getCurrentDayThoughtList() {
    const sp = getActiveDaySpace();
    let list = sp.thoughts;
    const validPath = [];
    for (const id of dayPath) {
      const f = list.find((item) => item.id === id);
      if (f) {
        if (!Array.isArray(f.children)) f.children = [];
        list = f.children;
        validPath.push(id);
      } else break;
    }
    dayPath = validPath;
    return list;
  }

  function getActiveNightWorld() {
    let w = state.night.worlds.find((item) => item.id === state.night.activeWorldId);
    if (!w) {
      w = state.night.worlds[0];
      state.night.activeWorldId = w.id;
    }
    if (!Array.isArray(w.imps)) w.imps = [];
    return w;
  }

  function getCurrentWorldTheme() {
    const isNight = state.mode === 'night';
    if (state.perWorldTheme) {
      if (isNight) {
        const w = getActiveNightWorld();
        return (w && w.theme) ? w.theme : (state.night.theme || 'midnight');
      } else {
        if (dayPath.length > 0) {
          const th = findThoughtById(getActiveDaySpace().thoughts, dayPath[dayPath.length - 1]);
          if (th && th.worldTheme) return th.worldTheme;
        }
        const sp = getActiveDaySpace();
        return (sp && sp.theme) ? sp.theme : (state.day.theme || 'morning');
      }
    }
    return isNight ? state.night.theme : state.day.theme;
  }

  function setCurrentWorldTheme(themeId) {
    const isNight = state.mode === 'night';
    if (state.perWorldTheme) {
      if (isNight) {
        const w = getActiveNightWorld();
        if (w) w.theme = themeId;
      } else {
        if (dayPath.length > 0) {
          const th = findThoughtById(getActiveDaySpace().thoughts, dayPath[dayPath.length - 1]);
          if (th) th.worldTheme = themeId;
        } else {
          const sp = getActiveDaySpace();
          if (sp) sp.theme = themeId;
        }
      }
    } else {
      if (isNight) state.night.theme = themeId;
      else state.day.theme = themeId;
    }
  }

  // Полная карта цветов краёв (включая royal, cats, marine), чтобы не было белого бордюра снизу
  function applyVisualTheme() {
    const isNight = state.mode === 'night';
    let theme = getCurrentWorldTheme();
    document.body.setAttribute('data-mode', state.mode);
    document.body.setAttribute('data-theme', theme);

    const sun = document.getElementById('sunIconSvg');
    const moon = document.getElementById('moonIconSvg');
    if (sun) sun.style.display = isNight ? 'none' : 'block';
    if (moon) moon.style.display = isNight ? 'block' : 'none';

    const edgeColors = {
      day: {
        morning: '#dce4e1',
        golden: '#e7d7bc',
        rose: '#e8ced8',
        frost_ny: '#c5daf0',
        brutal_steel: '#647387',
        lawn_day: '#bfe0b8',
        girls_sakura: '#f4c8de',
        postal_day: '#d2c6b4',
        biohazard_day: '#171b16',
        royal_day: '#040406',
        cats_day: '#f7cfe0',
        marine_day: '#b4dce9'
      },
      night: {
        midnight: '#080b12',
        graphite: '#0c0b0a',
        plum: '#0e080c',
        pine_ny: '#060f14',
        brutal_obsidian: '#020304',
        lawn_night: '#060f0c',
        girls_velvet: '#11070e',
        postal_night: '#080c12',
        biohazard_night: '#040504',
        royal_night: '#040406',
        cats_night: '#0d0812',
        marine_night: '#030b12'
      }
    };
    const edgeColor = (edgeColors[state.mode] && edgeColors[state.mode][theme]) || (isNight ? '#080b12' : '#dce4e1');
    document.documentElement.style.backgroundColor = edgeColor;
    document.body.style.backgroundColor = edgeColor;
    const metaTheme = document.getElementById('metaThemeColor');
    if (metaTheme) metaTheme.setAttribute('content', edgeColor);
  }

  // Частицы (сердечки появляются ТОЛЬКО если явно вызваны для женских/котячьих/обнимашек)
  function spawnSmokePuff(x, y, count = 4, color = null) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 0.3 + Math.random() * 0.9;
      particles.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.35,
        r: 4 + Math.random() * 6,
        alpha: 0.72,
        color,
        type: 'smoke'
      });
    }
  }

  function spawnSparkle(x, y, count = 3, color = '#ffd97d') {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 0.5 + Math.random() * 1.4;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.4,
        r: 2.5 + Math.random() * 2,
        alpha: 0.95,
        color,
        type: 'sparkle'
      });
    }
  }

  function spawnHeartParticle(x, y, size = 9) {
    particles.push({
      x: x + (Math.random() - 0.5) * 24,
      y,
      vx: (Math.random() - 0.5) * 0.8,
      vy: -0.9 - Math.random() * 0.6,
      r: size,
      alpha: 0.96,
      phase: Math.random() * Math.PI * 2,
      type: 'heart'
    });
  }

  function spawnNote(x, y, symbol = '♪', color = null) {
    particles.push({
      x, y,
      vx: (Math.random() - 0.5) * 0.65,
      vy: -0.75 - Math.random() * 0.35,
      symbol,
      color,
      alpha: 0.92,
      phase: Math.random() * Math.PI * 2,
      type: 'note'
    });
  }

  function spawnFireworkBurst(x, y) {
    const colors = ['#ff7a93', '#ffd966', '#7ad7f0', '#b892ff', '#8ef0b2'];
    for (let i = 0; i < 12; i++) {
      const ang = (i * Math.PI * 2) / 12 + Math.random() * 0.25;
      const spd = 1.3 + Math.random() * 1.9;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 2.8,
        alpha: 0.98,
        color: colors[i % colors.length],
        type: 'sparkle'
      });
    }
  }

  function initAtmosphere() {
    dustMotes = Array.from({ length: 38 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.1 + Math.random() * 2.0,
      speed: 0.14 + Math.random() * 0.22,
      drift: (Math.random() - 0.5) * 0.22,
      phase: Math.random() * Math.PI * 2
    }));
    mistBlobs = Array.from({ length: 6 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 150 + Math.random() * 140,
      vx: (Math.random() - 0.5) * 0.14,
      vy: (Math.random() - 0.5) * 0.12
    }));
  }

  function createCreature(data, spawnAtCenter) {
    const cx = spawnAtCenter ? width * 0.5 + (Math.random() - 0.5) * 32 : width * 0.5 + (Math.random() - 0.5) * (width * 0.45);
    const cy = spawnAtCenter ? height * 0.5 + (Math.random() - 0.5) * 32 : height * 0.5 + (Math.random() - 0.5) * (height * 0.32);
    const domEl = document.createElement('div');
    domEl.className = 'creature-icon-wrap';
    renderAnyIconToElement(domEl, data);
    stickerOverlay.appendChild(domEl);

    const c = {
      id: data.id,
      stickerId: data.stickerId,
      title: state.mode === 'night'
        ? (() => {
            const wObj = getActiveNightWorld();
            const bTime = data.createdAt ? new Date(data.createdAt) : new Date();
            const hhmm = `${String(bTime.getHours()).padStart(2, '0')}:${String(bTime.getMinutes()).padStart(2, '0')}`;
            return `«${wObj.habit}» • ${hhmm}`;
          })()
        : (data.title || ''),
      emoji: data.emoji || '',
      hornStyle: data.hornStyle || 'curved',
      tint: data.tint || '#e3a1cc',
      aura: data.aura || 'none',
      sourcePack: data.sourcePack || 'base',
      isIncomingParcel: !!data.isIncomingParcel,
      parcelFromName: data.parcelFromName || '',
      hasChildren: Array.isArray(data.children) && data.children.length > 0,
      ageStage: state.mode === 'day' ? getThoughtAgeStage(data) : 0,
      domEl,
      x: Math.max(66, Math.min(width - 66, cx)),
      y: Math.max(120, Math.min(height - 130, cy)),
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: 34,
      phase: Math.random() * Math.PI * 2,
      spinAngle: 0,
      squashX: spawnAtCenter ? 0.5 : 1,
      squashY: spawnAtCenter ? 0.5 : 1,
      purrTimer: 0,
      isDragging: false
    };
    positionCreatureDom(c, c.x, c.y);
    return c;
  }

  function syncCreaturesWithState(newestId) {
    const list = state.mode === 'day' ? getCurrentDayThoughtList() : getActiveNightWorld().imps;
    const activeIds = new Set(list.map((it) => it.id));
    for (let i = creatures.length - 1; i >= 0; i--) {
      if (!activeIds.has(creatures[i].id)) {
        if (creatures[i].domEl) creatures[i].domEl.remove();
        creatures.splice(i, 1);
      }
    }
    const map = new Map(creatures.map((c) => [c.id, c]));
    creatures = list.map((item) => {
      const prev = map.get(item.id);
      if (prev) {
        prev.stickerId = item.stickerId;
        prev.emoji = item.emoji || '';
        prev.aura = item.aura || 'none';
        prev.sourcePack = item.sourcePack || 'base';
        prev.isIncomingParcel = !!item.isIncomingParcel;
        prev.parcelFromName = item.parcelFromName || '';
        prev.hasChildren = Array.isArray(item.children) && item.children.length > 0;
        prev.ageStage = state.mode === 'day' ? getThoughtAgeStage(item) : 0;
        prev.title = state.mode === 'night'
          ? (() => {
              const wObj = getActiveNightWorld();
              const bTime = item.createdAt ? new Date(item.createdAt) : new Date();
              return `«${wObj.habit}» • ${String(bTime.getHours()).padStart(2, '0')}:${String(bTime.getMinutes()).padStart(2, '0')}`;
            })()
          : (item.title || '');
        renderAnyIconToElement(prev.domEl, item);
        return prev;
      }
      return createCreature(item, item.id === newestId);
    });
  }

  // Постоянная бледная полоска связей между мыслями в цвет пака
  function drawThoughtConnectionLines() {
    if (state.mode !== 'day') return;
    const list = getCurrentDayThoughtList();
    if (!list || list.length < 2) return;
    const posMap = new Map(creatures.map((c) => [c.id, { x: c.x, y: c.y + Math.sin(c.phase) * 3.5 }]));
    const accent = getComputedStyle(document.body).getPropertyValue('--accent-color').trim() || '#6b84ad';

    ctx.save();
    const drawn = new Set();
    for (const th of list) {
      const a = posMap.get(th.id);
      if (!a) continue;
      const rels = Array.isArray(th.relatedIds) ? th.relatedIds : [];
      const opps = Array.isArray(th.oppositeIds) ? th.oppositeIds : [];

      for (const tid of rels) {
        const key = [th.id, tid].sort().join(':rel:');
        if (drawn.has(key)) continue;
        const b = posMap.get(tid);
        if (!b) continue;
        drawn.add(key);
        ctx.strokeStyle = accent;
        ctx.globalAlpha = 0.24;
        ctx.lineWidth = 2.2;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo((a.x + b.x) * 0.5, (a.y + b.y) * 0.5 - 14, b.x, b.y);
        ctx.stroke();
      }

      for (const tid of opps) {
        const key = [th.id, tid].sort().join(':opp:');
        if (drawn.has(key)) continue;
        const b = posMap.get(tid);
        if (!b) continue;
        drawn.add(key);
        ctx.strokeStyle = accent;
        ctx.globalAlpha = 0.22;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function updateSimulation(dt) {
    for (const b of mistBlobs) {
      b.x += b.vx;
      b.y += b.vy;
      if (b.x < -b.r) b.x = width + b.r;
      if (b.x > width + b.r) b.x = -b.r;
      if (b.y < -b.r) b.y = height + b.r;
      if (b.y > height + b.r) b.y = -b.r;
    }
    for (const d of dustMotes) {
      d.phase += dt * 1.4;
      d.y -= d.speed;
      d.x += d.drift + Math.sin(d.phase) * 0.12;
      if (d.y < -10) { d.y = height + 10; d.x = Math.random() * width; }
    }
    for (let i = ripples.length - 1; i >= 0; i--) {
      ripples[i].r += dt * 95;
      ripples[i].alpha -= dt * 0.72;
      if (ripples[i].alpha <= 0) ripples.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += (p.vx || 0);
      p.y += (p.vy || 0);
      p.alpha -= dt * 0.45;
      if (p.type === 'smoke') p.r += dt * 7;
      if (p.alpha <= 0) particles.splice(i, 1);
    }

    const topSafe = 118;
    const bottomSafe = height - 118;
    for (const c of creatures) {
      c.phase += dt * 2.1;
      c.squashX += (1 - c.squashX) * Math.min(1, dt * 10);
      c.squashY += (1 - c.squashY) * Math.min(1, dt * 10);
      if (c.purrTimer > 0) c.purrTimer -= dt;
      if (!c.isDragging) {
        c.vx += Math.cos(c.phase * 0.7) * 0.007;
        c.vy += Math.sin(c.phase * 0.5) * 0.007;
        c.vx *= 0.985;
        c.vy *= 0.985;
        c.x += c.vx;
        c.y += c.vy;
      }
      if (c.x < 62) { c.x = 62; c.vx = Math.abs(c.vx); }
      if (c.x > width - 62) { c.x = width - 62; c.vx = -Math.abs(c.vx); }
      if (c.y < topSafe) { c.y = topSafe; c.vy = Math.abs(c.vy); }
      if (c.y > bottomSafe) { c.y = bottomSafe; c.vy = -Math.abs(c.vy); }
    }
  }

  function drawCreatureBody(c) {
    const bobY = Math.sin(c.phase) * 3.5;
    const drawX = c.x;
    const drawY = c.y + bobY;
    const r = c.radius;
    const isNight = state.mode === 'night';
    const eff = getEffectivePack(c);
    const isSquare = ['royal', 'brutal', 'postal', 'biohazard'].includes(eff);

    ctx.save();
    ctx.translate(drawX, drawY);
    ctx.scale(c.squashX, c.squashY);

    if (eff === 'royal') {
      ctx.fillStyle = '#0c0e14';
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(-r, -r, r * 2, r * 2, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.roundRect(-11, 12, 9, 2.5, 1.2);
      ctx.roundRect(2, 12, 9, 2.5, 1.2);
      ctx.fill();
    } else if (isNight) {
      ctx.fillStyle = '#252d44';
      ctx.strokeStyle = c.tint || '#d89bc2';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      if (isSquare) ctx.roundRect(-r, -r, r * 2, r * 2, 16);
      else ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = eff === 'biohazard' ? '#1c211b' : '#ffffff';
      ctx.strokeStyle = eff === 'biohazard' ? '#84cc16' : 'rgba(130, 152, 184, 0.45)';
      ctx.lineWidth = isSquare ? 2 : 1.6;
      ctx.beginPath();
      if (isSquare) ctx.roundRect(-r, -r, r * 2, r * 2, 16);
      else ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (eff === 'cats') {
        ctx.fillStyle = '#ffd6e7';
        ctx.strokeStyle = '#e06d9b';
        ctx.beginPath();
        ctx.moveTo(-21, -r + 8); ctx.lineTo(-16, -r - 11); ctx.lineTo(-7, -r + 1); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(21, -r + 8); ctx.lineTo(16, -r - 11); ctx.lineTo(7, -r + 1); ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
    }

    if (c.isIncomingParcel) {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(r - 4, -r + 4, 9, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    positionCreatureDom(c, drawX, drawY);
  }

  function renderScene() {
    ctx.clearRect(0, 0, width, height);
    for (const b of mistBlobs) {
      const g = ctx.createRadialGradient(b.x, b.y, 10, b.x, b.y, b.r);
      g.addColorStop(0, state.mode === 'night' ? 'rgba(145, 162, 214, 0.08)' : 'rgba(255, 255, 255, 0.34)');
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }

    drawThoughtConnectionLines();

    for (const d of dustMotes) {
      ctx.fillStyle = state.mode === 'night' ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const rp of ripples) {
      ctx.strokeStyle = `rgba(107, 132, 173, ${Math.max(0, rp.alpha * 0.4)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      if (p.type === 'heart') {
        ctx.fillStyle = '#ff6b9d';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.55, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'smoke') {
        ctx.fillStyle = p.color || 'rgba(255,255,255,0.55)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'sparkle') {
        ctx.fillStyle = p.color || '#ffd97d';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'note') {
        ctx.fillStyle = p.color || '#6b84ad';
        ctx.font = '700 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(p.symbol || '✦', p.x, p.y);
      }
      ctx.restore();
    }

    for (const c of creatures) {
      drawCreatureBody(c);
    }
  }

  // Взаимодействие с мыслью: сердечки НЕ появляются для чужих паков (только для girls / cats при поглаживании)
  function triggerCreatureTapEffect(c) {
    if (!c) return;
    const eff = getEffectivePack(c);
    if (eff === 'girls' || eff === 'cats') {
      spawnHeartParticle(c.x, c.y - 22, 11);
    } else if (eff === 'royal') {
      spawnSparkle(c.x, c.y, 10, '#facc15');
      spawnNote(c.x, c.y - 24, '✦', '#facc15');
    } else if (eff === 'biohazard') {
      spawnSmokePuff(c.x, c.y, 6, 'rgba(132, 204, 22, 0.55)');
      spawnNote(c.x, c.y - 22, '☣️', '#a3e635');
    } else if (eff === 'postal') {
      spawnSparkle(c.x, c.y, 5, '#ffd97d');
      spawnNote(c.x, c.y - 22, '✉️', '#d94e64');
    } else {
      spawnSparkle(c.x, c.y, 4, '#ffd97d');
    }
  }

  // --- Supabase sync: общие миры + защита от повторного прихода писем ---
  function ensureOnlineState() {
    if (!state.online || typeof state.online !== 'object') {
      state.online = {
        myId: 'MIST-' + Math.floor(1000 + Math.random() * 9000),
        nickname: 'Игрок',
        pin: '',
        friends: [
          { id: 'bot_mist', name: 'Туманный Бот', handle: '@mist_bot', avatar: '🤖', isBot: true, online: true }
        ],
        inbox: [],
        processedParcelIds: []
      };
      saveState();
    }
    if (!Array.isArray(state.online.friends)) state.online.friends = [];
    if (!state.online.friends.some((f) => f.id === 'bot_mist')) {
      state.online.friends.unshift({ id: 'bot_mist', name: 'Туманный Бот', handle: '@mist_bot', avatar: '🤖', isBot: true, online: true });
    }
    if (!Array.isArray(state.online.inbox)) state.online.inbox = [];
    if (!Array.isArray(state.online.processedParcelIds)) state.online.processedParcelIds = [];
  }

  ensureOnlineState();

  function getSupabaseHeaders(extra = {}) {
    return Object.assign({
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    }, extra);
  }

  function setCloudBadgeStatus(text, isLive = true) {
    const el = document.getElementById('cloudSyncBadge');
    if (!el) return;
    el.textContent = text;
    el.classList.toggle('live', !!isLive);
  }

  // Синхронизация общих пространств в таблицу shared_spaces
  async function syncSharedSpacesCloud() {
    const sharedSpaces = (state.day?.spaces || []).filter((s) => !!s.sharedWithName);
    for (const sp of sharedSpaces) {
      if (!sp.sharedSpaceKey) sp.sharedSpaceKey = sp.id;
      try {
        const q = await fetch(`${SUPABASE_REST_URL}/shared_spaces?title=eq.${encodeURIComponent(sp.sharedSpaceKey)}&limit=1`, {
          headers: getSupabaseHeaders()
        });
        const rows = q.ok ? await q.json() : [];
        if (Array.isArray(rows) && rows.length > 0) {
          const remote = rows[0];
          const remoteThoughts = Array.isArray(remote.thoughts_json) ? remote.thoughts_json : [];
          if (remoteThoughts.length > (sp.thoughts || []).length) {
            sp.thoughts = remoteThoughts;
          }
          await fetch(`${SUPABASE_REST_URL}/shared_spaces?id=eq.${encodeURIComponent(remote.id)}`, {
            method: 'PATCH',
            headers: getSupabaseHeaders(),
            body: JSON.stringify({ thoughts_json: sp.thoughts || [], updated_at: new Date().toISOString() })
          }).catch(() => {});
        } else {
          await fetch(`${SUPABASE_REST_URL}/shared_spaces`, {
            method: 'POST',
            headers: getSupabaseHeaders({ 'Prefer': 'return=minimal' }),
            body: JSON.stringify({
              title: sp.sharedSpaceKey,
              thoughts_json: sp.thoughts || [],
              updated_at: new Date().toISOString()
            })
          }).catch(() => {});
        }
      } catch (e) {}
    }
  }

  async function pushStateToSupabaseCloud(notifyOnSuccess = false) {
    ensureOnlineState();
    try {
      setCloudBadgeStatus('☁️ Сохранение...', true);
      const profilePayload = {
        friend_code: state.online.myId,
        nickname: state.online.nickname || 'Игрок',
        state_json: {
          mode: state.mode,
          lang: state.lang,
          perWorldTheme: state.perWorldTheme,
          soundEnabled: state.soundEnabled,
          shop: state.shop,
          gifts: state.gifts,
          timers: state.timers,
          day: state.day,
          night: state.night,
          online: {
            myId: state.online.myId,
            nickname: state.online.nickname || 'Игрок',
            pin: state.online.pin || '',
            friends: state.online.friends,
            processedParcelIds: state.online.processedParcelIds
          }
        },
        updated_at: new Date().toISOString()
      };

      const checkRes = await fetch(`${SUPABASE_REST_URL}/profiles?friend_code=eq.${encodeURIComponent(state.online.myId)}`, {
        headers: getSupabaseHeaders()
      });
      if (checkRes.ok) {
        const rows = await checkRes.json();
        if (Array.isArray(rows) && rows.length > 0) {
          const matchFilter = rows[0].id ? `id=eq.${encodeURIComponent(rows[0].id)}` : `friend_code=eq.${encodeURIComponent(state.online.myId)}`;
          await fetch(`${SUPABASE_REST_URL}/profiles?${matchFilter}`, {
            method: 'PATCH',
            headers: getSupabaseHeaders(),
            body: JSON.stringify({
              nickname: profilePayload.nickname,
              state_json: profilePayload.state_json,
              updated_at: profilePayload.updated_at
            })
          });
        } else {
          await fetch(`${SUPABASE_REST_URL}/profiles`, {
            method: 'POST',
            headers: getSupabaseHeaders(),
            body: JSON.stringify(profilePayload)
          });
        }
      }

      await syncSharedSpacesCloud();
      setCloudBadgeStatus('☁️ Облако активно', true);
      if (notifyOnSuccess) showToast('Синхронизировано с Supabase ☁️');
      return true;
    } catch (e) {
      setCloudBadgeStatus('☁️ Локальный буфер', false);
      if (notifyOnSuccess) showToast('Локальный буфер (нет связи с сетью)');
      return false;
    }
  }

  function scheduleCloudSave() {
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => { pushStateToSupabaseCloud(); }, 900);
  }

  async function markParcelAcceptedInCloud(remoteId) {
    if (!remoteId) return;
    if (!state.online.processedParcelIds.includes(remoteId)) {
      state.online.processedParcelIds.push(remoteId);
    }
    try {
      await fetch(`${SUPABASE_REST_URL}/parcels?id=eq.${encodeURIComponent(remoteId)}`, {
        method: 'PATCH',
        headers: getSupabaseHeaders(),
        body: JSON.stringify({ is_accepted: true })
      }).catch(() => {});
    } catch (e) {}
  }

  async function pullRecentParcelsFromSupabase() {
    ensureOnlineState();
    try {
      const res = await fetch(`${SUPABASE_REST_URL}/parcels?is_accepted=eq.false&order=created_at.desc&limit=15`, {
        headers: getSupabaseHeaders()
      });
      if (!res.ok) return;
      const rows = await res.json();
      if (!Array.isArray(rows) || rows.length === 0) return;

      const knownIds = new Set([
        ...(state.online.processedParcelIds || []),
        ...(state.online.inbox || []).map((x) => x.remoteId).filter(Boolean)
      ]);
      let imported = 0;

      for (const r of rows) {
        if (!r || !r.id || knownIds.has(r.id)) continue;
        const p = r.payload_json || {};
        if (p.fromFriendCode && p.fromFriendCode === state.online.myId) continue;
        if (p.toFriendCode && p.toFriendCode !== state.online.myId) continue;

        knownIds.add(r.id);
        state.online.processedParcelIds.push(r.id);

        const newTh = {
          id: `th_in_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
          stickerId: p.stickerId || 'd_sparkle',
          aura: p.aura || 'none',
          emoji: p.emoji || '',
          sourcePack: p.sourcePack || 'base',
          title: p.title || 'Посылка от друга',
          note: p.note || '',
          isIncomingParcel: true,
          parcelFromName: p.fromFriendCode || 'Друг',
          createdAt: Date.now(),
          lastInteractedAt: Date.now(),
          children: []
        };
        getActiveDaySpace().thoughts.push(newTh);
        state.online.inbox.unshift({
          id: `inb_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
          remoteId: r.id,
          fromName: p.fromFriendCode || 'Друг',
          kind: p.kind || 'thought',
          title: newTh.title,
          note: newTh.note,
          createdAt: Date.now()
        });
        imported++;
      }

      if (imported > 0) {
        saveState();
        updateFriendsBadge();
        syncCreaturesWithState();
        showToast(`Получено новых посылок: ${imported} 📮`);
      }
    } catch (e) {}
  }

  function updateFriendsBadge() {
    ensureOnlineState();
    const dot = document.getElementById('friendsBadgeDot');
    if (!dot) return;
    const cnt = state.online.inbox.length;
    dot.textContent = String(cnt);
    dot.classList.toggle('visible', cnt > 0);
  }

  // --- Меню перекрестие ---
  const crosshairBackdrop = document.getElementById('crosshairBackdrop');
  function openCrosshairMenu() {
    updateFriendsBadge();
    crosshairBackdrop.classList.add('open');
    playAsmrSound('tap');
  }
  function closeCrosshairMenu() {
    crosshairBackdrop.classList.remove('open');
  }

  document.getElementById('openCrosshairBtn').addEventListener('click', openCrosshairMenu);
  crosshairBackdrop.addEventListener('click', (e) => {
    if (e.target === crosshairBackdrop || e.target.id === 'crosshairHub') {
      closeCrosshairMenu();
    }
  });

  document.getElementById('crosshairSettingsBtn').addEventListener('click', () => {
    closeCrosshairMenu();
    openSettingsModal();
  });
  document.getElementById('crosshairFriendsBtn').addEventListener('click', () => {
    closeCrosshairMenu();
    openFriendsModal();
  });
  document.getElementById('crosshairHelpBtn').addEventListener('click', () => {
    closeCrosshairMenu();
    openOnboarding(state.mode);
  });
  document.getElementById('crosshairShopBtn').addEventListener('click', () => {
    closeCrosshairMenu();
    openShopModal();
  });

  // --- Часики и проверка пропущенных событий при входе в ночь ---
  function checkMissedNightTimers() {
    if (state.mode !== 'night') return;
    const now = new Date();
    const todayKey = getLocalDateKey(now.getTime());
    const curMinutes = now.getHours() * 60 + now.getMinutes();

    const due = (state.timers || []).filter((t) => {
      if (!t || !t.enabled || !t.timeHHMM) return false;
      if (t.lastTriggeredDateKey === todayKey) return false;
      const parts = String(t.timeHHMM).split(':');
      if (parts.length < 2) return false;
      const tMins = Number(parts[0]) * 60 + Number(parts[1]);
      return curMinutes >= tMins;
    });

    if (!due.length) return;
    const listEl = document.getElementById('missedEventsList');
    listEl.innerHTML = '';

    due.forEach((tm) => {
      const card = document.createElement('div');
      card.className = 'friend-card';
      card.style.flexDirection = 'column';
      card.style.alignItems = 'stretch';
      card.style.gap = '8px';
      card.innerHTML = `
        <div style="font-size:14px;font-weight:800;">Вы пропустили «${tm.title || 'событие'}» в ${tm.timeHHMM}?</div>
        <div class="btn-row-2" style="margin-top:0;">
          <button type="button" class="primary-btn" style="padding:8px;font-size:12.5px;" data-yes-timer="${tm.id}">Да, родить шалость 😈</button>
          <button type="button" class="soft-btn" style="padding:8px;font-size:12.5px;" data-no-timer="${tm.id}">Нет</button>
        </div>
      `;
      listEl.appendChild(card);
    });

    listEl.querySelectorAll('[data-yes-timer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tid = btn.getAttribute('data-yes-timer');
        const tm = state.timers.find((x) => x.id === tid);
        if (!tm) return;
        tm.lastTriggeredDateKey = todayKey;
        const targetWorld = state.night.worlds.find((w) => w.id === tm.worldId) || getActiveNightWorld();
        state.night.activeWorldId = targetWorld.id;
        const imp = {
          id: `imp_tm_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
          stickerId: NIGHT_STICKERS[Math.floor(Math.random() * NIGHT_STICKERS.length)].id,
          hornStyle: HORN_STYLES[Math.floor(Math.random() * HORN_STYLES.length)],
          tint: HORN_TINTS[Math.floor(Math.random() * HORN_TINTS.length)],
          packLabel: `Пропуск: ${tm.title} (${tm.timeHHMM})`,
          createdAt: Date.now()
        };
        targetWorld.imps.push(imp);
        state.night.historyLog.push({
          id: imp.id,
          worldId: targetWorld.id,
          habit: targetWorld.habit,
          stickerId: imp.stickerId,
          tint: imp.tint,
          packLabel: imp.packLabel,
          dateKey: todayKey,
          createdAt: imp.createdAt
        });
        saveState();
        playAsmrSound('spawn');
        renderTopHeader();
        syncCreaturesWithState(imp.id);
        btn.closest('.friend-card').remove();
        if (!listEl.children.length) document.getElementById('missedEventsModal').classList.remove('open');
        showToast(`В мире «${targetWorld.habit}» родилась шалость 😈`);
      });
    });

    listEl.querySelectorAll('[data-no-timer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tid = btn.getAttribute('data-no-timer');
        const tm = state.timers.find((x) => x.id === tid);
        if (tm) tm.lastTriggeredDateKey = todayKey;
        saveState();
        btn.closest('.friend-card').remove();
        if (!listEl.children.length) document.getElementById('missedEventsModal').classList.remove('open');
      });
    });

    document.getElementById('missedEventsModal').classList.add('open');
  }

  document.getElementById('closeMissedEventsModal').addEventListener('click', () => {
    document.getElementById('missedEventsModal').classList.remove('open');
  });
  document.getElementById('doneMissedEventsBtn').addEventListener('click', () => {
    document.getElementById('missedEventsModal').classList.remove('open');
  });

  // --- Форма создания / редактирования мысли ---
  const thoughtFormModal = document.getElementById('thoughtFormModal');
  const thoughtTitleInput = document.getElementById('thoughtTitleInput');
  const thoughtNoteInput = document.getElementById('thoughtNoteInput');
  const customEmojiInput = document.getElementById('customEmojiInput');
  let selectedCatId = 'nature';
  let selectedStickerId = 'd_sprout';
  let editingThoughtId = null;
  let currentWizardStep = 1;

  function setWizardStep(step) {
    currentWizardStep = Math.max(1, Math.min(3, step));
    document.getElementById('wizardStep1').classList.toggle('active', currentWizardStep === 1);
    document.getElementById('wizardStep2').classList.toggle('active', currentWizardStep === 2);
    document.getElementById('wizardStep3').classList.toggle('active', currentWizardStep === 3);
    document.querySelectorAll('[data-step-dot]').forEach((dot) => {
      dot.classList.toggle('active', Number(dot.getAttribute('data-step-dot')) === currentWizardStep);
    });
    const heading = document.getElementById('thoughtFormHeading');
    heading.textContent = editingThoughtId
      ? `Изменить мысль • Шаг ${currentWizardStep}/3`
      : `Шаг ${currentWizardStep}/3 • ${currentWizardStep === 1 ? 'Название' : currentWizardStep === 2 ? 'Описание' : 'Смайлик'}`;
    if (currentWizardStep === 3) renderDayStickerPicker();
  }

  function renderDayStickerPicker() {
    const tabsEl = document.getElementById('dayCatTabs');
    const gridEl = document.getElementById('dayStickerGrid');
    tabsEl.innerHTML = '';
    gridEl.innerHTML = '';
    const cats = getAvailableDayCategories();
    if (!cats.some((c) => c.id === selectedCatId)) selectedCatId = cats[0].id;
    cats.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-tab' + (cat.id === selectedCatId ? ' active' : '');
      btn.textContent = cat.label;
      btn.addEventListener('click', () => { selectedCatId = cat.id; renderDayStickerPicker(); });
      tabsEl.appendChild(btn);
    });
    const curCat = cats.find((c) => c.id === selectedCatId) || cats[0];
    curCat.stickers.forEach((st) => {
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'sticker-cell' + (!customEmojiInput.value.trim() && st.id === selectedStickerId ? ' selected' : '');
      cell.innerHTML = st.svg;
      cell.addEventListener('click', () => {
        selectedStickerId = st.id;
        customEmojiInput.value = '';
        renderDayStickerPicker();
      });
      gridEl.appendChild(cell);
    });
  }

  function populateEventWorldSelect(selectedId) {
    const sel = document.getElementById('thoughtEventWorldSelect');
    sel.innerHTML = state.night.worlds.map((w) => `<option value="${w.id}" ${w.id === selectedId ? 'selected' : ''}>Мир шалости: «${w.habit}»</option>`).join('');
  }

  function openThoughtFormModal(mode, targetId) {
    editingThoughtId = mode === 'edit' ? targetId : null;
    const cats = getAvailableDayCategories();
    populateEventWorldSelect(getActiveNightWorld().id);

    if (mode === 'edit' && targetId) {
      const th = findThoughtById(getActiveDaySpace().thoughts, targetId);
      if (!th) return;
      thoughtTitleInput.value = th.title || '';
      thoughtNoteInput.value = th.note || '';
      customEmojiInput.value = th.emoji || '';
      selectedStickerId = th.stickerId || (ALL_DAY_STICKERS[0]?.id || 'd_sprout');
      document.getElementById('thoughtDatetimeInput').value = toLocalDatetimeValue(th.scheduledAt || th.createdAt || Date.now());
      const linkedTimer = (state.timers || []).find((t) => t.sourceThoughtId === th.id);
      document.getElementById('thoughtTimerEnabled').checked = !!linkedTimer?.enabled;
      document.getElementById('thoughtEventTimeInput').value = linkedTimer?.timeHHMM || '11:30';
      if (linkedTimer?.worldId) populateEventWorldSelect(linkedTimer.worldId);
    } else {
      thoughtTitleInput.value = '';
      thoughtNoteInput.value = '';
      customEmojiInput.value = '';
      selectedCatId = cats[0].id;
      selectedStickerId = cats[0].stickers[0].id;
      document.getElementById('thoughtDatetimeInput').value = toLocalDatetimeValue(Date.now());
      document.getElementById('thoughtTimerEnabled').checked = false;
      document.getElementById('thoughtEventTimeInput').value = '11:30';
    }
    setWizardStep(1);
    thoughtFormModal.classList.add('open');
  }

  document.getElementById('closeThoughtFormModal').addEventListener('click', () => thoughtFormModal.classList.remove('open'));
  document.getElementById('wizardStep1NextBtn').addEventListener('click', () => setWizardStep(2));
  document.getElementById('wizardStep2SkipBtn').addEventListener('click', () => { thoughtNoteInput.value = ''; setWizardStep(3); });
  document.getElementById('wizardStep2NextBtn').addEventListener('click', () => setWizardStep(3));
  document.getElementById('wizardStep3BackBtn').addEventListener('click', () => setWizardStep(2));
  document.getElementById('wizardStep3ToDescBtn').addEventListener('click', () => setWizardStep(2));
  document.querySelectorAll('[data-step-dot]').forEach((d) => {
    d.addEventListener('click', () => setWizardStep(Number(d.getAttribute('data-step-dot')) || 1));
  });

  document.getElementById('saveThoughtBtn').addEventListener('click', () => {
    const title = thoughtTitleInput.value.trim() || 'Тихая мысль';
    const note = thoughtNoteInput.value.trim();
    const emoji = customEmojiInput.value.trim();
    const dtVal = document.getElementById('thoughtDatetimeInput').value;
    const scheduledAt = dtVal ? new Date(dtVal).getTime() : Date.now();
    const timerEnabled = document.getElementById('thoughtTimerEnabled').checked;
    const eventTime = document.getElementById('thoughtEventTimeInput').value || '11:30';
    const eventWorldId = document.getElementById('thoughtEventWorldSelect').value || getActiveNightWorld().id;
    const activePack = getActiveStylePack();

    let targetThoughtId = editingThoughtId;
    if (editingThoughtId) {
      const th = findThoughtById(getActiveDaySpace().thoughts, editingThoughtId);
      if (th) {
        th.title = title;
        th.note = note;
        th.emoji = emoji;
        th.stickerId = selectedStickerId;
        th.scheduledAt = scheduledAt;
        th.sourcePack = activePack;
        touchThought(th);
      }
    } else {
      const newTh = {
        id: `th_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        stickerId: selectedStickerId,
        emoji,
        title,
        note,
        scheduledAt,
        sourcePack: activePack,
        createdAt: Date.now(),
        lastInteractedAt: Date.now(),
        relatedIds: [],
        oppositeIds: [],
        children: []
      };
      getCurrentDayThoughtList().push(newTh);
      targetThoughtId = newTh.id;
    }

    if (!Array.isArray(state.timers)) state.timers = [];
    state.timers = state.timers.filter((t) => t.sourceThoughtId !== targetThoughtId);
    if (timerEnabled) {
      state.timers.push({
        id: `tm_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        sourceThoughtId: targetThoughtId,
        title,
        timeHHMM: eventTime,
        worldId: eventWorldId,
        enabled: true,
        lastTriggeredDateKey: ''
      });
    }

    saveState();
    thoughtFormModal.classList.remove('open');
    playAsmrSound('spawn');
    syncCreaturesWithState(editingThoughtId ? undefined : targetThoughtId);
  });

  // --- Просмотр мысли, связи и принятие посылки ---
  const thoughtViewModal = document.getElementById('thoughtViewModal');
  let viewingThoughtId = null;

  function openThoughtViewModal(id) {
    const th = findThoughtById(getActiveDaySpace().thoughts, id);
    if (!th) return;
    viewingThoughtId = th.id;
    touchThought(th);
    saveState();

    const c = creatures.find((item) => item.id === id);
    if (c) triggerCreatureTapEffect(c);

    renderAnyIconToElement(document.getElementById('viewThoughtIcon'), th);
    document.getElementById('viewThoughtTitle').textContent = th.title || 'Без названия';
    const noteEl = document.getElementById('viewThoughtNote');
    const acceptBtn = document.getElementById('acceptParcelThoughtBtn');
    const normalRow = document.getElementById('thoughtNormalActionsRow');
    noteEl.classList.remove('blurred-secret');

    if (th.isIncomingParcel) {
      if (th.note && th.note.trim()) {
        noteEl.classList.add('blurred-secret');
        noteEl.innerHTML = `<div class="blurred-secret-text">${th.note.trim()}</div><div class="secret-lock-overlay">🔒 Поселите мысль, чтобы раскрыть текст</div>`;
        noteEl.style.display = 'block';
      } else {
        noteEl.style.display = 'none';
      }
      acceptBtn.style.display = 'block';
      normalRow.style.display = 'none';
    } else {
      if (th.note && th.note.trim()) {
        noteEl.textContent = th.note.trim();
        noteEl.style.display = 'block';
      } else {
        noteEl.style.display = 'none';
      }
      acceptBtn.style.display = 'none';
      normalRow.style.display = 'grid';
    }
    thoughtViewModal.classList.add('open');
  }

  document.getElementById('acceptParcelThoughtBtn').addEventListener('click', async () => {
    if (!viewingThoughtId) return;
    const th = findThoughtById(getActiveDaySpace().thoughts, viewingThoughtId);
    if (!th) return;
    th.isIncomingParcel = false;
    th.note = (th.note ? th.note + '\n\n' : '') + `Отправлено: ${th.parcelFromName || 'Друг'}`;
    const inbIdx = (state.online.inbox || []).findIndex((x) => x.title === th.title && x.remoteId);
    if (inbIdx !== -1) {
      const remId = state.online.inbox[inbIdx].remoteId;
      state.online.inbox.splice(inbIdx, 1);
      await markParcelAcceptedInCloud(remId);
    }
    saveState();
    updateFriendsBadge();
    syncCreaturesWithState();
    openThoughtViewModal(th.id);
    showToast('Мысль поселена и раскрыта ✦');
  });

  document.getElementById('closeThoughtViewModal').addEventListener('click', () => thoughtViewModal.classList.remove('open'));
  document.getElementById('enterWorldBtn').addEventListener('click', () => {
    if (!viewingThoughtId) return;
    dayPath.push(viewingThoughtId);
    thoughtViewModal.classList.remove('open');
    applyVisualTheme();
    renderTopHeader();
    syncCreaturesWithState();
  });
  document.getElementById('editThoughtBtn').addEventListener('click', () => {
    if (!viewingThoughtId) return;
    const id = viewingThoughtId;
    thoughtViewModal.classList.remove('open');
    openThoughtFormModal('edit', id);
  });
  document.getElementById('dissolveThoughtBtn').addEventListener('click', () => {
    if (!viewingThoughtId) return;
    const sp = getActiveDaySpace();
    const th = findThoughtById(sp.thoughts, viewingThoughtId);
    if (th) {
      lastDeletedBackup = { mode: 'day', spaceId: sp.id, path: [...dayPath], item: JSON.parse(JSON.stringify(th)) };
    }
    removeThoughtById(sp.thoughts, viewingThoughtId);
    saveState();
    thoughtViewModal.classList.remove('open');
    playAsmrSound('dissolve');
    syncCreaturesWithState();
    showToast('Мысль развеяна', true);
  });

  // --- Связи мысли ---
  const thoughtRelationModal = document.getElementById('thoughtRelationModal');
  function openThoughtRelationModal(sourceId) {
    const sp = getActiveDaySpace();
    const src = findThoughtById(sp.thoughts, sourceId);
    if (!src) return;
    document.getElementById('relationSourceInfo').textContent = `Мысль: ${src.title || 'Без названия'}`;
    const listEl = document.getElementById('thoughtRelationList');
    listEl.innerHTML = '';
    const peers = getCurrentDayThoughtList().filter((item) => item.id !== sourceId);
    if (!peers.length) {
      listEl.innerHTML = '<div style="text-align:center;padding:14px;font-size:13px;color:var(--text-muted);">Нет других мыслей для связи</div>';
    } else {
      peers.forEach((peer) => {
        const isRel = Array.isArray(src.relatedIds) && src.relatedIds.includes(peer.id);
        const isOpp = Array.isArray(src.oppositeIds) && src.oppositeIds.includes(peer.id);
        const row = document.createElement('div');
        row.className = 'friend-card';
        row.style.flexDirection = 'column';
        row.style.alignItems = 'stretch';
        row.innerHTML = `
          <div style="font-size:14px;font-weight:800;">${peer.title || 'Без названия'}</div>
          <div class="btn-row-3" style="margin-top:6px;">
            <button type="button" class="${isRel ? 'primary-btn' : 'soft-btn'}" style="padding:7px;font-size:12px;" data-r="related" data-p="${peer.id}">♥ Связь</button>
            <button type="button" class="${isOpp ? 'primary-btn' : 'soft-btn'}" style="padding:7px;font-size:12px;" data-r="opposite" data-p="${peer.id}">⚡ Антипод</button>
            <button type="button" class="soft-btn" style="padding:7px;font-size:12px;" data-r="none" data-p="${peer.id}">✕ Нет</button>
          </div>
        `;
        listEl.appendChild(row);
      });
      listEl.querySelectorAll('[data-r]').forEach((b) => {
        b.addEventListener('click', () => {
          const kind = b.getAttribute('data-r');
          const pid = b.getAttribute('data-p');
          src.relatedIds = (src.relatedIds || []).filter((x) => x !== pid);
          src.oppositeIds = (src.oppositeIds || []).filter((x) => x !== pid);
          if (kind === 'related') src.relatedIds.push(pid);
          if (kind === 'opposite') src.oppositeIds.push(pid);
          saveState();
          openThoughtRelationModal(sourceId);
        });
      });
    }
    thoughtRelationModal.classList.add('open');
  }
  document.getElementById('openThoughtRelationBtn').addEventListener('click', () => {
    if (!viewingThoughtId) return;
    const id = viewingThoughtId;
    thoughtViewModal.classList.remove('open');
    openThoughtRelationModal(id);
  });
  document.getElementById('closeThoughtRelationModal').addEventListener('click', () => thoughtRelationModal.classList.remove('open'));

  // --- Ночной мир + часики/таймер ---
  const nightWorldModal = document.getElementById('nightWorldModal');
  let nightModalMode = 'create';

  function openNightWorldModal(mode = 'create') {
    nightModalMode = mode;
    const w = getActiveNightWorld();
    document.getElementById('nightWorldModalTitle').textContent = mode === 'rename' ? 'Изменить мир привычки' : 'Новый мир привычки';
    document.getElementById('nightHabitInput').value = mode === 'rename' ? w.habit : '';
    const existingTm = (state.timers || []).find((t) => t.worldId === w.id && !t.sourceThoughtId);
    document.getElementById('nightTimerEnabled').checked = !!existingTm?.enabled;
    document.getElementById('nightTimerTimeInput').value = existingTm?.timeHHMM || '11:30';
    document.getElementById('nightTimerLabelInput').value = existingTm?.title || (mode === 'rename' ? w.habit : '');
    nightWorldModal.classList.add('open');
  }

  document.getElementById('closeNightWorldModal').addEventListener('click', () => nightWorldModal.classList.remove('open'));
  document.getElementById('saveNightWorldBtn').addEventListener('click', () => {
    const habit = document.getElementById('nightHabitInput').value.trim() || 'тревожусь';
    let targetW = getActiveNightWorld();
    if (nightModalMode === 'rename') {
      targetW.habit = habit;
    } else {
      targetW = { id: `nworld_${Date.now()}`, habit, imps: [] };
      state.night.worlds.push(targetW);
      state.night.activeWorldId = targetW.id;
    }

    const tmEnabled = document.getElementById('nightTimerEnabled').checked;
    const tmTime = document.getElementById('nightTimerTimeInput').value || '11:30';
    const tmLabel = document.getElementById('nightTimerLabelInput').value.trim() || habit;
    state.timers = (state.timers || []).filter((t) => !(t.worldId === targetW.id && !t.sourceThoughtId));
    if (tmEnabled) {
      state.timers.push({
        id: `tm_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        title: tmLabel,
        timeHHMM: tmTime,
        worldId: targetW.id,
        enabled: true,
        lastTriggeredDateKey: ''
      });
    }

    saveState();
    nightWorldModal.classList.remove('open');
    playAsmrSound('spawn');
    renderTopHeader();
    syncCreaturesWithState();
  });

  // --- Просмотр шалости ---
  const impViewModal = document.getElementById('impViewModal');
  let viewingImpId = null;
  function openImpViewModal(impId) {
    const imp = getActiveNightWorld().imps.find((x) => x.id === impId);
    if (!imp) return;
    viewingImpId = imp.id;
    renderAnyIconToElement(document.getElementById('viewImpIcon'), imp);
    document.getElementById('viewImpTime').textContent = imp.packLabel || formatBirthTime(imp.createdAt);
    impViewModal.classList.add('open');
  }
  document.getElementById('closeImpViewModal').addEventListener('click', () => impViewModal.classList.remove('open'));
  document.getElementById('dissolveImpBtn').addEventListener('click', () => {
    if (!viewingImpId) return;
    const w = getActiveNightWorld();
    w.imps = w.imps.filter((x) => x.id !== viewingImpId);
    state.night.historyLog = (state.night.historyLog || []).filter((h) => h.id !== viewingImpId);
    saveState();
    impViewModal.classList.remove('open');
    playAsmrSound('dissolve');
    renderTopHeader();
    syncCreaturesWithState();
  });

  // --- Календарь (кнопка в левом нижнем углу и в настройках) ---
  const calendarModal = document.getElementById('calendarModal');
  function openCalendarModal() {
    const timersBox = document.getElementById('calTimersContainer');
    const worldsBox = document.getElementById('calWorldsContainer');
    const tms = state.timers || [];
    timersBox.innerHTML = tms.length
      ? tms.map((t) => `<div class="hint-card"><div class="hint-card-title">🕒 ${t.timeHHMM} • ${t.title}</div><div class="hint-card-text">${t.enabled ? 'Ежедневная проверка при входе в ночь включена' : 'Выключен'}</div></div>`).join('')
      : '<div class="hint-card"><div class="hint-card-text">Запланированных таймеров событий пока нет</div></div>';

    worldsBox.innerHTML = (state.night.worlds || []).map((w) => {
      const cnt = (w.imps || []).length;
      return `<div class="cal-world-group"><div class="cal-world-head"><span>Каждый раз когда я <strong>${w.habit}</strong></span><span class="world-count-badge">${cnt}</span></div></div>`;
    }).join('');
    calendarModal.classList.add('open');
  }

  document.getElementById('openCalendarBottomBtn').addEventListener('click', openCalendarModal);
  document.getElementById('openCalendarBtn').addEventListener('click', () => {
    document.getElementById('settingsModal').classList.remove('open');
    openCalendarModal();
  });
  document.getElementById('closeCalendarModal').addEventListener('click', () => calendarModal.classList.remove('open'));

  // --- Настройки, Магазин, Друзья, Онбординг ---
  const settingsModal = document.getElementById('settingsModal');
  function openSettingsModal() {
    ensureOnlineState();
    document.getElementById('newDaySection').style.display = state.mode === 'night' ? 'block' : 'none';
    document.getElementById('soundTogglePill').classList.toggle('on', !!state.soundEnabled);
    document.getElementById('perWorldThemePill').classList.toggle('on', !!state.perWorldTheme);
    renderThemeCardsInSettings();
    settingsModal.classList.add('open');
  }
  document.getElementById('closeSettingsModal').addEventListener('click', () => settingsModal.classList.remove('open'));

  function renderThemeCardsInSettings() {
    const sel = document.getElementById('themeSelector');
    sel.innerHTML = '';
    const isNight = state.mode === 'night';
    const cur = getCurrentWorldTheme();
    const list = isNight
      ? [
          { id: 'midnight', name: 'Полночный индиго', bg: '#1e263d' },
          { id: 'royal_night', name: '👑 Royal Black', bg: '#1a1c24' },
          { id: 'cats_night', name: '🐱 Котята ночь', bg: '#2f203d' },
          { id: 'marine_night', name: '🌊 Морской ночь', bg: '#0e2f47' }
        ]
      : [
          { id: 'morning', name: 'Утренний туман', bg: '#dce4e1' },
          { id: 'royal_day', name: '👑 Royal Black', bg: '#14161e' },
          { id: 'cats_day', name: '🐱 Котята', bg: '#f7cfe0' },
          { id: 'marine_day', name: '🌊 Морской', bg: '#b4dce9' }
        ];
    list.forEach((t) => {
      const card = document.createElement('div');
      card.className = 'theme-card' + (t.id === cur ? ' active' : '');
      card.innerHTML = `<div class="theme-dot" style="background:${t.bg};"></div><div class="theme-name">${t.name}</div>`;
      card.addEventListener('click', () => {
        setCurrentWorldTheme(t.id);
        saveState();
        applyVisualTheme();
        renderThemeCardsInSettings();
      });
      sel.appendChild(card);
    });
  }

  document.getElementById('soundToggleRow').addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    document.getElementById('soundTogglePill').classList.toggle('on', state.soundEnabled);
    saveState();
  });
  document.getElementById('perWorldThemeRow').addEventListener('click', () => {
    state.perWorldTheme = !state.perWorldTheme;
    document.getElementById('perWorldThemePill').classList.toggle('on', state.perWorldTheme);
    saveState();
    applyVisualTheme();
  });
  document.getElementById('newDayBtn').addEventListener('click', () => {
    getActiveNightWorld().imps = [];
    saveState();
    settingsModal.classList.remove('open');
    syncCreaturesWithState();
    renderTopHeader();
    showToast('Новый день начался ✦');
  });

  document.getElementById('settingsSavePinBtn').addEventListener('click', async () => {
    ensureOnlineState();
    const pin = document.getElementById('settingsNewPinInput').value.trim();
    if (!pin) { showToast('Введите PIN-код'); return; }
    state.online.pin = pin;
    document.getElementById('settingsNewPinInput').value = '';
    saveState();
    await pushStateToSupabaseCloud(true);
  });

  document.getElementById('settingsRestoreAccessBtn').addEventListener('click', async () => {
    const nick = document.getElementById('settingsRestoreNickInput').value.trim();
    const pin = document.getElementById('settingsRestorePinInput').value.trim();
    if (!nick || !pin) { showToast('Введите ник и PIN-код'); return; }
    try {
      const res = await fetch(`${SUPABASE_REST_URL}/profiles?nickname=ilike.${encodeURIComponent(nick)}&order=updated_at.desc&limit=5`, { headers: getSupabaseHeaders() });
      const rows = res.ok ? await res.json() : [];
      const match = Array.isArray(rows) ? rows.find((r) => String(r?.state_json?.online?.pin || '') === pin) : null;
      if (!match || !match.state_json) { showToast('Неверный ник или PIN-код'); return; }
      state = Object.assign(defaultState(), match.state_json);
      state.online = Object.assign({ myId: match.friend_code, friends: [], inbox: [], processedParcelIds: [] }, match.state_json.online || {}, { nickname: nick, pin });
      saveState();
      applyVisualTheme();
      renderTopHeader();
      syncCreaturesWithState();
      showToast(`Доступ к «${nick}» восстановлен ☁️`);
    } catch (e) { showToast('Ошибка сети'); }
  });

  const shopModal = document.getElementById('shopModal');
  function openShopModal() {
    ensureOnlineState();
    document.getElementById('shopFreeNickInput').value = state.online.nickname || '';
    const mapPacks = [
      ['royal', 'royal_day', 'royal_night'],
      ['cats', 'cats_day', 'cats_night'],
      ['marine', 'marine_day', 'marine_night'],
      ['postal', 'postal_day', 'postal_night'],
      ['biohazard', 'biohazard_day', 'biohazard_night'],
      ['lawn', 'lawn_day', 'lawn_night'],
      ['girls', 'girls_sakura', 'girls_velvet'],
      ['brutal', 'brutal_steel', 'brutal_obsidian'],
      ['ny', 'frost_ny', 'pine_ny']
    ];
    mapPacks.forEach(([key]) => {
      const claimed = !!state.shop[`${key}Claimed`];
      const active = !!state.shop[`${key}Active`];
      const claimBox = document.getElementById(`${key}ClaimBox`);
      const activeBox = document.getElementById(`${key}ActiveBox`);
      const pill = document.getElementById(`${key}ActiveTogglePill`);
      if (claimBox) claimBox.style.display = claimed ? 'none' : 'block';
      if (activeBox) activeBox.style.display = claimed ? 'flex' : 'none';
      if (pill) pill.classList.toggle('on', active);
    });
    shopModal.classList.add('open');
  }
  document.getElementById('closeShopModal').addEventListener('click', () => shopModal.classList.remove('open'));
  document.getElementById('shopFreeNickSaveBtn').addEventListener('click', async () => {
    ensureOnlineState();
    const nick = document.getElementById('shopFreeNickInput').value.trim();
    if (!nick) return;
    state.online.nickname = nick;
    saveState();
    await pushStateToSupabaseCloud(true);
  });

  [['royal', 'royal_day', 'royal_night'], ['cats', 'cats_day', 'cats_night'], ['marine', 'marine_day', 'marine_night'],
   ['postal', 'postal_day', 'postal_night'], ['biohazard', 'biohazard_day', 'biohazard_night'], ['lawn', 'lawn_day', 'lawn_night'],
   ['girls', 'girls_sakura', 'girls_velvet'], ['brutal', 'brutal_steel', 'brutal_obsidian'], ['ny', 'frost_ny', 'pine_ny']].forEach(([key, dTheme, nTheme]) => {
    const claimBtn = document.getElementById(`claim${key[0].toUpperCase() + key.slice(1)}PackBtn`);
    const row = document.getElementById(`${key}ActiveToggleRow`);
    const applyPackState = (enable) => {
      state.shop[`${key}Claimed`] = true;
      state.shop[`${key}Active`] = enable;
      if (enable) {
        state.day.theme = dTheme;
        state.night.theme = nTheme;
        setCurrentWorldTheme(state.mode === 'night' ? nTheme : dTheme);
      }
      saveState();
      applyVisualTheme();
      openShopModal();
    };
    if (claimBtn) claimBtn.addEventListener('click', () => applyPackState(true));
    if (row) row.addEventListener('click', () => applyPackState(!state.shop[`${key}Active`]));
  });

  document.getElementById('claimGiftsPackBtn').addEventListener('click', () => {
    state.shop.giftsPackClaimed = true;
    state.shop.giftsPackActive = true;
    saveState();
    showToast('Подарки открыты 🎁');
  });

  // --- Друзья и общие пространства ---
  const friendsModal = document.getElementById('friendsModal');
  function openFriendsModal() {
    ensureOnlineState();
    document.getElementById('myFriendCodeValue').textContent = state.online.myId;
    const fc = document.getElementById('friendsContainer');
    fc.innerHTML = state.online.friends.map((f) => `<div class="friend-card"><div><strong>${f.avatar} ${f.name}</strong><div style="font-size:11.5px;color:var(--text-muted);">${f.handle}</div></div></div>`).join('');
    const sel = document.getElementById('sharedFriendSelect');
    sel.innerHTML = state.online.friends.map((f) => `<option value="${f.id}">${f.avatar} ${f.name}</option>`).join('');
    const sc = document.getElementById('sharedSpacesContainer');
    const shared = state.day.spaces.filter((s) => !!s.sharedWithName);
    sc.innerHTML = shared.map((sp) => `<div class="friend-card"><div><strong>${sp.name}</strong><div style="font-size:11.5px;color:var(--accent-color);">👥 ${sp.sharedWithName}</div></div><button type="button" class="soft-btn" style="width:auto;padding:6px 12px;" data-open-sp="${sp.id}">Войти</button></div>`).join('');
    sc.querySelectorAll('[data-open-sp]').forEach((b) => {
      b.addEventListener('click', () => {
        state.mode = 'day';
        state.day.activeSpaceId = b.getAttribute('data-open-sp');
        dayPath = [];
        saveState();
        friendsModal.classList.remove('open');
        applyVisualTheme();
        renderTopHeader();
        syncCreaturesWithState();
      });
    });
    friendsModal.classList.add('open');
  }

  document.getElementById('closeFriendsModal').addEventListener('click', () => friendsModal.classList.remove('open'));
  document.getElementById('tabFriendsListBtn').addEventListener('click', () => {
    document.getElementById('friendsListPane').style.display = 'block';
    document.getElementById('inboxPane').style.display = 'none';
    document.getElementById('sharedSpacesPane').style.display = 'none';
  });
  document.getElementById('tabInboxBtn').addEventListener('click', () => {
    document.getElementById('friendsListPane').style.display = 'none';
    document.getElementById('inboxPane').style.display = 'block';
    document.getElementById('sharedSpacesPane').style.display = 'none';
    const ic = document.getElementById('inboxContainer');
    ic.innerHTML = state.online.inbox.length
      ? state.online.inbox.map((it) => `<div class="hint-card"><div class="hint-card-title">${it.title}</div><div class="hint-card-text">От: ${it.fromName}</div></div>`).join('')
      : '<div style="text-align:center;color:var(--text-muted);padding:16px;">Входящих нет</div>';
  });
  document.getElementById('tabSharedSpacesBtn').addEventListener('click', () => {
    document.getElementById('friendsListPane').style.display = 'none';
    document.getElementById('inboxPane').style.display = 'none';
    document.getElementById('sharedSpacesPane').style.display = 'block';
  });

  document.getElementById('confirmAddFriendBtn').addEventListener('click', () => {
    const raw = document.getElementById('addFriendInput').value.trim();
    if (!raw) return;
    ensureOnlineState();
    state.online.friends.push({ id: `fr_${Date.now()}`, name: raw.replace(/^@/, ''), handle: raw.startsWith('@') ? raw : `@${raw}`, avatar: '✨', online: true });
    document.getElementById('addFriendInput').value = '';
    saveState();
    openFriendsModal();
  });

  document.getElementById('createSharedSpaceBtn').addEventListener('click', async () => {
    ensureOnlineState();
    const fid = document.getElementById('sharedFriendSelect').value;
    const fr = state.online.friends.find((f) => f.id === fid) || state.online.friends[0];
    const spName = document.getElementById('sharedSpaceNameInput').value.trim() || `Общий мир (${fr.name})`;
    const now = Date.now();
    const spKey = `shared_${state.online.myId}_${fr.id}_${now}`;
    const newSp = {
      id: `space_shared_${now}`,
      sharedSpaceKey: spKey,
      name: spName,
      theme: state.day.theme || 'morning',
      sharedWithId: fr.id,
      sharedWithName: fr.name,
      thoughts: []
    };
    state.day.spaces.push(newSp);
    state.day.activeSpaceId = newSp.id;
    state.mode = 'day';
    dayPath = [];
    document.getElementById('sharedSpaceNameInput').value = '';
    saveState();
    await pushStateToSupabaseCloud(false);
    friendsModal.classList.remove('open');
    applyVisualTheme();
    renderTopHeader();
    syncCreaturesWithState();
    showToast(`Общий мир «${spName}» создан 👥`);
  });

  document.getElementById('forceCloudPullBtn').addEventListener('click', async () => {
    await pushStateToSupabaseCloud(true);
    await pullRecentParcelsFromSupabase();
    openFriendsModal();
  });

  document.getElementById('mainSyncArrowsBtn').addEventListener('click', async () => {
    const btn = document.getElementById('mainSyncArrowsBtn');
    btn.classList.add('spinning');
    await pushStateToSupabaseCloud(true);
    await pullRecentParcelsFromSupabase();
    setTimeout(() => btn.classList.remove('spinning'), 600);
  });

  // Отправка мысли другу
  const sendToFriendModal = document.getElementById('sendToFriendModal');
  let pendingShare = null;
  document.getElementById('shareThoughtBtn').addEventListener('click', () => {
    if (!viewingThoughtId) return;
    const th = findThoughtById(getActiveDaySpace().thoughts, viewingThoughtId);
    if (!th) return;
    pendingShare = { kind: 'thought', stickerId: th.stickerId, emoji: th.emoji || '', sourcePack: th.sourcePack || getActiveStylePack(), title: th.title, note: th.note || '' };
    thoughtViewModal.classList.remove('open');
    document.getElementById('sendPreviewBox').innerHTML = `<strong>${pendingShare.title}</strong>`;
    document.getElementById('sendFriendsList').innerHTML = state.online.friends.map((fr) => `
      <div class="friend-card"><span>${fr.avatar} ${fr.name}</span><button type="button" class="primary-btn" style="width:auto;padding:6px 12px;" data-to="${fr.handle}">Отправить ✈️</button></div>
    `).join('');
    document.querySelectorAll('[data-to]').forEach((b) => {
      b.addEventListener('click', async () => {
        const toCode = b.getAttribute('data-to');
        await fetch(`${SUPABASE_REST_URL}/parcels`, {
          method: 'POST',
          headers: getSupabaseHeaders(),
          body: JSON.stringify({
            payload_json: Object.assign({}, pendingShare, { toFriendCode: toCode, fromFriendCode: state.online.myId }),
            is_accepted: false,
            created_at: new Date().toISOString()
          })
        }).catch(() => {});
        sendToFriendModal.classList.remove('open');
        showToast('Отправлено ✈️');
      });
    });
    sendToFriendModal.classList.add('open');
  });
  document.getElementById('closeSendToFriendModal').addEventListener('click', () => sendToFriendModal.classList.remove('open'));
  document.getElementById('copyThoughtBtn').addEventListener('click', () => {
    if (!viewingThoughtId) return;
    const th = findThoughtById(getActiveDaySpace().thoughts, viewingThoughtId);
    if (th && navigator.clipboard) navigator.clipboard.writeText(`${th.title}\n${th.note || ''}`).catch(() => {});
    showToast('Скопировано 📋');
  });
  document.getElementById('copyAllNotesBtn').addEventListener('click', () => {
    const lines = [];
    (state.day.spaces || []).forEach((sp) => (sp.thoughts || []).forEach((t) => lines.push(`• ${t.title}: ${t.note || ''}`)));
    if (navigator.clipboard) navigator.clipboard.writeText(lines.join('\n')).catch(() => {});
    showToast('Все мысли скопированы 📋');
  });

  // Онбординг
  const onboardModal = document.getElementById('onboardModal');
  function openOnboarding(type) {
    ensureOnlineState();
    document.getElementById('onboardBadge').textContent = type === 'night' ? 'Ночь • Шалости и таймеры' : 'День • Мысли и связи';
    document.getElementById('onboardTitle').textContent = type === 'night' ? 'Ночной мир и проверка событий' : 'Дневной туман и связи';
    document.getElementById('onboardDesc').textContent = type === 'night'
      ? 'При входе в ночь часики проверяют прошедшие события: если событие пропущено — можно родить шалость в нужном мире.'
      : 'Создавай мысли, задавай им связи (полоски в цвет пака) и настраивай таймеры событий через часики.';
    document.getElementById('onboardNickInput').value = state.online.nickname || '';
    document.getElementById('onboardPinInput').value = state.online.pin || '';
    onboardModal.classList.add('open');
  }
  document.getElementById('onboardNextBtn').addEventListener('click', () => {
    ensureOnlineState();
    const nick = document.getElementById('onboardNickInput').value.trim();
    const pin = document.getElementById('onboardPinInput').value.trim();
    if (nick) state.online.nickname = nick;
    if (pin) state.online.pin = pin;
    saveState();
    try { localStorage.setItem(state.mode === 'night' ? ONBOARD_NIGHT_KEY : ONBOARD_DAY_KEY, '1'); } catch (e) {}
    onboardModal.classList.remove('open');
  });
  document.getElementById('openPatchLogBtn').addEventListener('click', () => {
    onboardModal.classList.remove('open');
    document.getElementById('patchLogList').innerHTML = '<div class="hint-card"><div class="hint-card-title">v1.1.5 • Модульная сборка</div><div class="hint-card-text">Перекрестие, календарь в левом нижнем углу, часики с проверкой пропусков ночью, бледные линии связей и фиксы синхронизации.</div></div>';
    document.getElementById('patchLogModal').classList.add('open');
  });
  document.getElementById('closePatchLogModal').addEventListener('click', () => document.getElementById('patchLogModal').classList.remove('open'));

  // --- Верхняя панель и кнопки ---
  function renderTopHeader() {
    const strip = document.getElementById('spacesStrip');
    const prefixEl = document.getElementById('worldPrefix');
    const titleEl = document.getElementById('worldTitleText');
    const badgeEl = document.getElementById('worldCountBadge');
    const pencilEl = document.getElementById('worldEditPencil');
    const sharedBadgeEl = document.getElementById('worldSharedBadge');
    strip.innerHTML = '';

    if (state.mode === 'day') {
      prefixEl.style.display = 'none';
      badgeEl.style.display = 'none';
      pencilEl.style.display = 'none';
      if (dayPath.length > 0) {
        if (sharedBadgeEl) sharedBadgeEl.style.display = 'none';
        const backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.className = 'glass-circle-btn';
        backBtn.textContent = '←';
        backBtn.addEventListener('click', () => {
          dayPath.pop();
          applyVisualTheme();
          renderTopHeader();
          syncCreaturesWithState();
        });
        strip.appendChild(backBtn);
        const th = findThoughtById(getActiveDaySpace().thoughts, dayPath[dayPath.length - 1]);
        titleEl.textContent = th?.title || 'Внутренний мир';
      } else {
        const sp = getActiveDaySpace();
        if (sharedBadgeEl) {
          sharedBadgeEl.style.display = sp.sharedWithName ? 'inline-flex' : 'none';
          sharedBadgeEl.textContent = sp.sharedWithName ? `👥 ${sp.sharedWithName}` : '';
        }
        state.day.spaces.forEach((s, idx) => {
          const pill = document.createElement('button');
          pill.type = 'button';
          pill.className = 'space-pill' + (s.id === sp.id ? ' active' : '') + (s.sharedWithName ? ' shared-pill' : '');
          pill.textContent = s.sharedWithName ? `${idx + 1}👥` : String(idx + 1);
          pill.addEventListener('click', () => {
            state.day.activeSpaceId = s.id;
            dayPath = [];
            saveState();
            applyVisualTheme();
            renderTopHeader();
            syncCreaturesWithState();
          });
          strip.appendChild(pill);
        });
        const addPill = document.createElement('button');
        addPill.type = 'button';
        addPill.className = 'space-pill';
        addPill.textContent = '+';
        addPill.addEventListener('click', () => {
          const n = state.day.spaces.length + 1;
          const ns = { id: `space_${Date.now()}`, name: `Пространство ${n}`, theme: state.day.theme || 'morning', thoughts: [] };
          state.day.spaces.push(ns);
          state.day.activeSpaceId = ns.id;
          dayPath = [];
          saveState();
          applyVisualTheme();
          renderTopHeader();
          syncCreaturesWithState();
        });
        strip.appendChild(addPill);
        titleEl.textContent = sp.name;
      }
    } else {
      if (sharedBadgeEl) sharedBadgeEl.style.display = 'none';
      const w = getActiveNightWorld();
      prefixEl.style.display = 'inline';
      badgeEl.style.display = 'inline-block';
      pencilEl.style.display = 'inline-flex';
      badgeEl.textContent = String(w.imps.length);
      titleEl.textContent = w.habit;

      state.night.worlds.forEach((item, idx) => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'space-pill' + (item.id === w.id ? ' active' : '');
        pill.textContent = String(idx + 1);
        pill.addEventListener('click', () => {
          state.night.activeWorldId = item.id;
          saveState();
          applyVisualTheme();
          renderTopHeader();
          syncCreaturesWithState();
        });
        strip.appendChild(pill);
      });
      const addNight = document.createElement('button');
      addNight.type = 'button';
      addNight.className = 'space-pill';
      addNight.textContent = '+';
      addNight.addEventListener('click', () => openNightWorldModal('create'));
      strip.appendChild(addNight);
    }
  }

  document.getElementById('worldCloudPill').addEventListener('click', () => {
    if (state.mode === 'night') openNightWorldModal('rename');
    else {
      const sp = getActiveDaySpace();
      const next = prompt('Новое название пространства:', sp.name);
      if (next && next.trim()) { sp.name = next.trim(); saveState(); renderTopHeader(); }
    }
  });

  document.getElementById('modeToggleBtn').addEventListener('click', () => {
    state.mode = state.mode === 'day' ? 'night' : 'day';
    saveState();
    playAsmrSound('tap');
    applyVisualTheme();
    renderTopHeader();
    syncCreaturesWithState();
    if (state.mode === 'night') {
      checkMissedNightTimers();
    }
  });

  document.getElementById('mainPlusBtn').addEventListener('click', () => {
    if (state.mode === 'day') {
      openThoughtFormModal('create');
    } else {
      const w = getActiveNightWorld();
      const imp = {
        id: `imp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        stickerId: NIGHT_STICKERS[Math.floor(Math.random() * NIGHT_STICKERS.length)]?.id || 'n_spark',
        hornStyle: HORN_STYLES[Math.floor(Math.random() * HORN_STYLES.length)],
        tint: HORN_TINTS[Math.floor(Math.random() * HORN_TINTS.length)],
        createdAt: Date.now()
      };
      w.imps.push(imp);
      state.night.historyLog.push({ id: imp.id, worldId: w.id, habit: w.habit, stickerId: imp.stickerId, dateKey: getLocalDateKey(imp.createdAt), createdAt: imp.createdAt });
      saveState();
      playAsmrSound('spawn');
      renderTopHeader();
      syncCreaturesWithState(imp.id);
    }
  });

  // --- Клик / перетаскивание на холсте ---
  let activePointerId = null;
  let draggedCreature = null;
  let startX = 0, startY = 0, movedDist = 0;

  canvas.addEventListener('pointerdown', (e) => {
    if (activePointerId !== null) return;
    activePointerId = e.pointerId;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    startX = px; startY = py; movedDist = 0;

    let hit = null;
    for (let i = creatures.length - 1; i >= 0; i--) {
      if (Math.hypot(creatures[i].x - px, creatures[i].y - py) < 46) {
        hit = creatures[i];
        break;
      }
    }
    if (hit) {
      draggedCreature = hit;
      hit.isDragging = true;
      hit.squashX = 1.12;
      hit.squashY = 0.9;
    } else {
      ripples.push({ x: px, y: py, r: 8, alpha: 0.7 });
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerId !== activePointerId || !draggedCreature) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    movedDist += Math.hypot(px - draggedCreature.x, py - draggedCreature.y);
    draggedCreature.x = Math.max(58, Math.min(width - 58, px));
    draggedCreature.y = Math.max(115, Math.min(height - 115, py));
  });

  function finishPointer(e) {
    if (e.pointerId !== activePointerId) return;
    if (draggedCreature) {
      const c = draggedCreature;
      c.isDragging = false;
      draggedCreature = null;
      if (movedDist < 10) {
        playAsmrSound('tap');
        if (state.mode === 'day') openThoughtViewModal(c.id);
        else openImpViewModal(c.id);
      }
    } else {
      const rect = canvas.getBoundingClientRect();
      const dx = (e.clientX || 0) - rect.left - startX;
      if (dx > 60 && state.mode === 'day' && dayPath.length > 0) {
        dayPath.pop();
        applyVisualTheme();
        renderTopHeader();
        syncCreaturesWithState();
      }
    }
    activePointerId = null;
  }

  canvas.addEventListener('pointerup', finishPointer);
  canvas.addEventListener('pointercancel', finishPointer);

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resizeCanvas);

  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    updateSimulation(dt);
    renderScene();
    requestAnimationFrame(loop);
  }

  function bootApp() {
    generateAppIcons();
    resizeCanvas();
    initAtmosphere();
    applyVisualTheme();
    updateFriendsBadge();
    renderTopHeader();
    syncCreaturesWithState();
    try {
      if (!localStorage.getItem(ONBOARD_DAY_KEY)) openOnboarding('day');
    } catch (e) {}
    requestAnimationFrame(loop);
    setTimeout(() => { pushStateToSupabaseCloud(false); pullRecentParcelsFromSupabase(); }, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootApp);
  } else {
    bootApp();
  }
})();
