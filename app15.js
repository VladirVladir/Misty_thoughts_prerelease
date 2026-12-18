(function () {  
 const STORAGE_KEY = 'mysli_i_shalosti_v2_modular';  
 const ONBOARD_DAY_KEY = 'mysli_i_shalosti_v2_onboard_day';  
 const ONBOARD_NIGHT_KEY = 'mysli_i_shalosti_v2_onboard_night';  
 const DAY_MS = 24 * 60 * 60 * 1000;  
  
 const S = window.APP_STICKERS;  
 const BASE_DAY_CATEGORIES = S.BASE_DAY_CATEGORIES;  
 const NEW_YEAR_DAY_CATEGORY = S.NEW_YEAR_DAY_CATEGORY;  
 const BRUTAL_DAY_CATEGORY = S.BRUTAL_DAY_CATEGORY;  
 const LAWN_DAY_CATEGORY = S.LAWN_DAY_CATEGORY;  
 const GIRLS_DAY_CATEGORY = S.GIRLS_DAY_CATEGORY;  
 const POSTAL_DAY_CATEGORY = S.POSTAL_DAY_CATEGORY;  
 const BIOHAZARD_DAY_CATEGORY = S.BIOHAZARD_DAY_CATEGORY;  
 const ALL_DAY_STICKERS = S.ALL_DAY_STICKERS;  
 const NIGHT_STICKERS = S.NIGHT_STICKERS;  
 const DAY_STICKER_MAP = S.DAY_STICKER_MAP;  
 const NIGHT_STICKER_MAP = S.NIGHT_STICKER_MAP;  
  
 const canvas = document.getElementById('mistCanvas');  
 const ctx = canvas.getContext('2d');  
 const stickerOverlay = document.getElementById('stickerOverlay');  
  
 let width = window.innerWidth;  
 let height = window.innerHeight;  
 let dpr = Math.min(window.devicePixelRatio || 1, 2);  
  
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
  
 ictx.strokeStyle = '#6aa374';  
 ictx.lineWidth = 4;  
 ictx.lineCap = 'round';  
 ictx.beginPath();  
 ictx.moveTo(90, 92);  
 ictx.lineTo(90, 68);  
 ictx.stroke();  
  
 ictx.fillStyle = '#8fd19e';  
 ictx.beginPath();  
 ictx.ellipse(79, 73, 10, 5.5, -0.45, 0, Math.PI * 2);  
 ictx.ellipse(101, 69, 10, 5.5, 0.45, 0, Math.PI * 2);  
 ictx.fill();  
  
 ictx.fillStyle = '#475569';  
 ictx.beginPath();  
 ictx.arc(75, 107, 3.6, 0, Math.PI * 2);  
 ictx.arc(105, 107, 3.6, 0, Math.PI * 2);  
 ictx.fill();  
  
 ictx.fillStyle = 'rgba(244, 154, 178, 0.65)';  
 ictx.beginPath();  
 ictx.ellipse(66, 113, 5, 3, 0, 0, Math.PI * 2);  
 ictx.ellipse(114, 113, 5, 3, 0, 0, Math.PI * 2);  
 ictx.fill();  
  
 const dataUrl = ic.toDataURL('image/png');  
 const fav = document.getElementById('dynamicFavicon');  
 const appIc = document.getElementById('dynamicAppleIcon');  
 if (fav) fav.href = dataUrl;  
 if (appIc) appIc.href = dataUrl;  
 } catch (e) {}  
 }  
  
 const HORN_STYLES = ['curved', 'straight', 'tiny'];  
 const HORN_TINTS = ['#e3a1cc', '#f2b885', '#c8a6f2', '#99d1f5', '#f59bb5', '#ffe08c'];  
  
 const NY_SPECIAL_IMPS = [  
 { type: 'reindeer', label: 'Оленёнок', tint: '#e8a87c', stickerId: 'n_star' },  
 { type: 'ushanka', label: 'Ушанка', tint: '#92ccf5', stickerId: 'n_candle' },  
 { type: 'tinsel', label: 'Мишура', tint: '#8ee0b5', stickerId: 'n_spark' },  
 { type: 'candycane', label: 'Леденцовый бесёнок', tint: '#f5849b', stickerId: 'n_sweet' },  
 { type: 'popper', label: 'Хлопушка', tint: '#ffe07d', stickerId: 'n_crown' }  
 ];  
  
 const BRUTAL_SPECIAL_IMPS = [  
 { type: 'boss_suit', label: 'Босс в костюме', tint: '#e06d53', stickerId: 'n_chart' },  
 { type: 'rocker_hair', label: 'Рокер с хаером', tint: '#f28b50', stickerId: 'n_guitar' },  
 { type: 'shades_agent', label: 'Агент в очках', tint: '#8fa8c8', stickerId: 'n_shades' },  
 { type: 'driver_pro', label: 'Ночной гонщик', tint: '#e0a97b', stickerId: 'n_bolt' }  
 ];  
  
 const GIRLS_SPECIAL_IMPS = [  
 { type: 'sakura_queen', label: 'Принцесса сакуры', tint: '#ff8ec4', stickerId: 'n_kiss' },  
 { type: 'tiara_fairy', label: 'Фея с тиарой', tint: '#ffd666', stickerId: 'n_diamond_pink' },  
 { type: 'velvet_bow', label: 'Бархатный бантик', tint: '#ff699f', stickerId: 'n_rose' },  
 { type: 'glam_cat', label: 'Гламурный котёнок', tint: '#e6a8ff', stickerId: 'n_heart' }  
 ];  
  
 const POSTAL_SPECIAL_IMPS = [  
 { type: 'postal_courier', label: 'Экспресс-курьер', tint: '#6ea4e8', stickerId: 'ps_envelope' },  
 { type: 'postal_cap', label: 'Почтальон в фуражке', tint: '#e05666', stickerId: 'ps_stamp' },  
 { type: 'postal_pigeon', label: 'Почтовый голубь', tint: '#ffd97d', stickerId: 'ps_pigeon' }  
 ];  
  
 const BIOHAZARD_SPECIAL_IMPS = [  
 { type: 'bh_unit', label: 'Капсула БИО-01', tint: '#a3e635', stickerId: 'bh_symbol' },  
 { type: 'bh_hazard', label: 'Контейнер Опасности', tint: '#eab308', stickerId: 'bh_barrel' },  
 { type: 'bh_reactor', label: 'Реакторный блок', tint: '#38bdf8', stickerId: 'bh_radar' }  
 ];  
  
 const LAWN_SPECIAL_IMPS = [  
 { type: 'lawn_shroom', label: 'Светящийся грибок', tint: '#7ee0a8', stickerId: 'n_mushroom_glow' },  
 { type: 'lawn_firefly', label: 'Ночной светлячок', tint: '#ffe66d', stickerId: 'n_firefly_imp' },  
 { type: 'lawn_owl', label: 'Лунная совушка', tint: '#b99ae6', stickerId: 'n_owl_imp' },  
 { type: 'lawn_moth', label: 'Ночной мотылёк', tint: '#8fd3f5', stickerId: 'n_moth_imp' }  
 ];  
  
 function defaultState() {  
 const now = Date.now();  
 return {  
 mode: 'day',  
 soundEnabled: true,  
 shop: {  
 nyClaimed: false,  
 nyActive: false,  
 brutalClaimed: false,  
 brutalActive: false,  
 lawnClaimed: false,  
 lawnActive: false,  
 girlsClaimed: false,  
 girlsActive: false,  
 postalClaimed: false,  
 postalActive: false,  
 biohazardClaimed: false,  
 biohazardActive: false,  
 giftsPackClaimed: false,  
 giftsPackActive: false  
 },  
 lang: 'ru',  
 perWorldTheme: true,  
 gifts: {  
 lastDropAt: 0,  
 inventory: {}  
 },  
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
 children: []  
 },  
 {  
 id: 'th_hint_2',  
 stickerId: 'd_compass',  
 emoji: '',  
 title: 'Миры внутри мыслей',  
 note: 'Нажми на меня и выбери «Войти в мир», или просто перетащи одну мысль прямо внутрь другой!',  
 createdAt: now,  
 lastInteractedAt: now,  
 children: []  
 },  
 {  
 id: 'th_hint_3',  
 stickerId: 'd_sparkle',  
 emoji: '',  
 title: 'Подарки и гардероб 🎁',  
 note: 'Раз в 30 минут в тумане появляется подарок. Каждый подарок даёт 1 расходуемый эффект — нажми на плечики в редактировании, чтобы надеть!',  
 createdAt: now,  
 lastInteractedAt: now,  
 children: []  
 }  
 ]  
 }  
 ]  
 },  
 night: {  
 activeWorldId: 'nworld_1',  
 theme: 'midnight',  
 worlds: [  
 {  
 id: 'nworld_1',  
 habit: 'тревожусь',  
 imps: []  
 }  
 ],  
 historyLog: []  
 }  
 };  
 }  
  
 function loadState() {  
 const def = defaultState();  
 try {  
 const raw = localStorage.getItem(STORAGE_KEY);  
 if (!raw) return def;  
 const parsed = JSON.parse(raw);  
 if (!parsed || typeof parsed !== 'object') return def;  
  
 return {  
 mode: parsed.mode === 'night' ? 'night' : 'day',  
 lang: parsed.lang === 'en' ? 'en' : 'ru',  
 perWorldTheme: parsed.perWorldTheme !== false,  
 soundEnabled: parsed.soundEnabled !== false,  
 gifts: {  
 lastDropAt: Number(parsed.gifts?.lastDropAt || 0),  
 inventory: (parsed.gifts && typeof parsed.gifts.inventory === 'object' && parsed.gifts.inventory !== null) ? parsed.gifts.inventory : {}  
 },  
 shop: {  
 nyClaimed: !!(parsed.shop && parsed.shop.nyClaimed),  
 nyActive: !!(parsed.shop && parsed.shop.nyActive),  
 brutalClaimed: !!(parsed.shop && parsed.shop.brutalClaimed),  
 brutalActive: !!(parsed.shop && parsed.shop.brutalActive),  
 lawnClaimed: !!(parsed.shop && parsed.shop.lawnClaimed),  
 lawnActive: !!(parsed.shop && parsed.shop.lawnActive),  
 girlsClaimed: !!(parsed.shop && parsed.shop.girlsClaimed),  
 girlsActive: !!(parsed.shop && parsed.shop.girlsActive),  
 postalClaimed: !!(parsed.shop && parsed.shop.postalClaimed),  
 postalActive: !!(parsed.shop && parsed.shop.postalActive),  
 biohazardClaimed: !!(parsed.shop && parsed.shop.biohazardClaimed),  
 biohazardActive: !!(parsed.shop && parsed.shop.biohazardActive),  
 giftsPackClaimed: !!(parsed.shop && parsed.shop.giftsPackClaimed),  
 giftsPackActive: !!(parsed.shop && parsed.shop.giftsPackActive)  
 },  
 day: {  
 activeSpaceId: parsed.day?.activeSpaceId || def.day.activeSpaceId,  
 theme: parsed.day?.theme || 'morning',  
 spaces: Array.isArray(parsed.day?.spaces) && parsed.day.spaces.length ? parsed.day.spaces : def.day.spaces  
 },  
 night: {  
 activeWorldId: parsed.night?.activeWorldId || def.night.activeWorldId,  
 theme: parsed.night?.theme || 'midnight',  
 worlds: Array.isArray(parsed.night?.worlds) && parsed.night.worlds.length ? parsed.night.worlds : def.night.worlds,  
 historyLog: Array.isArray(parsed.night?.historyLog) ? parsed.night.historyLog : []  
 },  
 online: (parsed.online && typeof parsed.online === 'object') ? parsed.online : null  
 };  
 } catch (e) {  
 return def;  
 }  
 }  
  
 let state = loadState();  
 let dayPath = [];  
  
 function saveState() {  
 try {  
 localStorage.setItem(STORAGE_KEY, JSON.stringify(state));  
 } catch (e) {}  
 scheduleCloudSave();  
 }  
  
 function isNewYearActive() { return !!(state.shop && state.shop.nyClaimed && state.shop.nyActive); }  
 function isBrutalActive() { return !!(state.shop && state.shop.brutalClaimed && state.shop.brutalActive); }  
 function isLawnActive() { return !!(state.shop && state.shop.lawnClaimed && state.shop.lawnActive); }  
 function isGirlsActive() { return !!(state.shop && state.shop.girlsClaimed && state.shop.girlsActive); }  
 function isPostalActive() { return !!(state.shop && state.shop.postalClaimed && state.shop.postalActive); }  
 function isBiohazardActive() { return !!(state.shop && state.shop.biohazardClaimed && state.shop.biohazardActive); }  
  
 function getActiveStylePack() {  
 if (isBiohazardActive()) return 'biohazard';  
 if (isPostalActive()) return 'postal';  
 if (isBrutalActive()) return 'brutal';  
 if (isGirlsActive()) return 'girls';  
 if (isNewYearActive()) return 'ny';  
 if (isLawnActive()) return 'lawn';  
 return 'base';  
 }  
  
 function getAvailableDayCategories() {  
 const list = [...BASE_DAY_CATEGORIES];  
 if (isGirlsActive()) list.unshift(GIRLS_DAY_CATEGORY);  
 if (isPostalActive()) list.unshift(POSTAL_DAY_CATEGORY);  
 if (isBiohazardActive()) list.unshift(BIOHAZARD_DAY_CATEGORY);  
 if (isLawnActive()) list.unshift(LAWN_DAY_CATEGORY);  
 if (isBrutalActive()) list.unshift(BRUTAL_DAY_CATEGORY);  
 if (isNewYearActive()) list.unshift(NEW_YEAR_DAY_CATEGORY);  
 return list;  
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
 if (!el) return;  
 if (item.emoji && item.emoji.trim()) {  
 el.innerHTML = `<span class="creature-emoji">${item.emoji.trim()}</span>`;  
 return;  
 }  
 const svg = DAY_STICKER_MAP.get(item.stickerId) || NIGHT_STICKER_MAP.get(item.stickerId) || ALL_DAY_STICKERS[0].svg;  
 el.innerHTML = svg;  
 }  
  
 // АСМР-звук  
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
 gain.gain.linearRampToValueAtTime(0.065, now + 0.03);  
 gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.34);  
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
 gain.gain.linearRampToValueAtTime(0.055, now + 0.03);  
 gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.36);  
 } else {  
 osc.type = 'sine';  
 osc.frequency.setValueAtTime(460, now);  
 osc.frequency.exponentialRampToValueAtTime(610, now + 0.09);  
 gain.gain.setValueAtTime(0.001, now);  
 gain.gain.linearRampToValueAtTime(0.045, now + 0.015);  
 gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.18);  
 }  
 osc.connect(gain);  
 gain.connect(audioCtx.destination);  
 osc.start(now);  
 osc.stop(now + 0.4);  
 } catch (e) {}  
 }  
  
 let toastTimer = null;  
 let lastDeletedBackup = null;  
 function showToast(msg, withUndo = false) {  
 const el = document.getElementById('toastPill');  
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
 const backup = lastDeletedBackup;  
 lastDeletedBackup = null;  
 if (backup.mode === 'day') {  
 const sp = state.day.spaces.find((s) => s.id === backup.spaceId) || getActiveDaySpace();  
 let targetList = sp.thoughts;  
 for (const pid of backup.path) {  
 const found = targetList.find((item) => item.id === pid);  
 if (found) {  
 if (!Array.isArray(found.children)) found.children = [];  
 targetList = found.children;  
 }  
 }  
 targetList.push(backup.item);  
 } else {  
 const w = state.night.worlds.find((item) => item.id === backup.worldId) || getActiveNightWorld();  
 w.imps.push(backup.item);  
 if (backup.historyItem) state.night.historyLog.push(backup.historyItem);  
 }  
 saveState();  
 playAsmrSound('spawn');  
 renderTopHeader();  
 syncCreaturesWithState(backup.item.id);  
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
 if (Array.isArray(list[i].children) && removeThoughtById(list[i].children, id)) {  
 return true;  
 }  
 }  
 return false;  
 }  
  
 function getCurrentDayThoughtList() {  
 const sp = getActiveDaySpace();  
 let list = sp.thoughts;  
 const validPath = [];  
 for (const id of dayPath) {  
 const found = list.find((item) => item.id === id);  
 if (found) {  
 if (!Array.isArray(found.children)) found.children = [];  
 list = found.children;  
 validPath.push(id);  
 } else {  
 break;  
 }  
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
  
 function getLocalDateKey(ts = Date.now()) {  
 const d = new Date(ts);  
 return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;  
 }  
  
 function formatBirthTime(ts = Date.now()) {  
 const d = new Date(ts);  
 return `Появилась в ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;  
 }  
  
 function makeRandomImpData() {  
 const candidates = [];  
 const isNY = isNewYearActive();  
 if (isNY) {  
 NY_SPECIAL_IMPS.forEach((s) => candidates.push({ variant: s.type, label: s.label, tint: s.tint, stickerId: s.stickerId }));  
 }  
 if (isBrutalActive()) {  
 BRUTAL_SPECIAL_IMPS.forEach((s) => candidates.push({ variant: s.type, label: s.label, tint: s.tint, stickerId: s.stickerId }));  
 }  
 if (isGirlsActive()) {  
 GIRLS_SPECIAL_IMPS.forEach((s) => candidates.push({ variant: s.type, label: s.label, tint: s.tint, stickerId: s.stickerId }));  
 }  
 if (isPostalActive()) {  
 POSTAL_SPECIAL_IMPS.forEach((s) => candidates.push({ variant: s.type, label: s.label, tint: s.tint, stickerId: s.stickerId }));  
 }  
 if (isBiohazardActive()) {  
 BIOHAZARD_SPECIAL_IMPS.forEach((s) => candidates.push({ variant: s.type, label: s.label, tint: s.tint, stickerId: s.stickerId }));  
 }  
 if (isLawnActive()) {  
 LAWN_SPECIAL_IMPS.forEach((s) => candidates.push({ variant: s.type, label: s.label, tint: s.tint, stickerId: s.stickerId }));  
 }  
  
 if (candidates.length > 0 && Math.random() < 0.65) {  
 const spec = candidates[Math.floor(Math.random() * candidates.length)];  
 return {  
 id: `imp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,  
 stickerId: spec.stickerId,  
 hornStyle: 'curved',  
 tint: spec.tint,  
 packVariant: spec.variant,  
 packLabel: spec.label,  
 createdAt: Date.now()  
 };  
 }  
  
 const st = NIGHT_STICKERS[Math.floor(Math.random() * NIGHT_STICKERS.length)];  
 const hornStyle = HORN_STYLES[Math.floor(Math.random() * HORN_STYLES.length)];  
 const tint = HORN_TINTS[Math.floor(Math.random() * HORN_TINTS.length)];  
 return {  
 id: `imp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,  
 stickerId: st.id,  
 hornStyle,  
 tint,  
 createdAt: Date.now()  
 };  
 }  
  
  
 const GIFT_ITEMS = [  
 { id: 'none', icon: '✨', nameRu: 'Без эффекта', nameEn: 'No aura', descRu: 'Классический облик', descEn: 'Classic look', pack: 'base' },  
 // 4 базовых подарка  
 { id: 'golden_idea', icon: '💡', nameRu: 'Золотая идея', nameEn: 'Golden Idea', descRu: 'Сияющие лучи и золотой ореол', descEn: 'Radiant golden rays & halo', pack: 'base' },  
 { id: 'fire_frame', icon: '🔥', nameRu: 'Живое пламя', nameEn: 'Living Flame', descRu: 'Языки огня строго по контуру', descEn: 'Contour-adaptive fire frame', pack: 'base' },  
 { id: 'dirty_trail', icon: '🌫️', nameRu: 'Шлейф грязной мысли', nameEn: 'Smoky Trail', descRu: 'Густой дымный шлейф и облачка', descEn: 'Dense smoky trail & clouds', pack: 'base' },  
 { id: 'cosmic_orbit', icon: '🪐', nameRu: 'Космическая орбита', nameEn: 'Cosmic Orbit', descRu: 'Кольцо сатурна и яркая звезда', descEn: 'Planetary ring & bright star', pack: 'base' },  
 // 2 подарка пака «Живой Газон»  
 { id: 'bio_spores', icon: '🌿', nameRu: 'Лесные светлячки', nameEn: 'Forest Fireflies', descRu: 'Пак «Газон» • Изумрудные огоньки', descEn: 'Lawn Pack • Emerald fireflies', pack: 'lawn' },  
 { id: 'mushroom_ring', icon: '🍄', nameRu: 'Грибной венок', nameEn: 'Mushroom Wreath', descRu: 'Пак «Газон» • Светящиеся грибочки', descEn: 'Lawn Pack • Glowing mushrooms', pack: 'lawn' },  
 // 2 подарка пака «For Girls Only»  
 { id: 'sakura_ring', icon: '🌸', nameRu: 'Венок сакуры', nameEn: 'Sakura Wreath', descRu: 'For Girls • Лепестки сакуры вокруг', descEn: 'For Girls • Orbiting sakura petals', pack: 'girls' },  
 { id: 'royal_halo', icon: '👑', nameRu: 'Королевский венец', nameEn: 'Royal Halo', descRu: 'For Girls • Парящий золотой нимб', descEn: 'For Girls • Floating golden halo', pack: 'girls' },  
 // 2 подарка пака «Tiny Brutal Pack»  
 { id: 'shadow_flame', icon: '🔮', nameRu: 'Тёмное пламя', nameEn: 'Shadow Flame', descRu: 'Brutal Pack • Мистический огонь', descEn: 'Brutal Pack • Mystic dark flame', pack: 'brutal' },  
 { id: 'gold_bullion', icon: '💰', nameRu: 'Золотой капитал', nameEn: 'Gold Capital', descRu: 'Brutal Pack • Слитки и золотой блеск', descEn: 'Brutal Pack • Gold bars & shimmer', pack: 'brutal' },  
 // 2 подарка пака «Почтовый пак»  
 { id: 'wax_seal_aura', icon: '📮', nameRu: 'Сургучная печать', nameEn: 'Wax Seal', descRu: 'Почта • Алая печать и штемпели', descEn: 'Postal • Crimson seal & stamps', pack: 'postal' },  
 { id: 'airmail_wings', icon: '✈️', nameRu: 'Авиапочта', nameEn: 'Airmail Express', descRu: 'Почта • Полосатый авиаконтур', descEn: 'Postal • Striped airmail border', pack: 'postal' },  
 // 2 подарка пака «Biohazard»  
 { id: 'toxic_spores', icon: '☣️', nameRu: 'Токсичные споры', nameEn: 'Toxic Spores', descRu: 'Biohazard • Кислотное свечение', descEn: 'Biohazard • Acidic spore glow', pack: 'biohazard' },  
 { id: 'hazard_frame', icon: '⚠️', nameRu: 'Контур карантина', nameEn: 'Quarantine Frame', descRu: 'Biohazard • Сигнальная лента по краю', descEn: 'Biohazard • Hazard stripes border', pack: 'biohazard' },  
 // 2 подарка пака «Новый год»  
 { id: 'garland_lights', icon: '🎄', nameRu: 'Гирлянда огоньков', nameEn: 'Holiday Lights', descRu: 'Новый год • Мигающие лампочки', descEn: 'New Year • Blinking fairy lights', pack: 'ny' },  
 { id: 'aurora_sparkle', icon: '✨', nameRu: 'Северное сияние', nameEn: 'Northern Lights', descRu: 'Новый год • Полярное свечение', descEn: 'New Year • Polar aurora glow', pack: 'ny' }  
 ];  
  
 function isGiftItemUnlockedByPack(item) {  
 if (!item || item.pack === 'base') return true;  
 if (item.pack === 'lawn') return !!(state.shop && state.shop.lawnClaimed);  
 if (item.pack === 'girls') return !!(state.shop && state.shop.girlsClaimed);  
 if (item.pack === 'brutal') return !!(state.shop && state.shop.brutalClaimed);  
 if (item.pack === 'ny') return !!(state.shop && state.shop.nyClaimed);  
 if (item.pack === 'postal') return !!(state.shop && state.shop.postalClaimed);  
 if (item.pack === 'biohazard') return !!(state.shop && state.shop.biohazardClaimed);  
 return false;  
 }  
  
 let floatingGiftBox = null;  
 const GIFT_COOLDOWN_MS = 30 * 60 * 1000;  
  
 function isGiftsPackActive() {  
 return !!(state.shop && state.shop.giftsPackClaimed && state.shop.giftsPackActive);  
 }  
  
 function getGiftCount(id) {  
 if (id === 'none') return Infinity;  
 return Number((state.gifts && state.gifts.inventory && state.gifts.inventory[id]) || 0);  
 }  
  
 function trySpawnTimedGift(forceNow = false) {  
 if (floatingGiftBox) return;  
 const now = Date.now();  
 if (!forceNow && state.gifts.lastDropAt && (now - state.gifts.lastDropAt) < GIFT_COOLDOWN_MS) return;  
  
 const pool = GIFT_ITEMS.filter((g) => g.id !== 'none' && isGiftItemUnlockedByPack(g));  
 const zeroPool = pool.filter((g) => getGiftCount(g.id) === 0);  
 const chosen = (zeroPool.length > 0 ? zeroPool : pool)[Math.floor(Math.random() * (zeroPool.length > 0 ? zeroPool.length : pool.length))];  
 if (!chosen) return;  
  
 state.gifts.lastDropAt = now;  
 saveState();  
  
 floatingGiftBox = {  
 x: width * (0.28 + Math.random() * 0.44),  
 y: height * (0.28 + Math.random() * 0.28),  
 phase: 0,  
 giftId: chosen.id  
 };  
 }  
  
 function claimFloatingGift() {  
 if (!floatingGiftBox) return;  
 const gift = GIFT_ITEMS.find((g) => g.id === floatingGiftBox.giftId) || GIFT_ITEMS[1];  
 if (!state.gifts.inventory) state.gifts.inventory = {};  
 state.gifts.inventory[gift.id] = getGiftCount(gift.id) + 1;  
 saveState();  
 spawnFireworkBurst(floatingGiftBox.x, floatingGiftBox.y);  
 playAsmrSound('spawn');  
 floatingGiftBox = null;  
 const countNow = getGiftCount(gift.id);  
 const label = state.lang === 'en'  
 ? `Gift received: ${gift.nameEn} (×${countNow}) 🎁`  
 : `Подарок получен: ${gift.nameRu} (×${countNow}) 🎁`;  
 showToast(label);  
 }  
  
 function getContourPoint(ang, radius, isBrutal) {  
 if (!isBrutal) {  
 return { x: Math.cos(ang) * radius, y: Math.sin(ang) * radius };  
 }  
 // Точный расчёт точки на скруглённом квадрате (roundRect(-r, -r, 2r, 2r, cornerR))  
 const cornerR = radius * 0.62;  
 const inner = radius - cornerR;  
 const cos = Math.cos(ang);  
 const sin = Math.sin(ang);  
 const maxC = Math.max(Math.abs(cos), Math.abs(sin)) || 1;  
 const sx = (cos / maxC) * radius;  
 const sy = (sin / maxC) * radius;  
 if (Math.abs(sx) > inner && Math.abs(sy) > inner) {  
 const cx = Math.sign(sx) * inner;  
 const cy = Math.sign(sy) * inner;  
 const dx = sx - cx;  
 const dy = sy - cy;  
 const len = Math.hypot(dx, dy) || 1;  
 return { x: cx + (dx / len) * cornerR, y: cy + (dy / len) * cornerR };  
 }  
 return { x: sx, y: sy };  
 }  
  
 function strokeCreatureContour(r, isBrutal) {  
 ctx.beginPath();  
 if (isBrutal) ctx.roundRect(-r, -r, r * 2, r * 2, r * 0.62);  
 else ctx.arc(0, 0, r, 0, Math.PI * 2);  
 ctx.stroke();  
 }  
  
 function drawCreatureAuraBack(c, r) {  
 const aura = c.aura || 'none';  
 if (aura === 'none') return;  
 const isBrutal = isBrutalActive() || isPostalActive() || isBiohazardActive() || c.sourcePack === 'brutal' || c.sourcePack === 'postal' || c.sourcePack === 'biohazard';  
  
 ctx.save();  
 if (aura === 'golden_idea') {  
 const pulse = 1 + Math.sin(c.phase * 2.2) * 0.07;  
 const g = ctx.createRadialGradient(0, 0, r * 0.5, 0, 0, (r + 26) * pulse);  
 g.addColorStop(0, 'rgba(255, 232, 128, 0.78)');  
 g.addColorStop(0.55, 'rgba(255, 192, 48, 0.34)');  
 g.addColorStop(1, 'rgba(255, 192, 48, 0)');  
 ctx.fillStyle = g;  
 ctx.beginPath();  
 ctx.arc(0, 0, (r + 26) * pulse, 0, Math.PI * 2);  
 ctx.fill();  
  
 // Вращающиеся золотые лучи  
 ctx.strokeStyle = 'rgba(255, 214, 92, 0.45)';  
 ctx.lineWidth = 2;  
 ctx.lineCap = 'round';  
 for (let i = 0; i < 8; i++) {  
 const ang = (i * Math.PI) / 4 + c.phase * 0.45;  
 const p1 = getContourPoint(ang, r + 4, isBrutal);  
 const p2 = getContourPoint(ang, r + 14 + Math.sin(c.phase * 3 + i) * 3, isBrutal);  
 ctx.beginPath();  
 ctx.moveTo(p1.x, p1.y);  
 ctx.lineTo(p2.x, p2.y);  
 ctx.stroke();  
 }  
 } else if (aura === 'fire_frame' || aura === 'shadow_flame') {  
 const isShadow = aura === 'shadow_flame';  
 const outerColor = isShadow ? 'rgba(138, 79, 255, 0.55)' : 'rgba(255, 94, 43, 0.62)';  
 const midColor = isShadow ? 'rgba(196, 130, 255, 0.78)' : 'rgba(255, 168, 52, 0.82)';  
 const coreColor = isShadow ? 'rgba(242, 224, 255, 0.9)' : 'rgba(255, 244, 179, 0.92)';  
  
 // Мягкий огненный ореол  
 ctx.strokeStyle = outerColor;  
 ctx.lineWidth = 7;  
 strokeCreatureContour(r + 2, isBrutal);  
  
 // Многослойные языки пламени строго по контуру (круг или скруглённый квадрат!)  
 const count = 16;  
 for (let i = 0; i < count; i++) {  
 const ang = (i * Math.PI * 2) / count + Math.sin(c.phase * 1.2 + i) * 0.08;  
 const wave = Math.sin(c.phase * 7.5 + i * 1.9);  
 const pt = getContourPoint(ang, r + 1.5, isBrutal);  
 const flameH = 6.5 + wave * 2.8;  
 const riseY = -Math.abs(wave) * 3.2 - 1.5;  
  
 ctx.fillStyle = outerColor;  
 ctx.beginPath();  
 ctx.ellipse(pt.x, pt.y + riseY, 5.2, flameH, 0, 0, Math.PI * 2);  
 ctx.fill();  
  
 ctx.fillStyle = midColor;  
 ctx.beginPath();  
 ctx.ellipse(pt.x, pt.y + riseY * 0.7, 3.4, flameH * 0.68, 0, 0, Math.PI * 2);  
 ctx.fill();  
  
 if (i % 2 === 0) {  
 ctx.fillStyle = coreColor;  
 ctx.beginPath();  
 ctx.arc(pt.x, pt.y, 2.1, 0, Math.PI * 2);  
 ctx.fill();  
 }  
 }  
 } else if (aura === 'dirty_trail') {  
 // Густой заметный ореол грязного тумана + клубящийся хвост облачков  
 const g = ctx.createRadialGradient(0, 0, r * 0.65, 0, 0, r + 22);  
 g.addColorStop(0, 'rgba(72, 78, 92, 0.58)');  
 g.addColorStop(0.65, 'rgba(94, 100, 114, 0.32)');  
 g.addColorStop(1, 'rgba(72, 78, 92, 0)');  
 ctx.fillStyle = g;  
 ctx.beginPath();  
 ctx.arc(0, 0, r + 22, 0, Math.PI * 2);  
 ctx.fill();  
  
 // Клубы серо-дымчатых облаков вокруг и тянущийся хвост  
 for (let k = 0; k < 7; k++) {  
 const ang = (k * Math.PI * 2) / 7 + c.phase * 0.9;  
 const pt = getContourPoint(ang, r + 3 + Math.sin(c.phase * 3 + k) * 3, isBrutal);  
 ctx.fillStyle = k % 2 === 0 ? 'rgba(78, 84, 98, 0.52)' : 'rgba(112, 118, 132, 0.44)';  
 ctx.beginPath();  
 ctx.arc(pt.x, pt.y, 7.5 + Math.sin(c.phase * 4 + k) * 2, 0, Math.PI * 2);  
 ctx.fill();  
 }  
 // Выраженный шлейф позади существа  
 for (let t = 1; t <= 4; t++) {  
 const tx = -c.facing * (r * 0.6 + t * 11);  
 const ty = 6 + Math.sin(c.phase * 4 - t * 1.1) * (4 + t);  
 ctx.fillStyle = `rgba(74, 80, 94, ${0.52 - t * 0.09})`;  
 ctx.beginPath();  
 ctx.arc(tx, ty, 11 - t * 1.4, 0, Math.PI * 2);  
 ctx.fill();  
 }  
 } else if (aura === 'royal_halo') {  
 const floatY = -r - 12 + Math.sin(c.phase * 2.5) * 2.2;  
 ctx.strokeStyle = 'rgba(255, 214, 82, 0.92)';  
 ctx.lineWidth = 3;  
 ctx.beginPath();  
 ctx.ellipse(0, floatY, 16, 4.5, 0, 0, Math.PI * 2);  
 ctx.stroke();  
 ctx.strokeStyle = 'rgba(255, 248, 200, 0.95)';  
 ctx.lineWidth = 1.2;  
 ctx.beginPath();  
 ctx.ellipse(0, floatY, 16, 4.5, 0, Math.PI * 1.1, Math.PI * 1.9);  
 ctx.stroke();  
 } else if (aura === 'bio_spores') {  
 const g = ctx.createRadialGradient(0, 0, r * 0.6, 0, 0, r + 20);  
 g.addColorStop(0, 'rgba(126, 224, 168, 0.5)');  
 g.addColorStop(1, 'rgba(126, 224, 168, 0)');  
 ctx.fillStyle = g;  
 ctx.beginPath();  
 ctx.arc(0, 0, r + 20, 0, Math.PI * 2);  
 ctx.fill();  
  
 for (let f = 0; f < 5; f++) {  
 const ang = c.phase * 0.9 + (f * Math.PI * 2) / 5;  
 const pt = getContourPoint(ang, r + 9 + Math.sin(c.phase * 2 + f) * 3, isBrutal);  
 ctx.fillStyle = 'rgba(255, 238, 128, 0.9)';  
 ctx.beginPath();  
 ctx.arc(pt.x, pt.y, 2.5, 0, Math.PI * 2);  
 ctx.fill();  
 }  
 } else if (aura === 'mushroom_ring') {  
 for (let m = 0; m < 6; m++) {  
 const ang = (m * Math.PI * 2) / 6 + c.phase * 0.35;  
 const pt = getContourPoint(ang, r + 6, isBrutal);  
 ctx.save();  
 ctx.translate(pt.x, pt.y);  
 ctx.fillStyle = '#f5efe6';  
 ctx.fillRect(-1.8, -1, 3.6, 5);  
 ctx.fillStyle = m % 2 === 0 ? '#7ee0a8' : '#ff9ec9';  
 ctx.beginPath();  
 ctx.arc(0, -1, 5.2, Math.PI, 0);  
 ctx.fill();  
 ctx.restore();  
 }  
 } else if (aura === 'sakura_ring') {  
 for (let s = 0; s < 7; s++) {  
 const ang = c.phase * 0.7 + (s * Math.PI * 2) / 7;  
 const pt = getContourPoint(ang, r + 7, isBrutal);  
 ctx.save();  
 ctx.translate(pt.x, pt.y);  
 ctx.rotate(ang + c.phase);  
 ctx.fillStyle = s % 2 === 0 ? 'rgba(255, 166, 208, 0.9)' : 'rgba(255, 214, 234, 0.92)';  
 ctx.beginPath();  
 ctx.ellipse(0, 0, 4.8, 2.7, 0, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.restore();  
 }  
 } else if (aura === 'cosmic_orbit') {  
 ctx.save();  
 ctx.rotate(-0.32);  
 ctx.strokeStyle = 'rgba(162, 148, 255, 0.72)';  
 ctx.lineWidth = 2.2;  
 ctx.beginPath();  
 ctx.ellipse(0, 0, r + 15, (r + 15) * 0.36, 0, 0, Math.PI * 2);  
 ctx.stroke();  
 const satX = Math.cos(c.phase * 1.8) * (r + 15);  
 const satY = Math.sin(c.phase * 1.8) * (r + 15) * 0.36;  
 ctx.fillStyle = '#ffd966';  
 ctx.beginPath();  
 ctx.arc(satX, satY, 3.8, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.restore();  
 } else if (aura === 'gold_bullion') {  
 ctx.strokeStyle = 'rgba(255, 209, 102, 0.85)';  
 ctx.lineWidth = 2.6;  
 strokeCreatureContour(r + 3.5, isBrutal);  
 for (let g = 0; g < 4; g++) {  
 const ang = c.phase * 0.8 + (g * Math.PI) / 2;  
 const pt = getContourPoint(ang, r + 10, isBrutal);  
 ctx.fillStyle = '#ffd166';  
 ctx.strokeStyle = '#c99b42';  
 ctx.lineWidth = 1;  
 ctx.beginPath();  
 ctx.arc(pt.x, pt.y, 3.8, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.stroke();  
 }  
 } else if (aura === 'garland_lights') {  
 ctx.strokeStyle = 'rgba(84, 118, 96, 0.65)';  
 ctx.lineWidth = 1.6;  
 strokeCreatureContour(r + 4, isBrutal);  
 const bulbColors = ['#ff6b8b', '#ffd966', '#6be09c', '#7ac7f0'];  
 for (let b = 0; b < 10; b++) {  
 const ang = (b * Math.PI * 2) / 10;  
 const pt = getContourPoint(ang, r + 4.5, isBrutal);  
 const blink = 0.55 + 0.45 * Math.sin(c.phase * 5 + b * 1.7);  
 ctx.fillStyle = bulbColors[b % bulbColors.length];  
 ctx.globalAlpha = blink;  
 ctx.beginPath();  
 ctx.arc(pt.x, pt.y, 3.3, 0, Math.PI * 2);  
 ctx.fill();  
 }  
 ctx.globalAlpha = 1;  
 } else if (aura === 'wax_seal_aura') {  
 ctx.strokeStyle = 'rgba(217, 78, 100, 0.78)';  
 ctx.lineWidth = 2.6;  
 strokeCreatureContour(r + 3.5, isBrutal);  
 const pt = getContourPoint(-Math.PI * 0.25, r + 4, isBrutal);  
 ctx.fillStyle = '#d94e64';  
 ctx.beginPath();  
 ctx.arc(pt.x, pt.y, 7.5, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.strokeStyle = '#ffd97d';  
 ctx.lineWidth = 1.2;  
 ctx.beginPath();  
 ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);  
 ctx.stroke();  
 } else if (aura === 'airmail_wings') {  
 ctx.save();  
 ctx.setLineDash([6, 5]);  
 ctx.strokeStyle = '#3f6699';  
 ctx.lineWidth = 3;  
 strokeCreatureContour(r + 4, isBrutal);  
 ctx.lineDashOffset = 5.5;  
 ctx.strokeStyle = '#e05666';  
 strokeCreatureContour(r + 4, isBrutal);  
 ctx.restore();  
 } else if (aura === 'toxic_spores') {  
 const g = ctx.createRadialGradient(0, 0, r * 0.6, 0, 0, r + 24);  
 g.addColorStop(0, 'rgba(132, 204, 22, 0.58)');  
 g.addColorStop(0.6, 'rgba(163, 230, 53, 0.26)');  
 g.addColorStop(1, 'rgba(132, 204, 22, 0)');  
 ctx.fillStyle = g;  
 ctx.beginPath();  
 ctx.arc(0, 0, r + 24, 0, Math.PI * 2);  
 ctx.fill();  
 for (let f = 0; f < 6; f++) {  
 const ang = c.phase * 1.1 + (f * Math.PI * 2) / 6;  
 const pt = getContourPoint(ang, r + 9 + Math.sin(c.phase * 2.5 + f) * 3, isBrutal);  
 ctx.fillStyle = '#bef264';  
 ctx.beginPath();  
 ctx.arc(pt.x, pt.y, 2.7, 0, Math.PI * 2);  
 ctx.fill();  
 }  
 } else if (aura === 'hazard_frame') {  
 ctx.save();  
 ctx.setLineDash([7, 5]);  
 ctx.strokeStyle = '#eab308';  
 ctx.lineWidth = 3.5;  
 strokeCreatureContour(r + 4, isBrutal);  
 ctx.lineDashOffset = 6;  
 ctx.strokeStyle = '#181c20';  
 strokeCreatureContour(r + 4, isBrutal);  
 ctx.restore();  
 } else if (aura === 'aurora_sparkle') {  
 const g = ctx.createRadialGradient(0, 0, r * 0.6, 0, 0, r + 24);  
 g.addColorStop(0, 'rgba(126, 224, 168, 0.55)');  
 g.addColorStop(0.5, 'rgba(130, 195, 255, 0.38)');  
 g.addColorStop(1, 'rgba(184, 146, 255, 0)');  
 ctx.fillStyle = g;  
 ctx.beginPath();  
 ctx.arc(0, 0, r + 24, 0, Math.PI * 2);  
 ctx.fill();  
 }  
 ctx.restore();  
 }  
  
 // Симуляция холста, живого газона и существ  
 let creatures = [];  
 let particles = [];  
 let ripples = [];  
 let dustMotes = [];  
 let mistBlobs = [];  
 let dropTargetId = null;  
  
 let lawnFlora = [];  
 let lawnCritters = [];  
 let lawnSpawnTimer = 2.0;  
  
 function initAtmosphere() {  
 dustMotes = Array.from({ length: 42 }, () => ({  
 x: Math.random() * width,  
 y: Math.random() * height,  
 r: 1.1 + Math.random() * 2.1,  
 speed: 0.14 + Math.random() * 0.25,  
 drift: (Math.random() - 0.5) * 0.25,  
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
  
 function resetLawnEcosystem() {  
 lawnFlora = [];  
 lawnCritters = [];  
 lawnSpawnTimer = 1.6;  
 if (isLawnActive()) {  
 for (let i = 0; i < 4; i++) spawnLawnFlora(true);  
 if (state.mode === 'night') {  
 spawnLawnCritter('owl');  
 spawnLawnCritter('firefly_critter');  
 } else {  
 spawnLawnCritter('bird');  
 spawnLawnCritter('bunny');  
 }  
 }  
 }  
  
 function spawnLawnFlora(instant = false) {  
 if (lawnFlora.length >= 16) lawnFlora.shift();  
 const isNight = state.mode === 'night';  
 const kinds = isNight  
 ? ['glow_shroom', 'moon_fern', 'night_violet', 'blue_crystal_moss']  
 : ['daisy', 'tulip', 'chanterelle', 'clover'];  
 const kind = kinds[Math.floor(Math.random() * kinds.length)];  
 const petalColors = isNight  
 ? ['#b99ae6', '#7ee0a8', '#8fd3f5', '#f2b8d8']  
 : ['#ff9ec9', '#ffd966', '#9cd3f5', '#ffffff'];  
 lawnFlora.push({  
 x: 42 + Math.random() * Math.max(120, width - 84),  
 y: 130 + Math.random() * Math.max(160, height - 250),  
 kind,  
 isNightFlora: isNight,  
 color: petalColors[Math.floor(Math.random() * petalColors.length)],  
 growth: instant ? 1 : 0.05,  
 swayPhase: Math.random() * Math.PI * 2  
 });  
 }  
  
 function spawnLawnCritter(forcedType) {  
 if (lawnCritters.length >= 5) return;  
 const isNight = state.mode === 'night';  
 const types = isNight  
 ? ['owl', 'bat_critter', 'firefly_critter', 'moth_critter']  
 : ['bird', 'bunny', 'hedgehog', 'ladybug'];  
 const type = forcedType || types[Math.floor(Math.random() * types.length)];  
 const fromLeft = Math.random() < 0.5;  
 const isFlying = ['bird', 'owl', 'bat_critter', 'firefly_critter', 'moth_critter'].includes(type);  
 lawnCritters.push({  
 type,  
 isNightCritter: isNight,  
 x: fromLeft ? -24 : width + 24,  
 y: isFlying ? (135 + Math.random() * (height * 0.42)) : (height * 0.48 + Math.random() * (height * 0.32)),  
 vx: (fromLeft ? 1 : -1) * (isFlying ? 1.45 : 0.9),  
 vy: 0,  
 facing: fromLeft ? 1 : -1,  
 phase: Math.random() * Math.PI * 2,  
 hopOffset: 0,  
 life: 16 + Math.random() * 8  
 });  
 }  
  
 function createCreature(data, spawnAtCenter) {  
 const cx = spawnAtCenter  
 ? width * 0.5 + (Math.random() - 0.5) * 32  
 : width * 0.5 + (Math.random() - 0.5) * (width * 0.46);  
 const cy = spawnAtCenter  
 ? height * 0.5 + (Math.random() - 0.5) * 32  
 : height * 0.5 + (Math.random() - 0.5) * (height * 0.34);  
  
 const domEl = document.createElement('div');  
 domEl.className = 'creature-icon-wrap';  
 renderAnyIconToElement(domEl, data);  
 stickerOverlay.appendChild(domEl);  
  
 const c = {  
 id: data.id,  
 stickerId: data.stickerId,  
 title: data.title || '',  
 emoji: data.emoji || '',  
 hornStyle: data.hornStyle || 'curved',  
 tint: data.tint || '#e3a1cc',  
 aura: data.aura || 'none',  
 packVariant: data.packVariant || data.nyVariant || null,  
 packLabel: data.packLabel || data.nyLabel || null,  
 sourcePack: data.sourcePack || null,  
 title: (state.mode === 'night' && !data.title)  
 ? (() => {  
 const wObj = getActiveNightWorld();  
 const bTime = data.createdAt ? new Date(data.createdAt) : new Date();  
 const hhmm = `${String(bTime.getHours()).padStart(2, '0')}:${String(bTime.getMinutes()).padStart(2, '0')}`;  
 return `«${wObj.habit}» • ${hhmm}`;  
 })()  
 : (data.title || ''),  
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
 legPhase: Math.random() * Math.PI * 2,  
 tailPhase: Math.random() * Math.PI * 2,  
 blinkTimer: 2.2 + Math.random() * 3.5,  
 isBlinking: false,  
 facing: Math.random() < 0.5 ? 1 : -1,  
 behavior: 'float',  
 behaviorTimer: 2 + Math.random() * 4,  
 actionElapsed: 0,  
 auxTimer: 0,  
 hopOffset: 0,  
 hopVelocity: 0,  
 spinAngle: 0,  
 squashX: spawnAtCenter ? 0.45 : 1,  
 squashY: spawnAtCenter ? 0.45 : 1,  
 purrTimer: 0,  
 partnerId: null,  
 isDragging: false  
 };  
  
 if (spawnAtCenter) spawnSmokePuff(c.x, c.y, 6);  
 return c;  
 }  
  
 function syncCreaturesWithState(newestId) {  
 const list = state.mode === 'day' ? getCurrentDayThoughtList() : getActiveNightWorld().imps;  
 const activeIds = new Set(list.map((item) => item.id));  
  
 for (let i = creatures.length - 1; i >= 0; i--) {  
 if (!activeIds.has(creatures[i].id)) {  
 if (creatures[i].domEl) creatures[i].domEl.remove();  
 creatures.splice(i, 1);  
 }  
 }  
  
 const existingMap = new Map(creatures.map((c) => [c.id, c]));  
 creatures = list.map((item) => {  
 const prev = existingMap.get(item.id);  
 if (prev) {  
 prev.stickerId = item.stickerId;  
 prev.title = item.title || '';  
 const validAuras = new Set(GIFT_ITEMS.map((g) => g.id));  
 prev.aura = validAuras.has(item.aura) ? item.aura : 'none';  
 prev.emoji = item.emoji || '';  
 prev.packVariant = item.packVariant || item.nyVariant || null;  
 prev.packLabel = item.packLabel || item.nyLabel || null;  
 prev.sourcePack = item.sourcePack || null;  
 if (state.mode === 'night') {  
 const wObj = getActiveNightWorld();  
 const bTime = item.createdAt ? new Date(item.createdAt) : new Date();  
 const hhmm = `${String(bTime.getHours()).padStart(2, '0')}:${String(bTime.getMinutes()).padStart(2, '0')}`;  
 prev.title = `«${wObj.habit}» • ${hhmm}`;  
 }  
 prev.isIncomingParcel = !!item.isIncomingParcel;  
 prev.parcelFromName = item.parcelFromName || '';  
 prev.hasChildren = Array.isArray(item.children) && item.children.length > 0;  
 prev.ageStage = state.mode === 'day' ? getThoughtAgeStage(item) : 0;  
 renderAnyIconToElement(prev.domEl, item);  
 return prev;  
 }  
 return createCreature(item, item.id === newestId);  
 });  
 }  
  
 const DAY_BEHAVIORS = [  
 'walk', 'flutter', 'hop', 'sit', 'nap_side', 'sleep_zzz',  
 'spin', 'wave', 'peek_boo', 'stretch', 'dance', 'bubbles',  
 'sneeze', 'look_around', 'jelly', 'umbrella',  
 'read_book', 'tea_sip', 'catch_star', 'yawn',  
 'somersault', 'self_hug', 'whistle', 'roll', 'ponder', 'ponder'  
 ];  
  
 const NIGHT_BEHAVIORS = [  
 'walk', 'tail_wag', 'wink_grin', 'flutter',  
 'hop', 'smoke_ring', 'spin', 'peek_boo',  
 'stretch', 'sleep_zzz', 'tongue_tease', 'juggle_sparks',  
 'dance', 'look_around', 'purr_blush', 'roll', 'ponder'  
 ];  
  
 const NEW_YEAR_BEHAVIORS = [  
 'ny_candycane', 'ny_sparkler', 'ny_sledding', 'ny_snowball',  
 'ny_fireworks', 'ny_jingle', 'ny_mandarin', 'ny_snowflake_waltz',  
 'ny_cocoa', 'ny_garland'  
 ];  
  
 const BRUTAL_BEHAVIORS = [  
 'br_shades', 'br_rockon', 'br_headbang', 'br_driving',  
 'br_reports', 'br_tie_adjust', 'br_espresso', 'br_stonks',  
 'br_boss_nod', 'br_turbo'  
 ];  
  
 const GIRLS_BEHAVIORS = [  
 'hearts_shower', 'flirt_wink', 'sakura_vortex', 'group_hug',  
 'crown', 'meditate', 'gr_kiss_blow', 'gr_twirl_ribbon'  
 ];  
  
 const POSTAL_BEHAVIORS = [  
 'ps_deliver', 'ps_stamp_press', 'ps_pigeon_post', 'ps_airmail_soar'  
 ];  
  
 const BIOHAZARD_BEHAVIORS = [  
 'bh_pulse', 'bh_radar_scan', 'bh_vent_gas', 'bh_lockdown_shake'  
 ];  
  
 function startGroupHug(a, b) {  
 a.behavior = 'group_hug';  
 b.behavior = 'group_hug';  
 a.partnerId = b.id;  
 b.partnerId = a.id;  
 a.actionElapsed = 0;  
 b.actionElapsed = 0;  
 a.behaviorTimer = 4.6;  
 b.behaviorTimer = 4.6;  
 a.facing = b.x >= a.x ? 1 : -1;  
 b.facing = a.x >= b.x ? 1 : -1;  
 spawnHeartParticle((a.x + b.x) * 0.5, Math.min(a.y, b.y) - 24, 15);  
 }  
  
 function startFlirtPair(a, b) {  
 a.behavior = 'flirt_wink';  
 b.behavior = 'flirt_wink';  
 a.partnerId = b.id;  
 b.partnerId = a.id;  
 a.actionElapsed = 0;  
 b.actionElapsed = 0;  
 a.behaviorTimer = 4.0;  
 b.behaviorTimer = 4.0;  
 a.facing = b.x >= a.x ? 1 : -1;  
 b.facing = a.x >= b.x ? 1 : -1;  
 spawnHeartParticle(a.x, a.y - 26, 9);  
 }  
  
 function setBehavior(c, type, customDuration) {  
 if (type === 'group_hug') {  
 const neighbor = creatures.find((o) => o.id !== c.id && !o.isDragging && Math.hypot(o.x - c.x, o.y - c.y) < 260);  
 if (neighbor) {  
 startGroupHug(c, neighbor);  
 return;  
 }  
 type = 'self_hug';  
 }  
 if (type === 'flirt_wink') {  
 const neighbor = creatures.find((o) => o.id !== c.id && !o.isDragging && Math.hypot(o.x - c.x, o.y - c.y) < 260);  
 if (neighbor) {  
 startFlirtPair(c, neighbor);  
 return;  
 }  
 }  
  
 c.behavior = type;  
 c.partnerId = null;  
 c.actionElapsed = 0;  
 c.spinAngle = 0;  
  
 if (type === 'float') {  
 c.behaviorTimer = customDuration || (4.0 + Math.random() * 4.0);  
 c.hopOffset = 0;  
 } else if (type === 'walk' || type === 'ny_sledding' || type === 'br_driving' || type === 'br_turbo') {  
 c.behaviorTimer = customDuration || 4.8;  
 c.facing = c.x < width * 0.5 ? 1 : -1;  
 c.auxTimer = 0.2;  
 } else if (type === 'flutter') {  
 c.behaviorTimer = customDuration || 4.4;  
 c.vy = -0.55;  
 } else if (type === 'hop') {  
 c.behaviorTimer = customDuration || 2.8;  
 c.hopVelocity = -4.0;  
 c.squashX = 1.18;  
 c.squashY = 0.82;  
 } else if (type === 'sleep_zzz') {  
 c.behaviorTimer = customDuration || 5.6;  
 c.auxTimer = 0.35;  
 } else if (type === 'spin' || type === 'somersault' || type === 'ny_snowflake_waltz' || type === 'gr_twirl_ribbon') {  
 c.behaviorTimer = customDuration || 3.6;  
 c.auxTimer = 0.16;  
 } else if (type === 'bubbles' || type === 'smoke_ring') {  
 c.behaviorTimer = customDuration || 4.5;  
 c.auxTimer = 0.25;  
 } else if (type === 'hearts_shower') {  
 c.behaviorTimer = customDuration || 3.8;  
 c.auxTimer = 0.12;  
 c.bigHeartSpawned = false;  
 } else if (type === 'sakura_vortex') {  
 c.behaviorTimer = customDuration || 4.4;  
 c.auxTimer = 0.08;  
 } else if (type === 'ny_sparkler' || type === 'ny_fireworks' || type === 'br_headbang' || type === 'br_reports' || type === 'br_stonks') {  
 c.behaviorTimer = customDuration || 4.4;  
 c.auxTimer = 0.15;  
 } else if (type === 'ny_snowball') {  
 c.behaviorTimer = customDuration || 4.0;  
 c.auxTimer = 0.3;  
 } else if (type === 'dance' || type === 'whistle' || type === 'ny_jingle' || type === 'ny_candycane' || type === 'br_rockon') {  
 c.behaviorTimer = customDuration || 4.4;  
 c.auxTimer = 0.32;  
 } else if (type === 'roll') {  
 c.behaviorTimer = customDuration || 3.8;  
 c.facing = c.x < width * 0.5 ? 1 : -1;  
 } else if (type === 'ponder') {  
 c.behaviorTimer = customDuration || 5.4;  
 c.ponderMood = 'neutral';  
 c.ponderTargetTitle = '';  
 if (state.mode === 'day') {  
 const thObj = findThoughtById(getActiveDaySpace().thoughts, c.id);  
 const relIds = (thObj && Array.isArray(thObj.relatedIds)) ? thObj.relatedIds : [];  
 const oppIds = (thObj && Array.isArray(thObj.oppositeIds)) ? thObj.oppositeIds : [];  
 if (relIds.length && (Math.random() < 0.65 || !oppIds.length)) {  
 const targetTh = findThoughtById(getActiveDaySpace().thoughts, relIds[Math.floor(Math.random() * relIds.length)]);  
 if (targetTh) {  
 c.ponderMood = 'love';  
 c.ponderTargetTitle = `♥ ${targetTh.title || 'Связь'}`;  
 }  
 } else if (oppIds.length) {  
 const targetTh = findThoughtById(getActiveDaySpace().thoughts, oppIds[Math.floor(Math.random() * oppIds.length)]);  
 if (targetTh) {  
 c.ponderMood = 'angry';  
 c.ponderTargetTitle = `⚡ ${targetTh.title || 'Антипод'}`;  
 }  
 }  
 }  
 } else if (type === 'greeting_joy') {  
 c.behaviorTimer = customDuration || 2.4;  
 c.hopVelocity = -3.4;  
 c.auxTimer = 0.25;  
 } else if (type === 'clash_brawl') {  
 c.behaviorTimer = customDuration || 2.6;  
 c.auxTimer = 0.14;  
 } else {  
 c.behaviorTimer = customDuration || 4.2;  
 }  
 }  
  
 function pickNextBehavior(c) {  
 if (c.behavior !== 'float') {  
 if (c.behavior === 'hearts_shower' && !c.bigHeartSpawned) {  
 c.bigHeartSpawned = true;  
 spawnHeartParticle(c.x, c.y - 26, 22);  
 }  
 setBehavior(c, 'float', 4.0 + Math.random() * 4.0);  
 return;  
 }  
 const extraPool = [];  
 if (isNewYearActive()) extraPool.push(...NEW_YEAR_BEHAVIORS);  
 if (isBrutalActive()) extraPool.push(...BRUTAL_BEHAVIORS);  
 if (isGirlsActive()) extraPool.push(...GIRLS_BEHAVIORS);  
 if (isPostalActive()) extraPool.push(...POSTAL_BEHAVIORS);  
 if (isBiohazardActive()) extraPool.push(...BIOHAZARD_BEHAVIORS);  
  
 if (extraPool.length > 0 && Math.random() < 0.52) {  
 setBehavior(c, extraPool[Math.floor(Math.random() * extraPool.length)]);  
 return;  
 }  
 const pool = state.mode === 'day' ? DAY_BEHAVIORS : NIGHT_BEHAVIORS;  
 setBehavior(c, pool[Math.floor(Math.random() * pool.length)]);  
 }  
  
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
 x: x + (Math.random() - 0.5) * 26,  
 y,  
 vx: (Math.random() - 0.5) * 0.85,  
 vy: -0.95 - Math.random() * 0.65,  
 r: size,  
 alpha: 0.98,  
 phase: Math.random() * Math.PI * 2,  
 type: 'heart'  
 });  
 }  
  
 function spawnSakuraPetal(cx, cy) {  
 const ang = Math.random() * Math.PI * 2;  
 const rad = 18 + Math.random() * 28;  
 particles.push({  
 cx, cy,  
 angle: ang,  
 orbitR: rad,  
 x: cx + Math.cos(ang) * rad,  
 y: cy + Math.sin(ang) * rad,  
 vy: -0.45 - Math.random() * 0.35,  
 rot: Math.random() * Math.PI * 2,  
 r: 4.5 + Math.random() * 2.5,  
 alpha: 0.92,  
 type: 'sakura'  
 });  
 }  
  
 function spawnBubble(x, y, isRing) {  
 particles.push({  
 x, y,  
 vx: (Math.random() - 0.5) * 0.55,  
 vy: -0.7 - Math.random() * 0.45,  
 r: isRing ? 5 : 4 + Math.random() * 4,  
 alpha: 0.85,  
 phase: Math.random() * Math.PI * 2,  
 type: isRing ? 'ring' : 'bubble'  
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
  
 function spawnZzz(x, y) {  
 particles.push({  
 x, y,  
 vx: 0.28,  
 vy: -0.55,  
 symbol: 'z',  
 alpha: 0.85,  
 phase: Math.random() * Math.PI * 2,  
 type: 'note'  
 });  
 }  
  
 function spawnReportSheet(x, y) {  
 particles.push({  
 x: x + (Math.random() - 0.5) * 24,  
 y: y - 24,  
 vx: (Math.random() - 0.5) * 1.4,  
 vy: -1.6 - Math.random() * 0.7,  
 gravity: 0.06,  
 rot: (Math.random() - 0.5) * 0.6,  
 vrot: (Math.random() - 0.5) * 0.08,  
 alpha: 0.95,  
 type: 'sheet'  
 });  
 }  
  
 function spawnSnowball(x, y, facing) {  
 particles.push({  
 x: x + facing * 18,  
 y: y - 4,  
 vx: facing * 3.1,  
 vy: -2.6,  
 gravity: 0.14,  
 r: 4.5,  
 alpha: 0.95,  
 type: 'snowball'  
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
 if (d.y < -10) {  
 d.y = height + 10;  
 d.x = Math.random() * width;  
 }  
 }  
  
 if (isLawnActive()) {  
 lawnSpawnTimer -= dt;  
 if (lawnSpawnTimer <= 0) {  
 if (Math.random() < 0.65) spawnLawnFlora(false);  
 else spawnLawnCritter();  
 lawnSpawnTimer = 4.2 + Math.random() * 3.5;  
 }  
 for (const fl of lawnFlora) {  
 fl.swayPhase += dt * 1.8;  
 if (fl.growth < 1) fl.growth = Math.min(1, fl.growth + dt * 0.35);  
 }  
 for (let i = lawnCritters.length - 1; i >= 0; i--) {  
 const cr = lawnCritters[i];  
 cr.phase += dt * 8;  
 cr.life -= dt;  
 cr.x += cr.vx;  
 if (['bird', 'owl', 'bat_critter', 'moth_critter'].includes(cr.type)) {  
 cr.y += Math.sin(cr.phase * 0.6) * 0.68;  
 } else if (cr.type === 'firefly_critter') {  
 cr.y += Math.sin(cr.phase * 0.9) * 0.95;  
 } else if (cr.type === 'bunny') {  
 cr.hopOffset = -Math.abs(Math.sin(cr.phase * 0.8)) * 8;  
 }  
 if (cr.life <= 0 || cr.x < -60 || cr.x > width + 60) {  
 lawnCritters.splice(i, 1);  
 }  
 }  
 }  
  
 for (let i = ripples.length - 1; i >= 0; i--) {  
 const rp = ripples[i];  
 rp.r += dt * 95;  
 rp.alpha -= dt * 0.72;  
 if (rp.alpha <= 0) ripples.splice(i, 1);  
 }  
  
 for (let i = particles.length - 1; i >= 0; i--) {  
 const p = particles[i];  
 if (p.phase !== undefined) p.phase += dt * 3;  
 if (p.type === 'sakura') {  
 p.angle += dt * 3.4;  
 p.orbitR += dt * 5.5;  
 p.cy += p.vy;  
 p.rot += dt * 3;  
 p.x = p.cx + Math.cos(p.angle) * p.orbitR;  
 p.y = p.cy + Math.sin(p.angle) * (p.orbitR * 0.55);  
 p.alpha -= dt * 0.34;  
 } else {  
 if (p.gravity) p.vy += p.gravity;  
 if (p.vrot) p.rot += p.vrot;  
 p.x += (p.vx || 0) + ((p.type === 'note' || p.type === 'heart') ? Math.sin(p.phase || 0) * 0.32 : 0);  
 p.y += (p.vy || 0);  
 p.alpha -= dt * (p.type === 'ring' ? 0.34 : p.type === 'heart' ? 0.38 : 0.48);  
 if (p.type === 'smoke') p.r += dt * 7;  
 if (p.type === 'ring') p.r += dt * 8.5;  
 }  
 if (p.alpha <= 0) particles.splice(i, 1);  
 }  
  
 const topSafe = 118;  
 const bottomSafe = height - 118;  
  
 for (const c of creatures) {  
 c.phase += dt * 2.1;  
 c.tailPhase += dt * (c.behavior === 'tail_wag' ? 13 : 4.2);  
 c.squashX += (1 - c.squashX) * Math.min(1, dt * 10);  
 c.squashY += (1 - c.squashY) * Math.min(1, dt * 10);  
  
 c.blinkTimer -= dt;  
 if (c.blinkTimer <= 0) {  
 if (!c.isBlinking) {  
 c.isBlinking = true;  
 c.blinkTimer = 0.14;  
 } else {  
 c.isBlinking = false;  
 c.blinkTimer = 2.6 + Math.random() * 3.8;  
 }  
 }  
  
 if (c.purrTimer > 0) {  
 c.purrTimer -= dt;  
 if (Math.random() < dt * 3.5) {  
 spawnHeartParticle(c.x, c.y - 26, 8);  
 }  
 }  
  
 if (c.isDragging) continue;  
  
 c.behaviorTimer -= dt;  
 c.actionElapsed += dt;  
 if (c.behaviorTimer <= 0) pickNextBehavior(c);  
  
 if (c.behavior === 'float') {  
 c.vx += Math.cos(c.phase * 0.7) * 0.008;  
 c.vy += Math.sin(c.phase * 0.5) * 0.008;  
 c.vx *= 0.985;  
 c.vy *= 0.985;  
 c.x += c.vx;  
 c.y += c.vy;  
 c.spinAngle *= 0.9;  
 } else if (c.behavior === 'walk') {  
 c.legPhase += dt * 11;  
 c.x += c.facing * 0.7;  
 c.y += Math.sin(c.legPhase) * 0.34;  
 if (c.x > width - 68) c.facing = -1;  
 if (c.x < 68) c.facing = 1;  
 } else if (c.behavior === 'group_hug') {  
 const partner = creatures.find((o) => o.id === c.partnerId);  
 if (!partner) {  
 setBehavior(c, 'float');  
 } else {  
 const tx = partner.x - c.facing * 54;  
 const ty = partner.y;  
 c.x += (tx - c.x) * 0.06;  
 c.y += (ty - c.y) * 0.06;  
 c.facing = partner.x >= c.x ? 1 : -1;  
 c.spinAngle = c.facing * 0.14;  
 if (Math.random() < dt * 1.4 && c.id < partner.id) {  
 spawnHeartParticle((c.x + partner.x) * 0.5, Math.min(c.y, partner.y) - 24, 11);  
 }  
 }  
 } else if (c.behavior === 'flirt_wink') {  
 const partner = creatures.find((o) => o.id === c.partnerId);  
 if (partner) c.facing = partner.x >= c.x ? 1 : -1;  
 c.spinAngle = Math.sin(c.actionElapsed * 5) * 0.14;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnHeartParticle(c.x + c.facing * 14, c.y - 22, 8);  
 c.auxTimer = 0.85;  
 }  
 } else if (c.behavior === 'hearts_shower') {  
 c.hopOffset = -Math.abs(Math.sin(c.actionElapsed * 5)) * 4;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnHeartParticle(c.x, c.y - 24, 8 + Math.random() * 4);  
 c.auxTimer = 0.22;  
 }  
 if (c.behaviorTimer < 0.45 && !c.bigHeartSpawned) {  
 c.bigHeartSpawned = true;  
 spawnHeartParticle(c.x, c.y - 28, 22);  
 }  
 } else if (c.behavior === 'sakura_vortex') {  
 c.spinAngle = Math.sin(c.actionElapsed * 3.5) * 0.18;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnSakuraPetal(c.x, c.y);  
 c.auxTimer = 0.12;  
 }  
 } else if (c.behavior === 'br_driving' || c.behavior === 'br_turbo') {  
 const spd = c.behavior === 'br_turbo' ? 1.85 : 1.25;  
 c.x += c.facing * spd;  
 c.y += Math.sin(c.actionElapsed * 14) * 0.4;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnSmokePuff(c.x - c.facing * 24, c.y + c.radius - 2, 1);  
 c.auxTimer = 0.18;  
 }  
 if (c.x > width - 68) c.facing = -1;  
 if (c.x < 68) c.facing = 1;  
 } else if (c.behavior === 'br_headbang' || c.behavior === 'br_rockon') {  
 c.spinAngle = Math.sin(c.actionElapsed * 13) * 0.26;  
 c.hopOffset = -Math.abs(Math.sin(c.actionElapsed * 13)) * 5;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnNote(c.x + (Math.random() - 0.5) * 26, c.y - 26, Math.random() < 0.5 ? '🤘' : '⚡', '#e06d53');  
 c.auxTimer = 0.65;  
 }  
 } else if (c.behavior === 'br_reports') {  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnReportSheet(c.x, c.y);  
 c.auxTimer = 0.65;  
 }  
 } else if (c.behavior === 'br_stonks') {  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnNote(c.x + (Math.random() - 0.5) * 26, c.y - 24, '↗', '#2f9e66');  
 c.auxTimer = 0.45;  
 }  
 } else if (c.behavior === 'ny_sledding') {  
 c.x += c.facing * 1.65;  
 c.y += Math.sin(c.actionElapsed * 3.2) * 0.85;  
 c.spinAngle = Math.sin(c.actionElapsed * 3.2) * 0.14 * c.facing;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnSmokePuff(c.x - c.facing * 18, c.y + c.radius + 4, 2, 'rgba(235, 245, 255, 0.85)');  
 c.auxTimer = 0.22;  
 }  
 if (c.x > width - 68) c.facing = -1;  
 if (c.x < 68) c.facing = 1;  
 } else if (c.behavior === 'ny_sparkler') {  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnSparkle(c.x + c.facing * 26, c.y - 16 + Math.sin(c.actionElapsed * 8) * 5, 2, Math.random() < 0.5 ? '#ffe07d' : '#ff9eb5');  
 c.auxTimer = 0.14;  
 }  
 } else if (c.behavior === 'ny_fireworks') {  
 c.hopOffset = Math.sin(c.actionElapsed * 4) * -4;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnFireworkBurst(c.x + (Math.random() - 0.5) * 44, c.y - 44 - Math.random() * 24);  
 c.auxTimer = 1.25;  
 }  
 } else if (c.behavior === 'ny_snowball') {  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnSnowball(c.x, c.y, c.facing);  
 c.squashX = 1.14;  
 c.squashY = 0.88;  
 c.auxTimer = 1.15;  
 }  
 } else if (c.behavior === 'ny_candycane' || c.behavior === 'ny_jingle') {  
 c.spinAngle = Math.sin(c.actionElapsed * 6) * 0.18;  
 c.hopOffset = -Math.abs(Math.sin(c.actionElapsed * 6)) * 5;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnNote(c.x + (Math.random() - 0.5) * 24, c.y - 24, c.behavior === 'ny_jingle' ? '🔔' : '❄');  
 c.auxTimer = 1.1;  
 }  
 } else if (c.behavior === 'ny_snowflake_waltz' || c.behavior === 'gr_twirl_ribbon') {  
 c.spinAngle += dt * 4.2;  
 c.x += Math.cos(c.actionElapsed * 2.2) * 0.7;  
 c.y += Math.sin(c.actionElapsed * 2.2) * 0.55;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnSparkle(c.x, c.y, 1, c.behavior === 'gr_twirl_ribbon' ? '#ff8ec4' : '#bfe3ff');  
 c.auxTimer = 0.25;  
 }  
 } else if (c.behavior === 'ps_deliver') {  
 c.x += c.facing * 1.45;  
 c.y += Math.sin(c.actionElapsed * 9) * 0.45;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnNote(c.x - c.facing * 16, c.y - 18, '✉️', '#3f6699');  
 c.auxTimer = 0.75;  
 }  
 if (c.x > width - 68) c.facing = -1;  
 if (c.x < 68) c.facing = 1;  
 } else if (c.behavior === 'ps_stamp_press' || c.behavior === 'ps_pigeon_post' || c.behavior === 'ps_airmail_soar') {  
 c.hopOffset = -Math.abs(Math.sin(c.actionElapsed * 6)) * 5;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnNote(c.x + (Math.random() - 0.5) * 24, c.y - 24, c.behavior === 'ps_pigeon_post' ? '🕊️' : '📮', '#d94e64');  
 c.auxTimer = 0.85;  
 }  
 } else if (c.behavior === 'bh_pulse' || c.behavior === 'bh_radar_scan') {  
 c.spinAngle = Math.sin(c.actionElapsed * 3) * 0.12;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnSparkle(c.x + (Math.random() - 0.5) * 34, c.y + (Math.random() - 0.5) * 34, 2, '#a3e635');  
 c.auxTimer = 0.45;  
 }  
 } else if (c.behavior === 'bh_vent_gas') {  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnSmokePuff(c.x, c.y + 10, 2, 'rgba(132, 204, 22, 0.48)');  
 c.auxTimer = 0.35;  
 }  
 } else if (c.behavior === 'bh_lockdown_shake') {  
 c.x += Math.sin(c.actionElapsed * 28) * 0.9;  
 } else if (c.behavior === 'flutter') {  
 c.y += Math.sin(c.actionElapsed * 7) * 0.85 - 0.12;  
 c.x += Math.cos(c.actionElapsed * 3) * 0.45;  
 } else if (c.behavior === 'hop') {  
 c.hopVelocity += 0.24;  
 c.hopOffset += c.hopVelocity;  
 if (c.hopOffset >= 0) {  
 c.hopOffset = 0;  
 c.hopVelocity = -3.8;  
 c.squashX = 1.18;  
 c.squashY = 0.84;  
 }  
 } else if (c.behavior === 'sleep_zzz') {  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnZzz(c.x + 14, c.y - 24);  
 c.auxTimer = 1.15;  
 }  
 } else if (c.behavior === 'spin' || c.behavior === 'somersault') {  
 c.spinAngle += dt * 5.2;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnSparkle(c.x, c.y, 1, c.tint);  
 c.auxTimer = 0.35;  
 }  
 } else if (c.behavior === 'roll') {  
 c.spinAngle += dt * 4.4 * c.facing;  
 c.x += c.facing * 1.15;  
 if (c.x > width - 68) c.facing = -1;  
 if (c.x < 68) c.facing = 1;  
 } else if (c.behavior === 'bubbles' || c.behavior === 'smoke_ring') {  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnBubble(c.x + c.facing * 20, c.y - 4, c.behavior === 'smoke_ring');  
 c.auxTimer = 0.9;  
 }  
 } else if (c.behavior === 'dance' || c.behavior === 'whistle' || c.behavior === 'gr_kiss_blow') {  
 c.hopOffset = -Math.abs(Math.sin(c.actionElapsed * 7)) * 5;  
 c.spinAngle = Math.sin(c.actionElapsed * 7) * 0.14;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 if (c.behavior === 'gr_kiss_blow') spawnHeartParticle(c.x + c.facing * 16, c.y - 18, 11);  
 else spawnNote(c.x + (Math.random() - 0.5) * 20, c.y - 24, Math.random() < 0.5 ? '♪' : '♫');  
 c.auxTimer = 0.95;  
 }  
 } else if (c.behavior === 'stretch') {  
 const st = Math.sin(c.actionElapsed * 2.5);  
 c.squashX = 1 - st * 0.12;  
 c.squashY = 1 + st * 0.16;  
 } else if (c.behavior === 'jelly') {  
 const jw = Math.sin(c.actionElapsed * 9) * Math.exp(-c.actionElapsed * 0.4);  
 c.squashX = 1 + jw * 0.18;  
 c.squashY = 1 - jw * 0.18;  
 } else {  
 c.x += Math.cos(c.phase) * 0.15;  
 c.y += Math.sin(c.phase * 0.8) * 0.15;  
 }  
  
 if (c.behavior === 'greeting_joy') {  
 c.hopOffset = -Math.abs(Math.sin(c.actionElapsed * 9)) * 7;  
 c.spinAngle = Math.sin(c.actionElapsed * 9) * 0.15;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnHeartParticle(c.x, c.y - 24, 9);  
 c.auxTimer = 0.45;  
 }  
 } else if (c.behavior === 'clash_brawl') {  
 c.x += Math.sin(c.actionElapsed * 32) * 1.4;  
 c.y += Math.cos(c.actionElapsed * 27) * 1.1;  
 c.spinAngle = Math.sin(c.actionElapsed * 25) * 0.25;  
 c.auxTimer -= dt;  
 if (c.auxTimer <= 0) {  
 spawnSmokePuff(c.x, c.y + 4, 2, 'rgba(85, 92, 108, 0.72)');  
 spawnSparkle(c.x + (Math.random() - 0.5) * 26, c.y - 16, 2, '#ff6b6b');  
 c.auxTimer = 0.22;  
 }  
 }  
  
 if (c.x < 62) { c.x = 62; c.vx = Math.abs(c.vx); }  
 if (c.x > width - 62) { c.x = width - 62; c.vx = -Math.abs(c.vx); }  
 if (c.y < topSafe) { c.y = topSafe; c.vy = Math.abs(c.vy); }  
 if (c.y > bottomSafe) { c.y = bottomSafe; c.vy = -Math.abs(c.vy); }  
 if (c.aura === 'dirty_trail' && Math.random() < dt * 13) {  
 spawnSmokePuff(c.x - c.facing * 18, c.y + 8, 2, 'rgba(72, 78, 92, 0.68)');  
 } else if (c.aura === 'golden_idea' && Math.random() < dt * 3.2) {  
 spawnSparkle(c.x + (Math.random() - 0.5) * 42, c.y - 24, 1, '#ffe066');  
 } else if (c.aura === 'fire_frame' && Math.random() < dt * 3.5) {  
 spawnSparkle(c.x + (Math.random() - 0.5) * 46, c.y - 22, 1, '#ff9f43');  
 } else if (c.aura === 'shadow_flame' && Math.random() < dt * 3.5) {  
 spawnSparkle(c.x + (Math.random() - 0.5) * 46, c.y - 22, 1, '#c792ff');  
 } else if (c.aura === 'aurora_sparkle' && Math.random() < dt * 3.2) {  
 spawnSparkle(c.x + (Math.random() - 0.5) * 46, c.y + (Math.random() - 0.5) * 46, 1, '#7ee0a8');  
 } else if (c.aura === 'gold_bullion' && Math.random() < dt * 3.0) {  
 spawnSparkle(c.x + (Math.random() - 0.5) * 44, c.y - 20, 1, '#ffd166');  
 }  
 }  
  
 for (let i = 0; i < creatures.length; i++) {  
 for (let j = i + 1; j < creatures.length; j++) {  
 const a = creatures[i];  
 const b = creatures[j];  
 if (a.behavior === 'group_hug' && a.partnerId === b.id) continue;  
 const dx = b.x - a.x;  
 const dy = b.y - a.y;  
 const dist = Math.hypot(dx, dy);  
 const minDist = 78;  
 if (dist > 0.1 && dist < minDist && state.mode === 'day' && !a.isDragging && !b.isDragging) {  
 const spThoughts = getActiveDaySpace().thoughts;  
 const thA = findThoughtById(spThoughts, a.id);  
 const thB = findThoughtById(spThoughts, b.id);  
 const relAB = getThoughtRelationKind(thA, b.id);  
 if (relAB === 'related' && a.behavior !== 'greeting_joy' && b.behavior !== 'greeting_joy') {  
 setBehavior(a, 'greeting_joy', 2.2);  
 setBehavior(b, 'greeting_joy', 2.2);  
 spawnHeartParticle((a.x + b.x) * 0.5, (a.y + b.y) * 0.5 - 22, 12);  
 } else if (relAB === 'opposite' && a.behavior !== 'clash_brawl' && b.behavior !== 'clash_brawl') {  
 setBehavior(a, 'clash_brawl', 2.4);  
 setBehavior(b, 'clash_brawl', 2.4);  
 spawnSmokePuff((a.x + b.x) * 0.5, (a.y + b.y) * 0.5, 8, 'rgba(90, 96, 112, 0.72)');  
 spawnSparkle((a.x + b.x) * 0.5, (a.y + b.y) * 0.5 - 12, 5, '#ff5252');  
 }  
 }  
 if (dist > 0.1 && dist < minDist) {  
 const push = (minDist - dist) * 0.018;  
 const nx = dx / dist;  
 const ny = dy / dist;  
 if (!a.isDragging) { a.x -= nx * push; a.y -= ny * push; }  
 if (!b.isDragging) { b.x += nx * push; b.y += ny * push; }  
 }  
 }  
 }  
 }  
  
 function renderLawnEcosystem(isNight) {  
 if (!isLawnActive()) return;  
  
 ctx.save();  
 ctx.strokeStyle = isNight ? 'rgba(110, 210, 155, 0.25)' : 'rgba(85, 155, 95, 0.28)';  
 ctx.lineWidth = 2;  
 ctx.lineCap = 'round';  
 for (let g = 0; g < 18; g++) {  
 const gx = (g * 97 + 30) % Math.max(200, width);  
 const gy = 140 + ((g * 131) % Math.max(200, height - 240));  
 ctx.beginPath();  
 ctx.moveTo(gx, gy);  
 ctx.quadraticCurveTo(gx - 4, gy - 9, gx - 7, gy - 14);  
 ctx.moveTo(gx + 3, gy);  
 ctx.quadraticCurveTo(gx + 6, gy - 8, gx + 9, gy - 13);  
 ctx.stroke();  
 }  
 ctx.restore();  
  
 for (const fl of lawnFlora) {  
 ctx.save();  
 const sway = Math.sin(fl.swayPhase) * 2.5;  
 ctx.translate(fl.x + sway, fl.y);  
 ctx.scale(fl.growth, fl.growth);  
  
 if (fl.kind === 'glow_shroom') {  
 ctx.fillStyle = 'rgba(126, 224, 168, 0.24)';  
 ctx.beginPath();  
 ctx.arc(0, -6, 17, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#d9e2f5';  
 ctx.beginPath();  
 ctx.roundRect(-2.8, -6, 5.6, 10, 2);  
 ctx.fill();  
 ctx.fillStyle = fl.color;  
 ctx.beginPath();  
 ctx.arc(0, -6, 8.5, Math.PI, 0);  
 ctx.fill();  
 ctx.fillStyle = '#ffffff';  
 ctx.beginPath();  
 ctx.arc(-3, -9, 1.3, 0, Math.PI * 2);  
 ctx.arc(3, -8, 1.5, 0, Math.PI * 2);  
 ctx.fill();  
 } else if (fl.kind === 'moon_fern') {  
 ctx.strokeStyle = '#7ee0a8';  
 ctx.lineWidth = 2.2;  
 ctx.lineCap = 'round';  
 ctx.beginPath();  
 ctx.moveTo(0, 5);  
 ctx.quadraticCurveTo(-4, -5, 3, -14);  
 ctx.moveTo(-1, -1); ctx.lineTo(-7, -4);  
 ctx.moveTo(0, -6); ctx.lineTo(-6, -9);  
 ctx.moveTo(0, -3); ctx.lineTo(6, -6);  
 ctx.moveTo(1, -8); ctx.lineTo(7, -11);  
 ctx.stroke();  
 } else if (fl.kind === 'blue_crystal_moss') {  
 ctx.fillStyle = 'rgba(143, 211, 245, 0.24)';  
 ctx.beginPath();  
 ctx.arc(0, -4, 13, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#8fd3f5';  
 ctx.beginPath();  
 ctx.moveTo(-5, 4); ctx.lineTo(-3, -8); ctx.lineTo(0, 4);  
 ctx.moveTo(0, 4); ctx.lineTo(3, -11); ctx.lineTo(6, 4);  
 ctx.fill();  
 } else if (fl.kind === 'chanterelle') {  
 ctx.fillStyle = '#ffbe55';  
 ctx.beginPath();  
 ctx.moveTo(-8, -8);  
 ctx.quadraticCurveTo(0, -3, 8, -8);  
 ctx.lineTo(3, -1);  
 ctx.lineTo(2, 6);  
 ctx.lineTo(-2, 6);  
 ctx.lineTo(-3, -1);  
 ctx.closePath();  
 ctx.fill();  
 } else if (fl.kind === 'tulip') {  
 ctx.strokeStyle = '#5ea368';  
 ctx.lineWidth = 2;  
 ctx.beginPath();  
 ctx.moveTo(0, 5); ctx.lineTo(0, -6);  
 ctx.stroke();  
 ctx.fillStyle = fl.color;  
 ctx.beginPath();  
 ctx.arc(0, -8, 5, 0, Math.PI);  
 ctx.lineTo(-5, -13); ctx.lineTo(-2, -10); ctx.lineTo(0, -14); ctx.lineTo(2, -10); ctx.lineTo(5, -13);  
 ctx.closePath();  
 ctx.fill();  
 } else {  
 ctx.strokeStyle = isNight ? '#68c992' : '#5ea368';  
 ctx.lineWidth = 2;  
 ctx.beginPath();  
 ctx.moveTo(0, 4);  
 ctx.lineTo(0, -8);  
 ctx.stroke();  
  
 ctx.fillStyle = fl.color;  
 for (let p = 0; p < 5; p++) {  
 const ang = (p * Math.PI * 2) / 5;  
 ctx.beginPath();  
 ctx.arc(Math.cos(ang) * 4.2, -9 + Math.sin(ang) * 4.2, 2.8, 0, Math.PI * 2);  
 ctx.fill();  
 }  
 ctx.fillStyle = fl.kind === 'night_violet' ? '#b99ae6' : '#ffd966';  
 ctx.beginPath();  
 ctx.arc(0, -9, 2.4, 0, Math.PI * 2);  
 ctx.fill();  
 }  
 ctx.restore();  
 }  
  
 for (const cr of lawnCritters) {  
 ctx.save();  
 ctx.translate(cr.x, cr.y + cr.hopOffset);  
 ctx.scale(cr.facing, 1);  
  
 if (cr.type === 'owl') {  
 const wing = Math.sin(cr.phase * 2) * 4;  
 ctx.fillStyle = '#9a74ba';  
 ctx.beginPath();  
 ctx.ellipse(0, 0, 9.5, 10.5, 0, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#7c589c';  
 ctx.beginPath();  
 ctx.ellipse(-2, wing * 0.25, 5, 3.5, -0.3, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#ffffff';  
 ctx.beginPath();  
 ctx.arc(4, -3, 2.8, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#1e293b';  
 ctx.beginPath();  
 ctx.arc(4.8, -3, 1.3, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#ffd966';  
 ctx.beginPath();  
 ctx.moveTo(8, -1); ctx.lineTo(12, 0.5); ctx.lineTo(8, 2);  
 ctx.fill();  
 } else if (cr.type === 'bat_critter') {  
 const wing = Math.sin(cr.phase * 3) * 6;  
 ctx.fillStyle = '#6b5b95';  
 ctx.beginPath();  
 ctx.arc(0, 0, 6.5, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.beginPath();  
 ctx.moveTo(-2, -1); ctx.quadraticCurveTo(-11, -10 + wing, -16, -2 + wing); ctx.quadraticCurveTo(-9, 3, -2, 2);  
 ctx.fill();  
 ctx.fillStyle = '#ffd97d';  
 ctx.beginPath();  
 ctx.arc(3.5, -1.5, 1.2, 0, Math.PI * 2);  
 ctx.fill();  
 } else if (cr.type === 'firefly_critter') {  
 ctx.fillStyle = 'rgba(255, 230, 109, 0.32)';  
 ctx.beginPath();  
 ctx.arc(-3, 2, 13, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#ffe66d';  
 ctx.beginPath();  
 ctx.ellipse(-2, 1, 6, 4.5, 0, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#334155';  
 ctx.beginPath();  
 ctx.arc(4.5, -1, 3.2, 0, Math.PI * 2);  
 ctx.fill();  
 } else if (cr.type === 'moth_critter') {  
 const flap = Math.sin(cr.phase * 2.6) * 3.5;  
 ctx.fillStyle = '#8fd3f5';  
 ctx.beginPath();  
 ctx.ellipse(-2, -3 + flap * 0.3, 7, 4.5, -0.35, 0, Math.PI * 2);  
 ctx.ellipse(-2, 3 - flap * 0.3, 6, 3.8, 0.35, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#e2e8f0';  
 ctx.beginPath();  
 ctx.ellipse(2, 0, 5.5, 2.2, 0, 0, Math.PI * 2);  
 ctx.fill();  
 } else if (cr.type === 'bird') {  
 const wing = Math.sin(cr.phase * 2.2) * 5;  
 ctx.fillStyle = '#7ac7f0';  
 ctx.beginPath();  
 ctx.ellipse(0, 0, 10, 7.5, 0, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#ffffff';  
 ctx.beginPath();  
 ctx.ellipse(-2, -1 + wing * 0.3, 5, 3, -0.3, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#ffbe55';  
 ctx.beginPath();  
 ctx.moveTo(9, -1); ctx.lineTo(14, 0.5); ctx.lineTo(9, 2);  
 ctx.fill();  
 ctx.fillStyle = '#1e293b';  
 ctx.beginPath();  
 ctx.arc(4.5, -2, 1.3, 0, Math.PI * 2);  
 ctx.fill();  
 } else if (cr.type === 'bunny') {  
 ctx.fillStyle = '#ffffff';  
 ctx.beginPath();  
 ctx.ellipse(-3, -12, 2.5, 6.5, -0.15, 0, Math.PI * 2);  
 ctx.ellipse(2, -12, 2.5, 6.5, 0.15, 0, Math.PI * 2);  
 ctx.arc(0, -2, 8, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#334155';  
 ctx.beginPath();  
 ctx.arc(3.5, -3, 1.3, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#ff8ec4';  
 ctx.beginPath();  
 ctx.arc(7.5, -1.5, 1.4, 0, Math.PI * 2);  
 ctx.fill();  
 } else if (cr.type === 'hedgehog') {  
 ctx.fillStyle = '#7d563b';  
 ctx.beginPath();  
 ctx.arc(0, 2, 9.5, Math.PI, 0);  
 ctx.fill();  
 ctx.fillStyle = '#f2d2b6';  
 ctx.beginPath();  
 ctx.moveTo(4, 2); ctx.lineTo(13, 0); ctx.lineTo(9, 3);  
 ctx.fill();  
 } else {  
 ctx.fillStyle = '#f26b7a';  
 ctx.beginPath();  
 ctx.arc(0, 0, 7.5, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#1e293b';  
 ctx.beginPath();  
 ctx.arc(6.5, 0, 3.2, 0, Math.PI * 2);  
 ctx.arc(-2, -2, 1.3, 0, Math.PI * 2);  
 ctx.arc(1, 2.5, 1.3, 0, Math.PI * 2);  
 ctx.fill();  
 }  
 ctx.restore();  
 }  
 }  
  
 function renderScene() {  
 ctx.clearRect(0, 0, width, height);  
 const isNight = state.mode === 'night';  
 let theme = getCurrentWorldTheme();  
 if (theme && theme.startsWith('folk_')) { theme = isNight ? 'midnight' : 'morning'; setCurrentWorldTheme(theme); }  
  
 let mistRGB = '255, 255, 255';  
 if (!isNight) {  
 if (theme === 'golden') mistRGB = '255, 248, 232';  
 if (theme === 'rose' || theme === 'girls_sakura') mistRGB = '255, 238, 246';  
 if (theme === 'frost_ny') mistRGB = '245, 251, 255';  
 if (theme === 'lawn_day') mistRGB = '238, 252, 235';  
 if (theme === 'postal_day') mistRGB = '250, 244, 232';  
 if (theme === 'biohazard_day') mistRGB = '132, 204, 22';  
 } else {  
 mistRGB = '145, 162, 214';  
 if (theme === 'graphite') mistRGB = '214, 192, 165';  
 if (theme === 'plum' || theme === 'girls_velvet') mistRGB = '235, 148, 195';  
 if (theme === 'pine_ny') mistRGB = '130, 195, 255';  
 if (theme === 'lawn_night') mistRGB = '126, 224, 168';  
 if (theme === 'postal_night') mistRGB = '110, 164, 232';  
 if (theme === 'biohazard_night') mistRGB = '132, 204, 22';  
 }  
  
 for (const b of mistBlobs) {  
 const g = ctx.createRadialGradient(b.x, b.y, 10, b.x, b.y, b.r);  
 g.addColorStop(0, `rgba(${mistRGB}, ${isNight ? 0.08 : 0.34})`);  
 g.addColorStop(1, `rgba(${mistRGB}, 0)`);  
 ctx.fillStyle = g;  
 ctx.beginPath();  
 ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);  
 ctx.fill();  
 }  
  
 renderLawnEcosystem(isNight);  
  
 const isSnowTheme = theme === 'frost_ny' || theme === 'pine_ny' || isNewYearActive();  
 for (const d of dustMotes) {  
 const alpha = 0.24 + Math.sin(d.phase) * 0.16;  
 if (isSnowTheme) {  
 const fallY = height - d.y;  
 ctx.fillStyle = isNight  
 ? `rgba(235, 246, 255, ${Math.max(0.18, alpha + 0.22)})`  
 : `rgba(255, 255, 255, ${Math.max(0.45, alpha + 0.4)})`;  
 ctx.beginPath();  
 ctx.arc(d.x, fallY, d.r * 1.25, 0, Math.PI * 2);  
 ctx.fill();  
  
 } else if (isGirlsActive()) {  
 ctx.fillStyle = `rgba(255, 165, 208, ${Math.max(0.22, alpha + 0.25)})`;  
 ctx.beginPath();  
 ctx.ellipse(d.x, height - d.y, d.r * 1.6, d.r * 0.9, d.phase, 0, Math.PI * 2);  
 ctx.fill();  
 } else {  
 ctx.fillStyle = isNight  
 ? `rgba(255, 255, 255, ${Math.max(0.06, alpha)})`  
 : `rgba(255, 255, 255, ${Math.max(0.15, alpha + 0.25)})`;  
 ctx.beginPath();  
 ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);  
 ctx.fill();  
 }  
 }  
  
 for (const rp of ripples) {  
 ctx.strokeStyle = isNight  
 ? `rgba(216, 155, 194, ${Math.max(0, rp.alpha * 0.45)})`  
 : `rgba(107, 132, 173, ${Math.max(0, rp.alpha * 0.38)})`;  
 ctx.lineWidth = 1.6;  
 ctx.beginPath();  
 ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);  
 ctx.stroke();  
 }  
  
 for (const p of particles) {  
 ctx.save();  
 ctx.globalAlpha = Math.max(0, p.alpha);  
 if (p.type === 'smoke') {  
 ctx.fillStyle = p.color ? p.color : `rgba(${mistRGB}, 0.55)`;  
 ctx.beginPath();  
 ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);  
 ctx.fill();  
 } else if (p.type === 'heart') {  
 const s = p.r / 10;  
 ctx.translate(p.x, p.y);  
 ctx.scale(s, s);  
 ctx.fillStyle = '#ff6b9d';  
 ctx.beginPath();  
 ctx.moveTo(0, 6);  
 ctx.bezierCurveTo(-10, -2, -9, -10, -3.5, -10);  
 ctx.bezierCurveTo(-1, -10, 0, -7, 0, -7);  
 ctx.bezierCurveTo(0, -7, 1, -10, 3.5, -10);  
 ctx.bezierCurveTo(9, -10, 10, -2, 0, 6);  
 ctx.fill();  
 } else if (p.type === 'sakura') {  
 ctx.translate(p.x, p.y);  
 ctx.rotate(p.rot);  
 ctx.fillStyle = '#ff9ec9';  
 ctx.beginPath();  
 ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);  
 ctx.fill();  
 } else if (p.type === 'sheet') {  
 ctx.translate(p.x, p.y);  
 ctx.rotate(p.rot);  
 ctx.fillStyle = '#ffffff';  
 ctx.strokeStyle = '#64748b';  
 ctx.lineWidth = 1;  
 ctx.fillRect(-6, -8, 12, 16);  
 ctx.strokeRect(-6, -8, 12, 16);  
 ctx.strokeStyle = '#2f9e66';  
 ctx.beginPath();  
 ctx.moveTo(-3, 3); ctx.lineTo(0, -1); ctx.lineTo(3, -4);  
 ctx.stroke();  
 } else if (p.type === 'snowball') {  
 ctx.fillStyle = '#ffffff';  
 ctx.strokeStyle = 'rgba(155, 188, 224, 0.75)';  
 ctx.lineWidth = 1.2;  
 ctx.beginPath();  
 ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.stroke();  
 } else if (p.type === 'ring' || p.type === 'bubble') {  
 ctx.strokeStyle = isNight ? 'rgba(216, 155, 194, 0.8)' : 'rgba(130, 175, 230, 0.85)';  
 ctx.lineWidth = 1.4;  
 ctx.beginPath();  
 ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);  
 ctx.stroke();  
 } else if (p.type === 'sparkle') {  
 ctx.fillStyle = p.color || '#ffd97d';  
 ctx.beginPath();  
 ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);  
 ctx.fill();  
 } else if (p.type === 'note') {  
 ctx.fillStyle = p.color || (isNight ? '#f2b8d8' : '#6b84ad');  
 ctx.font = '700 13px -apple-system, sans-serif';  
 ctx.textAlign = 'center';  
 ctx.fillText(p.symbol || '♪', p.x, p.y);  
 }  
 ctx.restore();  
 }  
  
 for (const c of creatures) {  
 if (isNight) drawNightImp(c);  
 else drawDayThought(c);  
 }  
  
 if (floatingGiftBox) {  
 floatingGiftBox.phase += 0.04;  
 const gx = floatingGiftBox.x;  
 const gy = floatingGiftBox.y + Math.sin(floatingGiftBox.phase) * 6;  
 ctx.save();  
 ctx.translate(gx, gy);  
 const glow = ctx.createRadialGradient(0, 0, 6, 0, 0, 38);  
 glow.addColorStop(0, 'rgba(255, 224, 102, 0.72)');  
 glow.addColorStop(1, 'rgba(255, 224, 102, 0)');  
 ctx.fillStyle = glow;  
 ctx.beginPath();  
 ctx.arc(0, 0, 38, 0, Math.PI * 2);  
 ctx.fill();  
  
 ctx.fillStyle = '#f26b84';  
 ctx.beginPath();  
 ctx.roundRect(-15, -10, 30, 24, 5);  
 ctx.fill();  
 ctx.fillStyle = '#ff859b';  
 ctx.beginPath();  
 ctx.roundRect(-17, -15, 34, 7, 3);  
 ctx.fill();  
 ctx.fillStyle = '#ffe066';  
 ctx.fillRect(-3, -15, 6, 29);  
 ctx.beginPath();  
 ctx.arc(-5, -18, 4.5, 0, Math.PI * 2);  
 ctx.arc(5, -18, 4.5, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.restore();  
 }  
 }  
  
 function drawBrutalSuit(ctx, r, isNight, c) {  
 const eff = c ? getEffectivePack(c) : getActiveStylePack();  
 if (eff !== 'brutal') return;  
 ctx.save();  
 ctx.beginPath();  
 ctx.arc(0, 0, r - 0.5, 0.14 * Math.PI, 0.86 * Math.PI);  
 ctx.fillStyle = isNight ? '#161b24' : '#2d3748';  
 ctx.fill();  
  
 ctx.fillStyle = '#ffffff';  
 ctx.beginPath();  
 ctx.moveTo(-7, r - 9);  
 ctx.lineTo(0, r - 4);  
 ctx.lineTo(7, r - 9);  
 ctx.lineTo(5, r - 11);  
 ctx.lineTo(0, r - 7);  
 ctx.lineTo(-5, r - 11);  
 ctx.closePath();  
 ctx.fill();  
  
 ctx.fillStyle = isNight ? '#ffd166' : '#e05666';  
 ctx.beginPath();  
 ctx.moveTo(-2, r - 7);  
 ctx.lineTo(2, r - 7);  
 ctx.lineTo(3, r - 1);  
 ctx.lineTo(0, r + 1);  
 ctx.lineTo(-3, r - 1);  
 ctx.closePath();  
 ctx.fill();  
 ctx.restore();  
 }  
  
 function drawBrutalExtras(ctx, c, r) {  
 if (c.behavior === 'br_headbang' || c.packVariant === 'rocker_hair') {  
 ctx.save();  
 ctx.fillStyle = '#1f242d';  
 ctx.beginPath();  
 ctx.moveTo(-18, -r + 6);  
 ctx.lineTo(-14, -r - 12);  
 ctx.lineTo(-6, -r - 5);  
 ctx.lineTo(0, -r - 16);  
 ctx.lineTo(6, -r - 5);  
 ctx.lineTo(14, -r - 12);  
 ctx.lineTo(18, -r + 6);  
 ctx.closePath();  
 ctx.fill();  
 ctx.restore();  
 }  
  
 if (c.behavior === 'br_shades' || c.packVariant === 'shades_agent') {  
 const drop = c.behavior === 'br_shades' ? Math.min(1, c.actionElapsed * 3.5) : 1;  
 const sy = -10 + drop * 23;  
 ctx.save();  
 ctx.fillStyle = '#0f141c';  
 ctx.beginPath();  
 ctx.roundRect(-15, sy - 4, 13, 8, 2);  
 ctx.roundRect(2, sy - 4, 13, 8, 2);  
 ctx.fill();  
 ctx.strokeStyle = '#0f141c';  
 ctx.lineWidth = 2;  
 ctx.beginPath();  
 ctx.moveTo(-2, sy - 1); ctx.lineTo(2, sy - 1);  
 ctx.stroke();  
 ctx.strokeStyle = 'rgba(255,255,255,0.65)';  
 ctx.lineWidth = 1.2;  
 ctx.beginPath();  
 ctx.moveTo(-12, sy - 2); ctx.lineTo(-9, sy + 1);  
 ctx.moveTo(5, sy - 2); ctx.lineTo(8, sy + 1);  
 ctx.stroke();  
 ctx.restore();  
 }  
  
 if (c.behavior === 'br_rockon') {  
 ctx.save();  
 ctx.translate(c.facing * (r + 8), 2);  
 ctx.rotate(Math.sin(c.actionElapsed * 13) * 0.25);  
 ctx.fillStyle = '#f2c6a0';  
 ctx.strokeStyle = '#475569';  
 ctx.lineWidth = 1.2;  
 ctx.beginPath();  
 ctx.roundRect(-5, -4, 10, 9, 2.5);  
 ctx.roundRect(-5, -12, 2.8, 9, 1.4);  
 ctx.roundRect(2.2, -12, 2.8, 9, 1.4);  
 ctx.fill();  
 ctx.stroke();  
 ctx.restore();  
 }  
  
 if (c.behavior === 'br_driving' || c.packVariant === 'driver_pro') {  
 ctx.save();  
 ctx.translate(c.facing * (r + 6), 6);  
 ctx.rotate(Math.sin(c.actionElapsed * 5) * 0.45);  
 ctx.strokeStyle = '#1e293b';  
 ctx.lineWidth = 2.8;  
 ctx.beginPath();  
 ctx.arc(0, 0, 9, 0, Math.PI * 2);  
 ctx.moveTo(-9, 0); ctx.lineTo(9, 0);  
 ctx.moveTo(0, 0); ctx.lineTo(0, 9);  
 ctx.stroke();  
 ctx.restore();  
 }  
 }  
  
 function getEffectivePack(c) {  
 if (c && c.sourcePack) return c.sourcePack;  
 return getActiveStylePack();  
 }  
  
 function drawBiohazardVisor(r) {  
 ctx.save();  
 ctx.fillStyle = '#0f1310';  
 ctx.strokeStyle = '#84cc16';  
 ctx.lineWidth = 1.4;  
 ctx.beginPath();  
 ctx.roundRect(-15, 10, 30, 7, 3.5);  
 ctx.fill();  
 ctx.stroke();  
  
 ctx.fillStyle = '#a3e635';  
 ctx.beginPath();  
 ctx.roundRect(-11, 12.2, 9, 2.5, 1.2);  
 ctx.roundRect(2, 12.2, 9, 2.5, 1.2);  
 ctx.fill();  
 ctx.restore();  
 }  
  
 function drawDayThought(c) {  
 const bobY = Math.sin(c.phase) * 3.5;  
 const drawX = c.x;  
 const drawY = c.y + bobY + c.hopOffset;  
 const r = c.radius;  
 const isDropTarget = dropTargetId === c.id;  
 const effPack = getEffectivePack(c);  
 const isBrutal = effPack === 'brutal';  
 const isPostal = effPack === 'postal';  
 const isBio = effPack === 'biohazard';  
 const isGirls = effPack === 'girls';  
 const isSquare = isBrutal || isPostal || isBio;  
  
 ctx.save();  
 ctx.translate(drawX, drawY);  
  
 if (c.hasChildren || isDropTarget) {  
 ctx.save();  
 ctx.rotate(c.phase * (isDropTarget ? 1.2 : 0.25));  
 ctx.strokeStyle = isDropTarget ? '#e06377' : 'rgba(82, 108, 152, 0.72)';  
 ctx.lineWidth = isDropTarget ? 2.8 : 2.1;  
 ctx.setLineDash([5, 5]);  
 ctx.beginPath();  
 ctx.arc(0, 0, r + (isDropTarget ? 13 : 9), 0, Math.PI * 2);  
 ctx.stroke();  
 ctx.setLineDash([]);  
 ctx.restore();  
 }  
  
 ctx.rotate(c.spinAngle);  
  
 if (c.behavior === 'flutter') {  
 const flap = Math.sin(c.actionElapsed * 22) * 0.35;  
 ctx.fillStyle = isGirls ? 'rgba(255, 224, 240, 0.92)' : 'rgba(255, 255, 255, 0.85)';  
 ctx.beginPath();  
 ctx.ellipse(-r - 5, -2, 10, 5.5, -0.3 + flap, 0, Math.PI * 2);  
 ctx.ellipse(r + 5, -2, 10, 5.5, 0.3 - flap, 0, Math.PI * 2);  
 ctx.fill();  
 }  
  
 if (c.behavior === 'walk') {  
 const step = Math.sin(c.legPhase) * 4.5;  
 ctx.strokeStyle = isBrutal ? '#3d526b' : '#7b8ca8';  
 ctx.lineWidth = 2.4;  
 ctx.lineCap = 'round';  
 ctx.beginPath();  
 ctx.moveTo(-7, r - 2); ctx.lineTo(-7 + step, r + 7);  
 ctx.moveTo(7, r - 2); ctx.lineTo(7 - step, r + 7);  
 ctx.stroke();  
 }  
  
 ctx.save();  
 ctx.scale(c.squashX, c.squashY);  
  
 drawCreatureAuraBack(c, r);  
 const glow = ctx.createRadialGradient(0, 0, r * 0.7, 0, 0, r + 14);  
 glow.addColorStop(0, isGirls ? 'rgba(255, 214, 236, 0.9)' : 'rgba(255, 255, 255, 0.85)');  
 glow.addColorStop(1, 'rgba(255, 255, 255, 0)');  
 ctx.fillStyle = glow;  
 ctx.beginPath();  
 ctx.arc(0, 0, r + 14, 0, Math.PI * 2);  
 ctx.fill();  
  
 ctx.fillStyle = isBio ? '#1c211b' : isPostal ? '#fbf6ec' : isBrutal ? '#f4f7fa' : isGirls ? '#fff8fc' : '#ffffff';  
 ctx.strokeStyle = isBio ? 'rgba(163, 230, 53, 0.78)' : isPostal ? 'rgba(63, 102, 153, 0.72)' : isBrutal ? 'rgba(61, 82, 107, 0.65)' : isGirls ? 'rgba(217, 98, 152, 0.5)' : 'rgba(130, 152, 184, 0.42)';  
 ctx.lineWidth = isSquare ? 2.1 : 1.6;  
 ctx.beginPath();  
 if (isSquare) ctx.roundRect(-r, -r, r * 2, r * 2, isPostal ? 16 : 20);  
 else ctx.arc(0, 0, r, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.stroke();  
  
 if (isPostal) {  
 ctx.save();  
 ctx.strokeStyle = '#d94e64';  
 ctx.lineWidth = 2.2;  
 ctx.setLineDash([5, 4]);  
 ctx.beginPath();  
 ctx.moveTo(-r + 8, r - 6);  
 ctx.lineTo(r - 8, r - 6);  
 ctx.stroke();  
 ctx.restore();  
 }  
  
 if (isBrutal) drawBrutalSuit(ctx, r, false, c);  
 if (isBio) drawBiohazardVisor(r);  
 else drawDayFace(c, r);  
  
 ctx.restore();  
  
 if (isNewYearActive()) {  
 ctx.save();  
 ctx.rotate(-0.18);  
 ctx.fillStyle = '#e85a71';  
 ctx.beginPath();  
 ctx.moveTo(-16, -r + 5);  
 ctx.quadraticCurveTo(-4, -r - 20, 15, -r - 11);  
 ctx.quadraticCurveTo(10, -r - 1, 16, -r + 5);  
 ctx.closePath();  
 ctx.fill();  
 ctx.fillStyle = '#ffffff';  
 ctx.beginPath();  
 ctx.roundRect(-18, -r + 1, 36, 7, 3.5);  
 ctx.arc(16, -r - 10, 4.5, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.restore();  
 } else if (isGirls && c.behavior !== 'crown') {  
 ctx.save();  
 ctx.translate(15, -r + 5);  
 ctx.rotate(0.32);  
 ctx.fillStyle = '#ff8ec4';  
 ctx.beginPath();  
 ctx.moveTo(0, 0); ctx.lineTo(-8, -5); ctx.lineTo(-8, 5); ctx.closePath();  
 ctx.moveTo(0, 0); ctx.lineTo(8, -5); ctx.lineTo(8, 5); ctx.closePath();  
 ctx.arc(0, 0, 2.5, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.restore();  
 }  
  
 if (c.behavior === 'crown') {  
 ctx.fillStyle = '#ffd666';  
 ctx.strokeStyle = '#d9a73b';  
 ctx.lineWidth = 1.2;  
 ctx.beginPath();  
 ctx.moveTo(-11, -r + 2);  
 ctx.lineTo(-8, -r - 10);  
 ctx.lineTo(-3, -r - 4);  
 ctx.lineTo(0, -r - 13);  
 ctx.lineTo(3, -r - 4);  
 ctx.lineTo(8, -r - 10);  
 ctx.lineTo(11, -r + 2);  
 ctx.closePath();  
 ctx.fill();  
 ctx.stroke();  
 } else if (c.behavior === 'meditate') {  
 ctx.strokeStyle = 'rgba(255, 209, 102, 0.9)';  
 ctx.lineWidth = 2.2;  
 ctx.beginPath();  
 ctx.ellipse(0, -r - 9, 13, 3.8, 0, 0, Math.PI * 2);  
 ctx.stroke();  
 }  
  
 if (c.behavior === 'wave' || c.behavior === 'group_hug' || c.behavior === 'self_hug') {  
 const waveY = c.behavior === 'wave' ? Math.sin(c.actionElapsed * 10) * 4 : 4;  
 ctx.fillStyle = '#ffffff';  
 ctx.strokeStyle = 'rgba(130, 150, 180, 0.6)';  
 ctx.lineWidth = 1.4;  
 ctx.beginPath();  
 ctx.arc(c.facing * (r + 5), waveY, 5, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.stroke();  
 }  
  
 if (isPostal) {  
 ctx.save();  
 ctx.fillStyle = '#3f6699';  
 ctx.beginPath();  
 ctx.roundRect(-16, -r - 6, 32, 9, 4);  
 ctx.fill();  
 ctx.fillStyle = '#243b59';  
 ctx.beginPath();  
 ctx.roundRect(-18, -r + 1, 36, 4, 2);  
 ctx.fill();  
 ctx.fillStyle = '#ffd966';  
 ctx.beginPath();  
 ctx.arc(0, -r - 2, 2.3, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.restore();  
 }  
  
 if (c.isIncomingParcel) {  
 ctx.save();  
 ctx.translate(r - 4, -r + 4);  
 ctx.fillStyle = '#f59e0b';  
 ctx.strokeStyle = '#ffffff';  
 ctx.lineWidth = 1.6;  
 ctx.beginPath();  
 ctx.arc(0, 0, 10, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.stroke();  
 ctx.fillStyle = '#ffffff';  
 ctx.font = '700 10px sans-serif';  
 ctx.textAlign = 'center';  
 ctx.textBaseline = 'middle';  
 ctx.fillText('✉', 0, 0.5);  
 ctx.restore();  
 }  
  
 drawBrutalExtras(ctx, c, r);  
 drawNewYearProps(c, r);  
  
 // Лапка у подбородка и облачко с названием мысли при задумчивости  
 if (c.behavior === 'ponder') {  
 ctx.fillStyle = '#ffffff';  
 ctx.strokeStyle = 'rgba(130, 150, 180, 0.65)';  
 ctx.lineWidth = 1.4;  
 ctx.beginPath();  
 ctx.arc(8, 17, 4.4, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.stroke();  
  
 if (c.behavior === 'clash_brawl') {  
 ctx.fillStyle = 'rgba(88, 94, 108, 0.68)';  
 ctx.beginPath();  
 ctx.arc(-14, 4, 14, 0, Math.PI * 2);  
 ctx.arc(14, 2, 15, 0, Math.PI * 2);  
 ctx.arc(0, -10, 16, 0, Math.PI * 2);  
 ctx.fill();  
 }  
 const labelText = (c.ponderTargetTitle && c.ponderTargetTitle.trim())  
 ? c.ponderTargetTitle.trim()  
 : ((c.title && c.title.trim()) ? c.title.trim() : '...');  
 ctx.save();  
 // Пузырьки от головы к облачку  
 ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';  
 ctx.strokeStyle = 'rgba(130, 152, 184, 0.45)';  
 ctx.lineWidth = 1.2;  
 ctx.beginPath();  
 ctx.arc(10, -r - 7, 2.6, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.stroke();  
  
 ctx.beginPath();  
 ctx.arc(15, -r - 14, 4.2, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.stroke();  
  
 // Само облачко мысли  
 const boxW = 112;  
 const boxH = 26;  
 const boxX = -boxW * 0.5 + 8;  
 const boxY = -r - 45 + Math.sin(c.actionElapsed * 2.4) * 2;  
  
 ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';  
 ctx.strokeStyle = 'rgba(125, 148, 184, 0.55)';  
 ctx.lineWidth = 1.3;  
 ctx.beginPath();  
 ctx.roundRect(boxX, boxY, boxW, boxH, 13);  
 ctx.fill();  
 ctx.stroke();  
  
 // Текст внутри облачка с плавной прокруткой справа налево, если длинный  
 ctx.font = '700 11.5px -apple-system, BlinkMacSystemFont, sans-serif';  
 const textW = ctx.measureText(labelText).width;  
 const innerPad = 10;  
 const maxTextW = boxW - innerPad * 2;  
  
 ctx.beginPath();  
 ctx.rect(boxX + innerPad, boxY, maxTextW, boxH);  
 ctx.clip();  
  
 ctx.fillStyle = '#2a3446';  
 ctx.textBaseline = 'middle';  
 if (textW <= maxTextW) {  
 ctx.textAlign = 'center';  
 ctx.fillText(labelText, boxX + boxW * 0.5, boxY + boxH * 0.5 + 0.5);  
 } else {  
 ctx.textAlign = 'left';  
 const gap = 28;  
 const totalSpan = textW + gap;  
 const speed = 26; // px/sec справа налево  
 const offset = (c.actionElapsed * speed) % totalSpan;  
 const startX = boxX + innerPad - offset;  
 ctx.fillText(labelText, startX, boxY + boxH * 0.5 + 0.5);  
 ctx.fillText(labelText, startX + totalSpan, boxY + boxH * 0.5 + 0.5);  
 }  
 ctx.restore();  
 }  
  
 ctx.restore();  
  
 if (c.domEl) {  
 const iconY = drawY - 5 * c.squashY;  
 c.domEl.style.transform = `translate3d(${drawX.toFixed(1)}px, ${iconY.toFixed(1)}px, 0) rotate(${c.spinAngle.toFixed(3)}rad) scale(${c.squashX.toFixed(3)}, ${c.squashY.toFixed(3)})`;  
 }  
 }  
  
 function drawDayFace(c, r) {  
 const eyeY = c.behavior === 'ponder' ? 11.5 : 14;  
 const lookX = (c.behavior === 'look_around' || c.behavior === 'flirt_wink') ? Math.sin(c.actionElapsed * 3.5) * 3 : 0;  
 const isHappy = ['hop', 'dance', 'flutter', 'ny_fireworks', 'hearts_shower', 'group_hug', 'sakura_vortex', 'crown'].includes(c.behavior);  
 const isSleep = ['sleep_zzz', 'nap_side', 'meditate'].includes(c.behavior) || c.purrTimer > 0 || c.isBlinking;  
 const isBrutal = isBrutalActive();  
  
 const isLoveMood = c.ponderMood === 'love' || c.behavior === 'greeting_joy';  
 const isAngryMood = c.ponderMood === 'angry' || c.behavior === 'clash_brawl';  
 ctx.fillStyle = isAngryMood ? '#7f1d1d' : '#475569';  
 ctx.strokeStyle = isAngryMood ? '#7f1d1d' : '#475569';  
 ctx.lineWidth = 1.6;  
 ctx.lineCap = 'round';  
  
 if (c.ageStage >= 2) {  
 ctx.strokeStyle = 'rgba(120, 134, 156, 0.55)';  
 ctx.lineWidth = 1.1;  
 ctx.beginPath();  
 ctx.moveTo(-15, eyeY - 3); ctx.lineTo(-17, eyeY - 1);  
 ctx.moveTo(15, eyeY - 3); ctx.lineTo(17, eyeY - 1);  
 ctx.stroke();  
 ctx.strokeStyle = '#475569';  
 ctx.lineWidth = 1.6;  
 }  
  
 if (isAngryMood) {  
 ctx.beginPath();  
 ctx.moveTo(-13 + lookX, eyeY - 6); ctx.lineTo(-4 + lookX, eyeY - 2.5);  
 ctx.moveTo(13 + lookX, eyeY - 6); ctx.lineTo(4 + lookX, eyeY - 2.5);  
 ctx.stroke();  
 } else if (isLoveMood) {  
 ctx.fillStyle = 'rgba(255, 107, 157, 0.72)';  
 ctx.beginPath();  
 ctx.ellipse(-13 + lookX, eyeY + 1.5, 3.6, 2.1, 0, 0, Math.PI * 2);  
 ctx.ellipse(13 + lookX, eyeY + 1.5, 3.6, 2.1, 0, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#475569';  
 }  
 if (isBrutal) {  
 ctx.beginPath();  
 ctx.moveTo(-12 + lookX, eyeY - 4); ctx.lineTo(-6 + lookX, eyeY - 2.5);  
 ctx.moveTo(12 + lookX, eyeY - 4); ctx.lineTo(6 + lookX, eyeY - 2.5);  
 ctx.stroke();  
 }  
  
 if (c.behavior === 'flirt_wink' || c.behavior === 'gr_kiss_blow') {  
 ctx.beginPath();  
 ctx.arc(-8 + lookX, eyeY, 2.0, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.beginPath();  
 ctx.arc(8 + lookX, eyeY + 0.5, 2.3, 1.1 * Math.PI, 1.9 * Math.PI);  
 ctx.stroke();  
 } else if (isSleep) {  
 ctx.beginPath();  
 ctx.arc(-8 + lookX, eyeY, 2.3, 0.1 * Math.PI, 0.9 * Math.PI);  
 ctx.stroke();  
 ctx.beginPath();  
 ctx.arc(8 + lookX, eyeY, 2.3, 0.1 * Math.PI, 0.9 * Math.PI);  
 ctx.stroke();  
 } else if (isHappy) {  
 ctx.beginPath();  
 ctx.arc(-8 + lookX, eyeY + 1, 2.3, 1.1 * Math.PI, 1.9 * Math.PI);  
 ctx.stroke();  
 ctx.beginPath();  
 ctx.arc(8 + lookX, eyeY + 1, 2.3, 1.1 * Math.PI, 1.9 * Math.PI);  
 ctx.stroke();  
 } else {  
 ctx.beginPath();  
 ctx.arc(-8 + lookX, eyeY, 1.9, 0, Math.PI * 2);  
 ctx.arc(8 + lookX, eyeY, 1.9, 0, Math.PI * 2);  
 ctx.fill();  
 }  
  
 const blushAlpha = (c.purrTimer > 0 || c.behavior === 'flirt_wink' || isGirlsActive()) ? 0.65 : 0.44;  
 ctx.fillStyle = `rgba(244, 154, 178, ${blushAlpha})`;  
 ctx.beginPath();  
 ctx.ellipse(-13 + lookX, eyeY + 1.5, 3, 1.7, 0, 0, Math.PI * 2);  
 ctx.ellipse(13 + lookX, eyeY + 1.5, 3, 1.7, 0, 0, Math.PI * 2);  
 ctx.fill();  
  
 if (c.ageStage >= 1) {  
 ctx.strokeStyle = '#64748b';  
 ctx.lineWidth = 1.5;  
 ctx.beginPath();  
 ctx.moveTo(lookX, eyeY + 2.5);  
 ctx.quadraticCurveTo(-3.5 + lookX, eyeY + 1.5, -6 + lookX, eyeY + 3.5);  
 ctx.moveTo(lookX, eyeY + 2.5);  
 ctx.quadraticCurveTo(3.5 + lookX, eyeY + 1.5, 6 + lookX, eyeY + 3.5);  
 ctx.stroke();  
 }  
  
 if (c.ageStage >= 2) {  
 ctx.fillStyle = '#f8fafc';  
 ctx.strokeStyle = 'rgba(148, 163, 184, 0.7)';  
 ctx.lineWidth = 1;  
 ctx.beginPath();  
 ctx.moveTo(-7 + lookX, eyeY + 4);  
 ctx.quadraticCurveTo(lookX, eyeY + 15, 7 + lookX, eyeY + 4);  
 ctx.quadraticCurveTo(lookX, eyeY + 6, -7 + lookX, eyeY + 4);  
 ctx.fill();  
 ctx.stroke();  
 } else if (['yawn', 'whistle', 'ny_cocoa', 'br_espresso'].includes(c.behavior)) {  
 ctx.beginPath();  
 ctx.arc(lookX, eyeY + 2.5, 1.8, 0, Math.PI * 2);  
 ctx.stroke();  
 } else if (c.behavior === 'gr_kiss_blow') {  
 ctx.fillStyle = '#ff6b9d';  
 ctx.beginPath();  
 ctx.arc(lookX, eyeY + 2.5, 2.1, 0, Math.PI * 2);  
 ctx.fill();  
 } else {  
 ctx.beginPath();  
 ctx.arc(lookX, eyeY + 1.2, 2.8, 0.15 * Math.PI, 0.85 * Math.PI);  
 ctx.stroke();  
 }  
 }  
  
 function drawNightImp(c) {  
 const bobY = Math.sin(c.phase) * 3.5;  
 const drawX = c.x;  
 const drawY = c.y + bobY + c.hopOffset;  
 const r = c.radius;  
 const effPack = getEffectivePack(c);  
 const isBrutal = effPack === 'brutal';  
 const isPostal = effPack === 'postal';  
 const isBio = effPack === 'biohazard';  
 const isRoyal = effPack === 'royal';  
 const isGirls = effPack === 'girls';  
 const isSquare = isBrutal || isPostal || isBio || isRoyal;  
 const accent = isRoyal ? '#eab308' : isBio ? '#a3e635' : isPostal ? '#6ea4e8' : (c.tint || '#e3a1cc');  
  
 ctx.save();  
 ctx.translate(drawX, drawY);  
 ctx.rotate(c.spinAngle);  
  
 ctx.save();  
 const tailWag = Math.sin(c.tailPhase) * 0.28;  
 ctx.scale(-c.facing, 1);  
 ctx.rotate(tailWag);  
 ctx.strokeStyle = accent;  
 ctx.lineWidth = 2.6;  
 ctx.lineCap = 'round';  
 ctx.beginPath();  
 ctx.moveTo(r - 3, 8);  
 ctx.quadraticCurveTo(r + 16, 4, r + 18, -8);  
 ctx.stroke();  
  
 ctx.fillStyle = accent;  
 ctx.beginPath();  
 if (isGirls) {  
 ctx.arc(r + 18, -9, 4.5, 0, Math.PI * 2);  
 } else {  
 ctx.moveTo(r + 18, -13); ctx.lineTo(r + 23, -6); ctx.lineTo(r + 18, -4); ctx.lineTo(r + 13, -6);  
 }  
 ctx.closePath();  
 ctx.fill();  
 ctx.restore();  
  
 if (c.behavior === 'flutter') {  
 const flap = Math.sin(c.actionElapsed * 22) * 0.38;  
 ctx.fillStyle = isGirls ? 'rgba(255, 165, 208, 0.78)' : 'rgba(185, 154, 230, 0.72)';  
 ctx.beginPath();  
 ctx.ellipse(-r - 6, -3, 11, 5.5, -0.35 + flap, 0, Math.PI * 2);  
 ctx.ellipse(r + 6, -3, 11, 5.5, 0.35 - flap, 0, Math.PI * 2);  
 ctx.fill();  
 }  
  
 if (c.behavior === 'walk') {  
 const step = Math.sin(c.legPhase) * 4.5;  
 ctx.strokeStyle = accent;  
 ctx.lineWidth = 2.4;  
 ctx.lineCap = 'round';  
 ctx.beginPath();  
 ctx.moveTo(-7, r - 2); ctx.lineTo(-7 + step, r + 7);  
 ctx.moveTo(7, r - 2); ctx.lineTo(7 - step, r + 7);  
 ctx.stroke();  
 }  
  
 ctx.save();  
 ctx.scale(c.squashX, c.squashY);  
  
 ctx.save();  
 ctx.fillStyle = accent;  
 ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';  
 ctx.lineWidth = 1;  
 if (c.packVariant === 'reindeer') {  
 ctx.strokeStyle = '#d99b66';  
 ctx.lineWidth = 2.6;  
 ctx.beginPath();  
 ctx.moveTo(-11, -r + 3); ctx.lineTo(-18, -r - 14);  
 ctx.moveTo(11, -r + 3); ctx.lineTo(18, -r - 14);  
 ctx.stroke();  
 } else if (c.packVariant === 'tiara_fairy' || c.behavior === 'crown') {  
 ctx.fillStyle = '#ffd666';  
 ctx.beginPath();  
 ctx.moveTo(-10, -r + 2); ctx.lineTo(-7, -r - 9); ctx.lineTo(0, -r - 13); ctx.lineTo(7, -r - 9); ctx.lineTo(10, -r + 2);  
 ctx.closePath();  
 ctx.fill();  
 } else if (c.hornStyle === 'straight') {  
 ctx.beginPath();  
 ctx.moveTo(-14, -r + 5); ctx.lineTo(-21, -r - 12); ctx.lineTo(-9, -r + 2); ctx.closePath(); ctx.fill();  
 ctx.beginPath();  
 ctx.moveTo(14, -r + 5); ctx.lineTo(21, -r - 12); ctx.lineTo(9, -r + 2); ctx.closePath(); ctx.fill();  
 } else {  
 ctx.beginPath();  
 ctx.moveTo(-14, -r + 5); ctx.quadraticCurveTo(-22, -r - 12, -25, -r - 8); ctx.quadraticCurveTo(-24, -r + 1, -19, -r + 9); ctx.closePath(); ctx.fill();  
 ctx.beginPath();  
 ctx.moveTo(14, -r + 5); ctx.quadraticCurveTo(22, -r - 12, 25, -r - 8); ctx.quadraticCurveTo(24, -r + 1, 19, -r + 9); ctx.closePath(); ctx.fill();  
 }  
 ctx.restore();  
  
 drawCreatureAuraBack(c, r);  
 const bodyGrad = ctx.createRadialGradient(-8, -10, 4, 0, 0, r);  
 bodyGrad.addColorStop(0, isRoyal ? '#171922' : isBio ? '#1a2119' : isPostal ? '#24354d' : isBrutal ? '#2b3342' : '#363f5c');  
 bodyGrad.addColorStop(1, isRoyal ? '#07080c' : isBio ? '#0c0f0b' : isPostal ? '#131d2b' : isBrutal ? '#141820' : '#202638');  
 ctx.fillStyle = bodyGrad;  
 ctx.strokeStyle = accent;  
 ctx.lineWidth = isSquare ? 2.1 : 1.7;  
 ctx.beginPath();  
 if (isSquare) ctx.roundRect(-r, -r, r * 2, r * 2, isPostal ? 16 : 20);  
 else ctx.arc(0, 0, r, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.stroke();  
  
 if (isBrutal) drawBrutalSuit(ctx, r, true, c);  
 if (isBio) drawBiohazardVisor(r);  
 else if (isRoyal) {  
 ctx.save();  
 ctx.fillStyle = '#090b10';  
 ctx.strokeStyle = '#eab308';  
 ctx.lineWidth = 1.4;  
 ctx.beginPath();  
 ctx.roundRect(-15, 10, 30, 7, 3.5);  
 ctx.fill();  
 ctx.stroke();  
 ctx.fillStyle = '#facc15';  
 ctx.beginPath();  
 ctx.roundRect(-11, 12.2, 9, 2.5, 1.2);  
 ctx.roundRect(2, 12.2, 9, 2.5, 1.2);  
 ctx.fill();  
 ctx.restore();  
 }  
 else drawNightFace(c);  
  
 ctx.restore();  
  
 if (c.behavior === 'meditate') {  
 ctx.strokeStyle = 'rgba(255, 209, 102, 0.9)';  
 ctx.lineWidth = 2.2;  
 ctx.beginPath();  
 ctx.ellipse(0, -r - 9, 13, 3.8, 0, 0, Math.PI * 2);  
 ctx.stroke();  
 }  
  
 if (c.isIncomingParcel) {  
 ctx.save();  
 ctx.translate(r - 4, -r + 4);  
 ctx.fillStyle = '#f59e0b';  
 ctx.strokeStyle = '#ffffff';  
 ctx.lineWidth = 1.6;  
 ctx.beginPath();  
 ctx.arc(0, 0, 10, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.stroke();  
 ctx.fillStyle = '#ffffff';  
 ctx.font = '700 10px sans-serif';  
 ctx.textAlign = 'center';  
 ctx.textBaseline = 'middle';  
 ctx.fillText('✉', 0, 0.5);  
 ctx.restore();  
 }  
 drawBrutalExtras(ctx, c, r);  
 drawNewYearProps(c, r);  
 if (c.behavior === 'ponder') {  
 const labelText = (c.title && c.title.trim()) ? c.title.trim() : '...';  
 const boxW = 124;  
 const boxH = 26;  
 const boxX = -boxW * 0.5 + 6;  
 const boxY = -r - 45 + Math.sin(c.actionElapsed * 2.4) * 2;  
 ctx.fillStyle = 'rgba(26, 32, 48, 0.94)';  
 ctx.strokeStyle = accent;  
 ctx.lineWidth = 1.3;  
 ctx.beginPath();  
 ctx.roundRect(boxX, boxY, boxW, boxH, 13);  
 ctx.fill();  
 ctx.stroke();  
  
 ctx.font = '700 11px -apple-system, BlinkMacSystemFont, sans-serif';  
 ctx.fillStyle = '#f8fafc';  
 ctx.textAlign = 'center';  
 ctx.textBaseline = 'middle';  
 ctx.fillText(labelText, boxX + boxW * 0.5, boxY + boxH * 0.5 + 0.5);  
 }  
 ctx.restore();  
  
 if (c.domEl) {  
 const iconY = drawY - 5 * c.squashY;  
 c.domEl.style.transform = `translate3d(${drawX.toFixed(1)}px, ${iconY.toFixed(1)}px, 0) rotate(${c.spinAngle.toFixed(3)}rad) scale(${c.squashX.toFixed(3)}, ${c.squashY.toFixed(3)})`;  
 }  
 }  
  
 function drawNightFace(c) {  
 const eyeY = c.behavior === 'ponder' ? 11.5 : 14;  
 const lookX = (c.behavior === 'look_around' || c.behavior === 'flirt_wink') ? Math.sin(c.actionElapsed * 3.5) * 3 : 0;  
 const isHappy = ['hop', 'dance', 'flutter', 'ny_fireworks', 'hearts_shower', 'group_hug', 'sakura_vortex', 'crown'].includes(c.behavior);  
 const isSleep = ['sleep_zzz', 'meditate'].includes(c.behavior) || c.purrTimer > 0 || c.isBlinking;  
  
 ctx.fillStyle = '#eef2ff';  
 ctx.strokeStyle = '#eef2ff';  
 ctx.lineWidth = 1.6;  
 ctx.lineCap = 'round';  
  
 if (isSleep) {  
 ctx.beginPath();  
 ctx.arc(-8 + lookX, eyeY, 2.3, 0.1 * Math.PI, 0.9 * Math.PI);  
 ctx.stroke();  
 ctx.beginPath();  
 ctx.arc(8 + lookX, eyeY, 2.3, 0.1 * Math.PI, 0.9 * Math.PI);  
 ctx.stroke();  
 } else if (c.behavior === 'wink_grin' || c.behavior === 'flirt_wink' || c.behavior === 'gr_kiss_blow') {  
 ctx.beginPath();  
 ctx.arc(-8, eyeY, 1.9, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.beginPath();  
 ctx.moveTo(5.5, eyeY); ctx.lineTo(10.5, eyeY);  
 ctx.stroke();  
 } else if (isHappy) {  
 ctx.beginPath();  
 ctx.arc(-8 + lookX, eyeY + 1, 2.3, 1.1 * Math.PI, 1.9 * Math.PI);  
 ctx.stroke();  
 ctx.beginPath();  
 ctx.arc(8 + lookX, eyeY + 1, 2.3, 1.1 * Math.PI, 1.9 * Math.PI);  
 ctx.stroke();  
 } else {  
 ctx.beginPath();  
 ctx.arc(-8 + lookX, eyeY, 1.9, 0, Math.PI * 2);  
 ctx.arc(8 + lookX, eyeY, 1.9, 0, Math.PI * 2);  
 ctx.fill();  
 }  
  
 ctx.beginPath();  
 ctx.arc(lookX, eyeY + 1.2, 2.8, 0.15 * Math.PI, 0.85 * Math.PI);  
 ctx.stroke();  
  
 if (c.behavior === 'tongue_tease') {  
 ctx.fillStyle = '#f27999';  
 ctx.beginPath();  
 ctx.arc(lookX, eyeY + 4.2, 2.1, 0, Math.PI);  
 ctx.fill();  
 }  
  
 const blushAlpha = (c.purrTimer > 0 || c.behavior === 'purr_blush' || c.behavior === 'flirt_wink') ? 0.65 : 0.42;  
 ctx.fillStyle = `rgba(238, 138, 182, ${blushAlpha})`;  
 ctx.beginPath();  
 ctx.ellipse(-12 + lookX, eyeY + 1.8, 2.8, 1.6, 0, 0, Math.PI * 2);  
 ctx.ellipse(12 + lookX, eyeY + 1.8, 2.8, 1.6, 0, 0, Math.PI * 2);  
 ctx.fill();  
 }  
  
 function drawNewYearProps(c, r) {  
 if (c.behavior === 'ny_sledding') {  
 ctx.save();  
 ctx.strokeStyle = '#d49a6a';  
 ctx.lineWidth = 2.6;  
 ctx.lineCap = 'round';  
 ctx.beginPath();  
 ctx.moveTo(-22, r + 5); ctx.lineTo(22, r + 5);  
 ctx.quadraticCurveTo(28, r + 5, 27, r - 2);  
 ctx.stroke();  
 ctx.restore();  
 } else if (c.behavior === 'ny_candycane') {  
 ctx.save();  
 ctx.translate(c.facing * (r + 7), 4);  
 ctx.rotate(Math.sin(c.actionElapsed * 6) * 0.35);  
 ctx.strokeStyle = '#ffffff';  
 ctx.lineWidth = 4;  
 ctx.lineCap = 'round';  
 ctx.beginPath();  
 ctx.moveTo(0, 12); ctx.lineTo(0, -8); ctx.arc(4, -8, 4, Math.PI, 0);  
 ctx.stroke();  
 ctx.strokeStyle = '#f26b84';  
 ctx.setLineDash([3, 3]);  
 ctx.stroke();  
 ctx.setLineDash([]);  
 ctx.restore();  
 } else if (c.behavior === 'ny_sparkler') {  
 ctx.save();  
 ctx.strokeStyle = '#a0aec0';  
 ctx.lineWidth = 2;  
 ctx.beginPath();  
 ctx.moveTo(c.facing * (r - 2), 4);  
 ctx.lineTo(c.facing * 26, -16 + Math.sin(c.actionElapsed * 8) * 5);  
 ctx.stroke();  
 ctx.restore();  
 }  
 }  
  
 let activePointerId = null;  
 let draggedCreature = null;  
 let startPointerX = 0;  
 let startPointerY = 0;  
 let lastMoveX = 0;  
 let lastMoveY = 0;  
 let moveDistance = 0;  
 let rubScore = 0;  
 let isEdgeSwiping = false;  
 const edgeSwipeIndicator = document.getElementById('edgeSwipeIndicator');  
  
 function clearAnyTextSelection() {  
 try {  
 const sel = window.getSelection && window.getSelection();  
 if (sel && sel.removeAllRanges) sel.removeAllRanges();  
 } catch (e) {}  
 }  
  
 canvas.addEventListener('pointerdown', (e) => {  
 clearAnyTextSelection();  
 if (activePointerId !== null) return;  
 activePointerId = e.pointerId;  
 const rect = canvas.getBoundingClientRect();  
 const px = e.clientX - rect.left;  
 const py = e.clientY - rect.top;  
  
 startPointerX = px;  
 startPointerY = py;  
 lastMoveX = px;  
 lastMoveY = py;  
 moveDistance = 0;  
 rubScore = 0;  
 dropTargetId = null;  
 isEdgeSwiping = false;  
  
 if (floatingGiftBox && Math.hypot(floatingGiftBox.x - px, floatingGiftBox.y - py) < 42) {  
 activePointerId = null;  
 claimFloatingGift();  
 return;  
 }  
  
 let hit = null;  
 let bestDist = 48;  
 for (let i = creatures.length - 1; i >= 0; i--) {  
 const d = Math.hypot(creatures[i].x - px, creatures[i].y - py);  
 if (d < bestDist) {  
 bestDist = d;  
 hit = creatures[i];  
 }  
 }  
  
 if (hit) {  
 draggedCreature = hit;  
 hit.isDragging = true;  
 hit.squashX = 1.12;  
 hit.squashY = 0.9;  
 } else if (px < 140 && state.mode === 'day' && dayPath.length > 0) {  
 isEdgeSwiping = true;  
 } else {  
 ripples.push({ x: px, y: py, r: 8, alpha: 0.7 });  
 playAsmrSound('tap');  
 }  
 });  
  
 // Блокируем системный свайп закрытия вкладки в Яндекс Браузере / Safari при касании левой зоны холста  
 canvas.addEventListener('touchstart', (e) => {  
 if (e.touches && e.touches.length === 1) {  
 const tx = e.touches[0].clientX;  
 if (tx < 65) e.preventDefault();  
 }  
 }, { passive: false });  
  
 canvas.addEventListener('touchmove', (e) => {  
 if (isEdgeSwiping || draggedCreature) {  
 e.preventDefault();  
 }  
 }, { passive: false });  
  
 canvas.addEventListener('pointermove', (e) => {  
 if (e.pointerId !== activePointerId) return;  
 if (!draggedCreature) {  
 const rect = canvas.getBoundingClientRect();  
 const px = e.clientX - rect.left;  
 const py = e.clientY - rect.top;  
 const dx = px - startPointerX;  
 const dy = Math.abs(py - startPointerY);  
 if (Math.abs(dx) > 36 && dy < 90) {  
 if (dx < -36 && state.mode === 'day' && dayPath.length > 0) {  
 isEdgeSwiping = true;  
 if (edgeSwipeIndicator) edgeSwipeIndicator.classList.add('visible');  
 } else if (dx > 42) {  
 if (edgeSwipeIndicator) edgeSwipeIndicator.classList.remove('visible');  
 }  
 }  
 return;  
 }  
 const rect = canvas.getBoundingClientRect();  
 const px = e.clientX - rect.left;  
 const py = e.clientY - rect.top;  
  
 const stepDist = Math.hypot(px - lastMoveX, py - lastMoveY);  
 moveDistance += stepDist;  
 lastMoveX = px;  
 lastMoveY = py;  
  
 const distFromCenter = Math.hypot(px - draggedCreature.x, py - draggedCreature.y);  
 if (distFromCenter < 38 && moveDistance < 90) {  
 rubScore += stepDist;  
 if (rubScore > 42) {  
 rubScore = 0;  
 draggedCreature.purrTimer = 1.8;  
 draggedCreature.squashX = 1.14;  
 draggedCreature.squashY = 0.88;  
 if (state.mode === 'day') {  
 const th = findThoughtById(getActiveDaySpace().thoughts, draggedCreature.id);  
 if (th) { touchThought(th); saveState(); }  
 }  
 playAsmrSound('purr');  
 }  
 } else {  
 draggedCreature.x = Math.max(58, Math.min(width - 58, px));  
 draggedCreature.y = Math.max(115, Math.min(height - 115, py));  
  
 dropTargetId = null;  
 if (state.mode === 'day') {  
 for (const other of creatures) {  
 if (other.id !== draggedCreature.id && Math.hypot(other.x - draggedCreature.x, other.y - draggedCreature.y) < 46) {  
 dropTargetId = other.id;  
 break;  
 }  
 }  
 }  
 }  
 });  
  
 function endPointer(e) {  
 if (e.pointerId !== activePointerId) return;  
 if (edgeSwipeIndicator) edgeSwipeIndicator.classList.remove('visible');  
 if (isEdgeSwiping) {  
 isEdgeSwiping = false;  
 activePointerId = null;  
 if (state.mode === 'day' && dayPath.length > 0) {  
 dayPath.pop();  
 playAsmrSound('tap');  
 applyVisualTheme();  
 renderTopHeader();  
 syncCreaturesWithState();  
 showToast(state.lang === 'en' ? 'Returned to upper level' : 'Возврат на уровень выше');  
 }  
 return;  
 }  
 if (!draggedCreature && activePointerId !== null) {  
 const rect = canvas.getBoundingClientRect();  
 const endX = (e.clientX || 0) - rect.left;  
 const endY = (e.clientY || 0) - rect.top;  
 const totalDx = endX - startPointerX;  
 const totalDy = Math.abs(endY - startPointerY);  
 if (totalDx > 52 && totalDy < 95 && moveDistance > 55) {  
 activePointerId = null;  
 if (state.mode === 'day') {  
 dayPath = [];  
 const idx = state.day.spaces.findIndex((s) => s.id === state.day.activeSpaceId);  
 const nextSp = state.day.spaces[(idx + 1) % state.day.spaces.length];  
 if (nextSp) {  
 state.day.activeSpaceId = nextSp.id;  
 saveState();  
 playAsmrSound('tap');  
 applyVisualTheme();  
 renderTopHeader();  
 syncCreaturesWithState();  
 showToast(`Мир: ${nextSp.name} →`);  
 }  
 } else {  
 const idx = state.night.worlds.findIndex((w) => w.id === state.night.activeWorldId);  
 const nextW = state.night.worlds[(idx + 1) % state.night.worlds.length];  
 if (nextW) {  
 state.night.activeWorldId = nextW.id;  
 saveState();  
 playAsmrSound('tap');  
 applyVisualTheme();  
 renderTopHeader();  
 syncCreaturesWithState();  
 showToast(`Мир: «${nextW.habit}» →`);  
 }  
 }  
 return;  
 }  
 }  
 if (draggedCreature) {  
 const c = draggedCreature;  
 c.isDragging = false;  
 draggedCreature = null;  
  
 if (state.mode === 'day' && dropTargetId && moveDistance >= 14) {  
 const targetId = dropTargetId;  
 dropTargetId = null;  
 const space = getActiveDaySpace();  
 const movingThought = findThoughtById(space.thoughts, c.id);  
 const targetThought = findThoughtById(space.thoughts, targetId);  
 if (movingThought && targetThought && movingThought.id !== targetThought.id) {  
 removeThoughtById(space.thoughts, movingThought.id);  
 if (!Array.isArray(targetThought.children)) targetThought.children = [];  
 targetThought.children.push(movingThought);  
 touchThought(targetThought);  
 saveState();  
 spawnSmokePuff(c.x, c.y, 8);  
 playAsmrSound('spawn');  
 syncCreaturesWithState();  
 showToast(`Перенесено в «${targetThought.title}» ✦`);  
 }  
 } else if (moveDistance < 10) {  
 dropTargetId = null;  
 playAsmrSound('tap');  
 if (state.mode === 'day') openThoughtViewModal(c.id);  
 else openImpViewModal(c.id);  
 } else {  
 dropTargetId = null;  
 }  
 }  
 activePointerId = null;  
 }  
  
 canvas.addEventListener('pointerup', endPointer);  
 canvas.addEventListener('pointercancel', endPointer);  
  
 // Синхронизация темы и нижнего бордюра iOS  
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
  
 function applyVisualTheme() {  
 const isNight = state.mode === 'night';  
 let theme = getCurrentWorldTheme();  
 if (theme && theme.startsWith('folk_')) { theme = isNight ? 'midnight' : 'morning'; setCurrentWorldTheme(theme); }  
 document.body.setAttribute('data-mode', state.mode);  
 document.body.setAttribute('data-theme', theme);  
  
 document.getElementById('sunIconSvg').style.display = isNight ? 'none' : 'block';  
 document.getElementById('moonIconSvg').style.display = isNight ? 'block' : 'none';  
  
 const edgeColors = {  
 day: {  
 morning: '#d6dfec',  
 golden: '#e5d8c0',  
 rose: '#e6cfd9',  
 frost_ny: '#c5daf0',  
 brutal_steel: '#bcc6d4',  
 lawn_day: '#bfe0b8',  
 girls_sakura: '#f4c8de',  
 postal_day: '#d2c6b4',  
 biohazard_day: '#171b16'  
 },  
 night: {  
 midnight: '#090b10',  
 graphite: '#0c0b0a',  
 plum: '#0e080c',  
 pine_ny: '#060f14',  
 brutal_obsidian: '#07090c',  
 lawn_night: '#060f0c',  
 girls_velvet: '#11070e',  
 postal_night: '#080c12',  
 biohazard_night: '#040504'  
 }  
 };  
 const edgeColor = (edgeColors[state.mode] && edgeColors[state.mode][theme]) || (isNight ? '#090b10' : '#d6dfec');  
 document.documentElement.style.backgroundColor = edgeColor;  
 document.body.style.backgroundColor = edgeColor;  
 const metaTheme = document.getElementById('metaThemeColor');  
 if (metaTheme) metaTheme.setAttribute('content', edgeColor);  
 }  
  
 function renderTopHeader() {  
 const strip = document.getElementById('spacesStrip');  
 const prefixEl = document.getElementById('worldPrefix');  
 const titleEl = document.getElementById('worldTitleText');  
 const badgeEl = document.getElementById('worldCountBadge');  
 const pencilEl = document.getElementById('worldEditPencil');  
 strip.innerHTML = '';  
  
 if (state.mode === 'day') {  
 prefixEl.style.display = 'none';  
 badgeEl.style.display = 'none';  
 pencilEl.style.display = 'none';  
  
 if (dayPath.length > 0) {  
 const backBtn = document.createElement('button');  
 backBtn.type = 'button';  
 backBtn.className = 'glass-circle-btn';  
 backBtn.innerHTML = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>';  
 backBtn.addEventListener('click', () => {  
 dayPath.pop();  
 playAsmrSound('tap');  
 applyVisualTheme();  
 renderTopHeader();  
 syncCreaturesWithState();  
 });  
 strip.appendChild(backBtn);  
  
 const currentId = dayPath[dayPath.length - 1];  
 const th = findThoughtById(getActiveDaySpace().thoughts, currentId);  
 titleEl.textContent = (th && th.title) ? th.title : 'Внутренний мир';  
 } else {  
 const sp = getActiveDaySpace();  
 const sharedBadgeEl = document.getElementById('worldSharedBadge');  
 if (sharedBadgeEl) {  
 if (sp.sharedWithName) {  
 sharedBadgeEl.style.display = 'inline-flex';  
 sharedBadgeEl.textContent = `👥 ${sp.sharedWithName}`;  
 } else {  
 sharedBadgeEl.style.display = 'none';  
 }  
 }  
  
 state.day.spaces.forEach((item, index) => {  
 const pill = document.createElement('button');  
 pill.type = 'button';  
 const isShared = !!item.sharedWithName;  
 pill.className = 'space-pill' + (item.id === sp.id ? ' active' : '') + (isShared ? ' shared-pill' : '');  
 pill.textContent = isShared ? `${index + 1}👥` : String(index + 1);  
 pill.addEventListener('click', () => {  
 state.day.activeSpaceId = item.id;  
 dayPath = [];  
 saveState();  
 playAsmrSound('tap');  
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
 const num = state.day.spaces.length + 1;  
 const newSp = { id: `space_${Date.now()}`, name: `Пространство ${num}`, theme: state.day.theme || 'morning', thoughts: [] };  
 state.day.spaces.push(newSp);  
 state.day.activeSpaceId = newSp.id;  
 dayPath = [];  
 saveState();  
 playAsmrSound('spawn');  
 applyVisualTheme();  
 renderTopHeader();  
 syncCreaturesWithState();  
 });  
 strip.appendChild(addPill);  
  
 titleEl.textContent = sp.name;  
 requestAnimationFrame(() => {  
 const act = strip.querySelector('.space-pill.active');  
 if (act && act.scrollIntoView) act.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });  
 });  
 }  
 } else {  
 const sharedBadgeEl = document.getElementById('worldSharedBadge');  
 if (sharedBadgeEl) sharedBadgeEl.style.display = 'none';  
 const w = getActiveNightWorld();  
 prefixEl.style.display = 'inline';  
 badgeEl.style.display = 'inline-block';  
 pencilEl.style.display = 'inline-flex';  
 badgeEl.textContent = String(w.imps.length);  
 titleEl.textContent = w.habit;  
  
 state.night.worlds.forEach((item, index) => {  
 const pill = document.createElement('button');  
 pill.type = 'button';  
 pill.className = 'space-pill' + (item.id === w.id ? ' active' : '');  
 pill.textContent = String(index + 1);  
 pill.addEventListener('click', () => {  
 state.night.activeWorldId = item.id;  
 saveState();  
 playAsmrSound('tap');  
 applyVisualTheme();  
 renderTopHeader();  
 syncCreaturesWithState();  
 trySpawnTimedGift(false);  
 });  
 strip.appendChild(pill);  
 });  
  
 const addNightPill = document.createElement('button');  
 addNightPill.type = 'button';  
 addNightPill.className = 'space-pill';  
 addNightPill.textContent = '+';  
 addNightPill.addEventListener('click', () => openNightWorldModal('create'));  
 strip.appendChild(addNightPill);  
 requestAnimationFrame(() => {  
 const act = strip.querySelector('.space-pill.active');  
 if (act && act.scrollIntoView) act.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });  
 });  
 }  
 }  
  
 document.getElementById('worldCloudPill')?.addEventListener('click', () => {  
 if (state.mode === 'night') openNightWorldModal('rename');  
 else openRenameDayModal();  
 });  
  
 document.getElementById('modeToggleBtn')?.addEventListener('click', () => {  
 state.mode = state.mode === 'day' ? 'night' : 'day';  
 saveState();  
 playAsmrSound('tap');  
 if (isLawnActive()) resetLawnEcosystem();  
 applyLanguageUI();  
 applyVisualTheme();  
 renderTopHeader();  
 syncCreaturesWithState();  
 trySpawnTimedGift(false);  
  
 if (state.mode === 'night') {  
 try {  
 if (!localStorage.getItem(ONBOARD_NIGHT_KEY)) {  
 openOnboarding('night');  
 }  
 } catch (e) {}  
 }  
 });  
  
 document.getElementById('mainPlusBtn')?.addEventListener('click', () => {  
 if (state.mode === 'day') {  
 openThoughtFormModal('create');  
 } else {  
 const sharedBadgeEl = document.getElementById('worldSharedBadge');  
 if (sharedBadgeEl) sharedBadgeEl.style.display = 'none';  
 const w = getActiveNightWorld();  
 const imp = makeRandomImpData();  
 w.imps.push(imp);  
 state.night.historyLog.push({  
 id: imp.id,  
 worldId: w.id,  
 habit: w.habit,  
 stickerId: imp.stickerId,  
 tint: imp.tint,  
 packLabel: imp.packLabel || '',  
 dateKey: getLocalDateKey(imp.createdAt),  
 createdAt: imp.createdAt  
 });  
 saveState();  
 playAsmrSound('spawn');  
 renderTopHeader();  
 syncCreaturesWithState(imp.id);  
 }  
 });  
  
 const thoughtFormModal = document.getElementById('thoughtFormModal');  
 const customEmojiInput = document.getElementById('customEmojiInput');  
 const thoughtTitleInput = document.getElementById('thoughtTitleInput');  
 const thoughtNoteInput = document.getElementById('thoughtNoteInput');  
 let selectedCatId = 'nature';  
 let selectedStickerId = 'd_sprout';  
 let selectedAuraId = 'none';  
 let editingThoughtId = null;  
 let wardrobeTargetMode = 'day';  
  
 let initialEquippedAuraId = 'none';  
 const wardrobeModal = document.getElementById('wardrobeModal');  
  
 function openWardrobeModal(mode) {  
 wardrobeTargetMode = mode || 'day';  
 const grid = document.getElementById('wardrobeGrid');  
 grid.innerHTML = '';  
 const isEn = state.lang === 'en';  
 GIFT_ITEMS.filter((it) => isGiftItemUnlockedByPack(it)).forEach((item) => {  
 const qty = getGiftCount(item.id);  
 const isCurrentlyEquipped = (item.id !== 'none' && item.id === initialEquippedAuraId);  
 const available = item.id === 'none' || qty > 0 || isCurrentlyEquipped;  
  
 const card = document.createElement('div');  
 card.className = 'wardrobe-item-card' + (selectedAuraId === item.id ? ' active' : '') + (!available ? ' locked' : '');  
 const title = isEn ? item.nameEn : item.nameRu;  
 let badgeHtml = '';  
 if (item.id !== 'none') {  
 if (isCurrentlyEquipped && qty > 0) {  
 badgeHtml = `<div style="font-size:11px;font-weight:800;color:var(--accent-color);margin-top:3px;">${isEn ? `Equipped • +${qty} left` : `Надето • в запасе: ${qty} шт.`}</div>`;  
 } else if (isCurrentlyEquipped) {  
 badgeHtml = `<div style="font-size:11px;font-weight:800;color:var(--accent-color);margin-top:3px;">${isEn ? 'Equipped (1)' : 'Надето сейчас'}</div>`;  
 } else if (qty > 0) {  
 badgeHtml = `<div style="font-size:11px;font-weight:800;color:var(--accent-color);margin-top:3px;">${isEn ? `In stock: ${qty}` : `В наличии: ${qty} шт.`}</div>`;  
 } else {  
 badgeHtml = `<div style="font-size:11px;color:var(--text-muted);margin-top:3px;">${isEn ? '0 left • Drops in 🎁' : '0 шт. • Выпадает в 🎁'}</div>`;  
 }  
 }  
 const desc = available ? (isEn ? item.descEn : item.descRu) : (isEn ? 'Single-use gift item' : 'Одноразовый подарок');  
 card.innerHTML = `<div style="font-size:22px;margin-bottom:4px;">${available ? item.icon : '🔒'}</div><div style="font-size:13px;font-weight:800;margin-bottom:2px;">${title}</div><div style="font-size:11px;color:var(--text-muted);">${desc}</div>${badgeHtml}`;  
 card.addEventListener('click', () => {  
 if (!available) {  
 showToast(isEn ? '0 in stock — catch a gift 🎁 on screen' : 'Закончились — поймайте подарок 🎁 на экране');  
 return;  
 }  
 selectedAuraId = item.id;  
 openWardrobeModal(wardrobeTargetMode);  
 playAsmrSound('tap');  
 });  
 grid.appendChild(card);  
 });  
 wardrobeModal.classList.add('open');  
 }  
  
 function consumeAuraIfChanged(newAuraId) {  
 if (!newAuraId || newAuraId === 'none') return;  
 if (newAuraId === initialEquippedAuraId) return; // Уже надето на это существо, повторно не списываем  
 const curQty = getGiftCount(newAuraId);  
 if (curQty > 0) {  
 state.gifts.inventory[newAuraId] = curQty - 1;  
 }  
 }  
  
 document.getElementById('closeWardrobeModal')?.addEventListener('click', () => wardrobeModal.classList.remove('open'));  
 document.getElementById('saveWardrobeBtn')?.addEventListener('click', () => {  
 if (wardrobeTargetMode === 'night' && viewingImpId) {  
 const imp = getActiveNightWorld().imps.find((it) => it.id === viewingImpId);  
 if (imp) {  
 consumeAuraIfChanged(selectedAuraId);  
 imp.aura = selectedAuraId;  
 initialEquippedAuraId = selectedAuraId;  
 saveState();  
 syncCreaturesWithState();  
 if (selectedAuraId !== 'none') {  
 showToast(state.lang === 'en' ? 'Effect applied (1 consumed)' : 'Эффект надет (списана 1 шт.)');  
 }  
 }  
 }  
 wardrobeModal.classList.remove('open');  
 playAsmrSound('tap');  
 });  
 document.getElementById('openThoughtWardrobeBtn')?.addEventListener('click', () => {  
 triggerFirstButtonOnboarding('wardrobe', () => openWardrobeModal('day'));  
 });  
 document.getElementById('openImpWardrobeBtn')?.addEventListener('click', () => {  
 if (!viewingImpId) return;  
 triggerFirstButtonOnboarding('wardrobe', () => {  
 const imp = getActiveNightWorld().imps.find((it) => it.id === viewingImpId);  
 selectedAuraId = (imp && imp.aura) || 'none';  
 initialEquippedAuraId = selectedAuraId;  
 openWardrobeModal('night');  
 });  
 });  
  
 function renderDayStickerPicker() {  
 const tabsEl = document.getElementById('dayCatTabs');  
 const gridEl = document.getElementById('dayStickerGrid');  
 tabsEl.innerHTML = '';  
 gridEl.innerHTML = '';  
  
 const cats = getAvailableDayCategories();  
 if (!cats.some((c) => c.id === selectedCatId)) selectedCatId = cats[0].id;  
  
 cats.forEach((cat) => {  
 const tab = document.createElement('button');  
 tab.type = 'button';  
 tab.className = 'cat-tab' + (cat.id === selectedCatId ? ' active' : '');  
 tab.textContent = cat.label;  
 tab.addEventListener('click', () => {  
 selectedCatId = cat.id;  
 renderDayStickerPicker();  
 });  
 tabsEl.appendChild(tab);  
 });  
  
 const currentCat = cats.find((c) => c.id === selectedCatId) || cats[0];  
 currentCat.stickers.forEach((st) => {  
 const cell = document.createElement('button');  
 cell.type = 'button';  
 const isSelected = !customEmojiInput.value.trim() && st.id === selectedStickerId;  
 cell.className = 'sticker-cell' + (isSelected ? ' selected' : '');  
 cell.innerHTML = st.svg;  
 cell.addEventListener('click', () => {  
 selectedStickerId = st.id;  
 customEmojiInput.value = '';  
 renderDayStickerPicker();  
 });  
 gridEl.appendChild(cell);  
 });  
 }  
  
 customEmojiInput.addEventListener('input', renderDayStickerPicker);  
  
 function openThoughtFormModal(mode, targetId) {  
 editingThoughtId = mode === 'edit' ? targetId : null;  
 const cats = getAvailableDayCategories();  
 if (mode === 'edit' && targetId) {  
 const th = findThoughtById(getActiveDaySpace().thoughts, targetId);  
 if (!th) return;  
 touchThought(th);  
 document.getElementById('thoughtFormHeading').textContent = 'Изменить мысль';  
 document.getElementById('saveThoughtBtn').textContent = 'Сохранить';  
 thoughtTitleInput.value = th.title || '';  
 thoughtNoteInput.value = th.note || '';  
 customEmojiInput.value = th.emoji || '';  
 selectedStickerId = th.stickerId || ALL_DAY_STICKERS[0].id;  
 selectedAuraId = th.aura || 'none';  
 initialEquippedAuraId = selectedAuraId;  
 selectedCatId = cats[0].id;  
 cats.forEach((c) => {  
 if (c.stickers.some((s) => s.id === selectedStickerId)) selectedCatId = c.id;  
 });  
 } else {  
 document.getElementById('thoughtFormHeading').textContent = 'Новая мысль';  
 document.getElementById('saveThoughtBtn').textContent = 'Поселить в тумане';  
 thoughtTitleInput.value = '';  
 thoughtNoteInput.value = '';  
 customEmojiInput.value = '';  
 selectedCatId = cats[0].id;  
 selectedStickerId = cats[0].stickers[0].id;  
 selectedAuraId = 'none';  
 initialEquippedAuraId = 'none';  
 }  
 renderDayStickerPicker();  
 thoughtFormModal.classList.add('open');  
 }  
  
 document.getElementById('closeThoughtFormModal')?.addEventListener('click', () => thoughtFormModal.classList.remove('open'));  
 thoughtFormModal.addEventListener('click', (e) => { if (e.target === thoughtFormModal) thoughtFormModal.classList.remove('open'); });  
  
 document.getElementById('saveThoughtBtn')?.addEventListener('click', () => {  
 const title = thoughtTitleInput.value.trim() || 'Тихая мысль';  
 const note = thoughtNoteInput.value.trim();  
 const emoji = customEmojiInput.value.trim();  
 const now = Date.now();  
  
 if (editingThoughtId) {  
 const th = findThoughtById(getActiveDaySpace().thoughts, editingThoughtId);  
 if (th) {  
 th.title = title;  
 th.note = note;  
 th.emoji = emoji;  
 consumeAuraIfChanged(selectedAuraId);  
 th.stickerId = selectedStickerId;  
 th.aura = selectedAuraId;  
 initialEquippedAuraId = selectedAuraId;  
 touchThought(th);  
 }  
 saveState();  
 thoughtFormModal.classList.remove('open');  
 playAsmrSound('tap');  
 updateFriendsBadge();  
 renderTopHeader();  
 syncCreaturesWithState();  
 } else {  
 const newThought = {  
 id: `th_${now}_${Math.random().toString(36).slice(2, 6)}`,  
 stickerId: selectedStickerId,  
 aura: selectedAuraId,  
 emoji,  
 title,  
 note,  
 createdAt: now,  
 lastInteractedAt: now,  
 children: []  
 };  
 consumeAuraIfChanged(selectedAuraId);  
 getCurrentDayThoughtList().push(newThought);  
 saveState();  
 thoughtFormModal.classList.remove('open');  
 playAsmrSound('spawn');  
 syncCreaturesWithState(newThought.id);  
 }  
 });  
  
 const thoughtViewModal = document.getElementById('thoughtViewModal');  
 const dissolveThoughtBtn = document.getElementById('dissolveThoughtBtn');  
 let viewingThoughtId = null;  
 let confirmDissolveThought = false;  
 let confirmThoughtTimer = null;  
  
 function resetThoughtDeleteConfirm() {  
 confirmDissolveThought = false;  
 clearTimeout(confirmThoughtTimer);  
 dissolveThoughtBtn.textContent = 'Развеять';  
 dissolveThoughtBtn.classList.remove('confirming');  
 }  
  
 function openThoughtViewModal(id) {  
 const th = findThoughtById(getActiveDaySpace().thoughts, id);  
 if (!th) return;  
 const prevAge = getThoughtAgeStage(th);  
 touchThought(th);  
 saveState();  
  
 viewingThoughtId = th.id;  
 resetThoughtDeleteConfirm();  
 renderAnyIconToElement(document.getElementById('viewThoughtIcon'), th);  
 document.getElementById('viewThoughtTitle').textContent = th.title || 'Без названия';  
  
 const ageEl = document.getElementById('viewThoughtAge');  
 if (prevAge >= 2) {  
 ageEl.textContent = 'Мудрая мысль • скучала с бородкой';  
 ageEl.style.display = 'inline-block';  
 } else if (prevAge === 1) {  
 ageEl.textContent = 'Отрастила усики без внимания';  
 ageEl.style.display = 'inline-block';  
 } else {  
 ageEl.style.display = 'none';  
 }  
  
 const noteEl = document.getElementById('viewThoughtNote');  
 const acceptParcelBtn = document.getElementById('acceptParcelThoughtBtn');  
 const normalActionsRow = document.getElementById('thoughtNormalActionsRow');  
 noteEl.classList.remove('blurred-secret');  
  
 if (th.isIncomingParcel) {  
 ageEl.textContent = `📮 Почта от: ${th.parcelFromName || 'Друга'}`;  
 ageEl.style.display = 'inline-block';  
 if (th.note && th.note.trim()) {  
 noteEl.classList.add('blurred-secret');  
 noteEl.innerHTML = `<div class="blurred-secret-text">${th.note.trim().replace(/</g, '&lt;')}</div><div class="secret-lock-overlay">🔒 Поселите мысль, чтобы открыть текст</div>`;  
 noteEl.style.display = 'block';  
 } else {  
 noteEl.innerHTML = `<div style="font-size:12.5px;color:var(--text-muted);text-align:center;">🔒 Скрытая посылка от друга. Поселите её у себя!</div>`;  
 noteEl.style.display = 'block';  
 }  
 if (acceptParcelBtn) acceptParcelBtn.style.display = 'block';  
 if (normalActionsRow) normalActionsRow.style.display = 'none';  
 } else {  
 if (th.note && th.note.trim()) {  
 noteEl.textContent = th.note.trim();  
 noteEl.style.display = 'block';  
 } else {  
 noteEl.style.display = 'none';  
 }  
 if (acceptParcelBtn) acceptParcelBtn.style.display = 'none';  
 if (normalActionsRow) normalActionsRow.style.display = 'grid';  
 }  
 thoughtViewModal.classList.add('open');  
 }  
  
 document.getElementById('acceptParcelThoughtBtn')?.addEventListener('click', () => {  
 if (!viewingThoughtId) return;  
 const th = findThoughtById(getActiveDaySpace().thoughts, viewingThoughtId);  
 if (!th) return;  
 th.isIncomingParcel = false;  
 th.note = (th.note ? th.note + '\n\n' : '') + `Отправлено: ${th.parcelFromName || 'Друг'}`;  
 touchThought(th);  
 saveState();  
 playAsmrSound('spawn');  
 syncCreaturesWithState();  
 openThoughtViewModal(th.id);  
 showToast('Мысль поселена и раскрыта ✦');  
 });  
  
 document.getElementById('closeThoughtViewModal')?.addEventListener('click', () => thoughtViewModal.classList.remove('open'));  
 thoughtViewModal.addEventListener('click', (e) => { if (e.target === thoughtViewModal) thoughtViewModal.classList.remove('open'); });  
  
 document.getElementById('enterWorldBtn')?.addEventListener('click', () => {  
 if (!viewingThoughtId) return;  
 dayPath.push(viewingThoughtId);  
 thoughtViewModal.classList.remove('open');  
 playAsmrSound('tap');  
 applyLanguageUI();  
 applyVisualTheme();  
 renderTopHeader();  
 syncCreaturesWithState();  
 trySpawnTimedGift(false);  
 trySpawnTimedGift(false);  
 });  
  
 document.getElementById('editThoughtBtn')?.addEventListener('click', () => {  
 if (!viewingThoughtId) return;  
 const id = viewingThoughtId;  
 thoughtViewModal.classList.remove('open');  
 openThoughtFormModal('edit', id);  
 });  
  
 dissolveThoughtBtn.addEventListener('click', () => {  
 if (!viewingThoughtId) return;  
 if (!confirmDissolveThought) {  
 confirmDissolveThought = true;  
 dissolveThoughtBtn.textContent = 'Точно?';  
 dissolveThoughtBtn.classList.add('confirming');  
 clearTimeout(confirmThoughtTimer);  
 confirmThoughtTimer = setTimeout(resetThoughtDeleteConfirm, 3000);  
 return;  
 }  
 const space = getActiveDaySpace();  
 const th = findThoughtById(space.thoughts, viewingThoughtId);  
 if (th) {  
 lastDeletedBackup = {  
 mode: 'day',  
 spaceId: space.id,  
 path: [...dayPath],  
 item: JSON.parse(JSON.stringify(th))  
 };  
 }  
 const c = creatures.find((item) => item.id === viewingThoughtId);  
 if (c) spawnSmokePuff(c.x, c.y, 10);  
 removeThoughtById(space.thoughts, viewingThoughtId);  
 saveState();  
 thoughtViewModal.classList.remove('open');  
 playAsmrSound('dissolve');  
 syncCreaturesWithState();  
 showToast('Мысль развеяна', true);  
 });  
  
 const nightWorldModal = document.getElementById('nightWorldModal');  
 const nightHabitInput = document.getElementById('nightHabitInput');  
 let nightModalMode = 'create';  
  
 function renderNightHabitChips() {  
 const wrap = document.getElementById('nightHabitChips');  
 let base = ['тревожусь', 'откладываю дела', 'трачу импульсивно', 'залипаю в телефон', 'ем сладкое на стрессе'];  
 if (isBrutalActive()) {  
 base = ['прокрастинирую', 'не выспался', 'залипаю в новости', 'переработал', 'сорвался с режима', ...base];  
 }  
 if (isGirlsActive()) {  
 base = ['покупаю лишнюю косметику', 'переживаю по пустякам', 'поздно ложусь спать', 'ем десерты на стрессе', ...base];  
 }  
 wrap.innerHTML = base.map((h) => `<span class="habit-chip" data-habit="${h}">${h}</span>`).join('');  
 wrap.querySelectorAll('.habit-chip').forEach((chip) => {  
 chip.addEventListener('click', () => {  
 nightHabitInput.value = chip.getAttribute('data-habit') || '';  
 });  
 });  
 }  
  
 function openNightWorldModal(mode = 'create') {  
 nightModalMode = mode;  
 renderNightHabitChips();  
 if (nightModalMode === 'rename') {  
 document.getElementById('nightWorldModalTitle').textContent = 'Изменить привычку';  
 nightHabitInput.value = getActiveNightWorld().habit;  
 } else {  
 document.getElementById('nightWorldModalTitle').textContent = 'Новый мир привычки';  
 nightHabitInput.value = '';  
 }  
 nightWorldModal.classList.add('open');  
 }  
  
 document.getElementById('closeNightWorldModal')?.addEventListener('click', () => nightWorldModal.classList.remove('open'));  
 nightWorldModal.addEventListener('click', (e) => { if (e.target === nightWorldModal) nightWorldModal.classList.remove('open'); });  
  
 document.getElementById('saveNightWorldBtn')?.addEventListener('click', () => {  
 const habit = nightHabitInput.value.trim() || 'тревожусь';  
 if (nightModalMode === 'rename') {  
 getActiveNightWorld().habit = habit;  
 } else {  
 const nw = { id: `nworld_${Date.now()}`, habit, imps: [] };  
 state.night.worlds.push(nw);  
 state.night.activeWorldId = nw.id;  
 }  
 saveState();  
 nightWorldModal.classList.remove('open');  
 playAsmrSound('spawn');  
 renderTopHeader();  
 syncCreaturesWithState();  
 });  
  
 const impViewModal = document.getElementById('impViewModal');  
 const dissolveImpBtn = document.getElementById('dissolveImpBtn');  
 let viewingImpId = null;  
 let confirmDissolveImp = false;  
 let confirmImpTimer = null;  
  
 function resetImpDeleteConfirm() {  
 confirmDissolveImp = false;  
 clearTimeout(confirmImpTimer);  
 dissolveImpBtn.textContent = 'Развеять';  
 dissolveImpBtn.classList.remove('confirming');  
 }  
  
 function openImpViewModal(impId) {  
 const imp = getActiveNightWorld().imps.find((item) => item.id === impId);  
 if (!imp) return;  
 viewingImpId = imp.id;  
 resetImpDeleteConfirm();  
 renderAnyIconToElement(document.getElementById('viewImpIcon'), imp);  
 const acceptImpBtn = document.getElementById('acceptParcelImpBtn');  
 const impNormalRow = document.getElementById('impNormalActionsRow');  
 if (imp.isIncomingParcel) {  
 document.getElementById('viewImpTime').textContent = `😈 Посылка от: ${imp.parcelFromName || 'Друга'} • «${imp.parcelHabit || ''}»`;  
 if (acceptImpBtn) acceptImpBtn.style.display = 'block';  
 if (impNormalRow) impNormalRow.style.display = 'none';  
 } else {  
 const label = imp.packLabel || imp.nyLabel;  
 const prefix = label ? `${label} • ` : '';  
 document.getElementById('viewImpTime').textContent = prefix + formatBirthTime(imp.createdAt);  
 if (acceptImpBtn) acceptImpBtn.style.display = 'none';  
 if (impNormalRow) impNormalRow.style.display = 'flex';  
 }  
 impViewModal.classList.add('open');  
 }  
  
 document.getElementById('acceptParcelImpBtn')?.addEventListener('click', () => {  
 if (!viewingImpId) return;  
 const imp = getActiveNightWorld().imps.find((it) => it.id === viewingImpId);  
 if (!imp) return;  
 imp.isIncomingParcel = false;  
 imp.packLabel = `От: ${imp.parcelFromName || 'Друга'}`;  
 saveState();  
 playAsmrSound('spawn');  
 syncCreaturesWithState();  
 openImpViewModal(imp.id);  
 showToast('Шалость поселена в ваш мир 😈');  
 });  
  
 document.getElementById('closeImpViewModal')?.addEventListener('click', () => impViewModal.classList.remove('open'));  
 impViewModal.addEventListener('click', (e) => { if (e.target === impViewModal) impViewModal.classList.remove('open'); });  
  
 dissolveImpBtn.addEventListener('click', () => {  
 if (!viewingImpId) return;  
 if (!confirmDissolveImp) {  
 confirmDissolveImp = true;  
 dissolveImpBtn.textContent = 'Точно развеять?';  
 dissolveImpBtn.classList.add('confirming');  
 clearTimeout(confirmImpTimer);  
 confirmImpTimer = setTimeout(resetImpDeleteConfirm, 3000);  
 return;  
 }  
 const w = getActiveNightWorld();  
 const impObj = w.imps.find((item) => item.id === viewingImpId);  
 const histObj = state.night.historyLog.find((h) => h.id === viewingImpId);  
 if (impObj) {  
 lastDeletedBackup = {  
 mode: 'night',  
 worldId: w.id,  
 item: JSON.parse(JSON.stringify(impObj)),  
 historyItem: histObj ? JSON.parse(JSON.stringify(histObj)) : null  
 };  
 }  
 const c = creatures.find((item) => item.id === viewingImpId);  
 if (c) spawnSmokePuff(c.x, c.y, 10, c.tint);  
 w.imps = w.imps.filter((item) => item.id !== viewingImpId);  
 state.night.historyLog = state.night.historyLog.filter((h) => h.id !== viewingImpId);  
 saveState();  
 impViewModal.classList.remove('open');  
 playAsmrSound('dissolve');  
 renderTopHeader();  
 syncCreaturesWithState();  
 showToast('Шалость развеяна', true);  
 });  
  
 const renameDayModal = document.getElementById('renameDayModal');  
 const renameDayInput = document.getElementById('renameDayInput');  
  
 function openRenameDayModal() {  
 if (dayPath.length > 0) {  
 const th = findThoughtById(getActiveDaySpace().thoughts, dayPath[dayPath.length - 1]);  
 renameDayInput.value = th ? th.title : '';  
 } else {  
 renameDayInput.value = getActiveDaySpace().name;  
 }  
 renameDayModal.classList.add('open');  
 }  
  
 document.getElementById('closeRenameDayModal')?.addEventListener('click', () => renameDayModal.classList.remove('open'));  
 renameDayModal.addEventListener('click', (e) => { if (e.target === renameDayModal) renameDayModal.classList.remove('open'); });  
  
 document.getElementById('saveRenameDayBtn')?.addEventListener('click', () => {  
 const val = renameDayInput.value.trim();  
 if (val) {  
 if (dayPath.length > 0) {  
 const th = findThoughtById(getActiveDaySpace().thoughts, dayPath[dayPath.length - 1]);  
 if (th) th.title = val;  
 } else {  
 getActiveDaySpace().name = val;  
 }  
 saveState();  
 renderTopHeader();  
 }  
 renameDayModal.classList.remove('open');  
 });  
  
 const settingsModal = document.getElementById('settingsModal');  
  
 const shopModal = document.getElementById('shopModal');  
  
 document.getElementById('openShopCircleBtn')?.addEventListener('click', () => {  
 triggerFirstButtonOnboarding('shop', () => {  
 renderShopUI();  
 applyLanguageUI();  
 playAsmrSound('tap');  
 shopModal.classList.add('open');  
 });  
 });  
  
 document.getElementById('closeShopModal')?.addEventListener('click', () => shopModal.classList.remove('open'));  
 shopModal.addEventListener('click', (e) => { if (e.target === shopModal) shopModal.classList.remove('open'); });  
  
 function renderShopUI() {  
 const nyClaimed = !!(state.shop && state.shop.nyClaimed);  
 const nyActive = !!(state.shop && state.shop.nyActive);  
 document.getElementById('shopClaimBox').style.display = nyClaimed ? 'none' : 'block';  
 document.getElementById('shopActiveBox').style.display = nyClaimed ? 'flex' : 'none';  
 document.getElementById('nyActiveTogglePill').classList.toggle('on', nyActive);  
  
 const brClaimed = !!(state.shop && state.shop.brutalClaimed);  
 const brActive = !!(state.shop && state.shop.brutalActive);  
 document.getElementById('brutalClaimBox').style.display = brClaimed ? 'none' : 'block';  
 document.getElementById('brutalActiveBox').style.display = brClaimed ? 'flex' : 'none';  
 document.getElementById('brutalActiveTogglePill').classList.toggle('on', brActive);  
  
 const lwClaimed = !!(state.shop && state.shop.lawnClaimed);  
 const lwActive = !!(state.shop && state.shop.lawnActive);  
 document.getElementById('lawnClaimBox').style.display = lwClaimed ? 'none' : 'block';  
 document.getElementById('lawnActiveBox').style.display = lwClaimed ? 'flex' : 'none';  
 document.getElementById('lawnActiveTogglePill').classList.toggle('on', lwActive);  
  
 const gfClaimed = !!(state.shop && state.shop.giftsPackClaimed);  
 const gfActive = !!(state.shop && state.shop.giftsPackActive);  
 document.getElementById('giftsClaimBox').style.display = gfClaimed ? 'none' : 'block';  
 document.getElementById('giftsActiveBox').style.display = gfClaimed ? 'flex' : 'none';  
 document.getElementById('giftsActiveTogglePill').classList.toggle('on', gfActive);  
  
 const grClaimed = !!(state.shop && state.shop.girlsClaimed);  
 const grActive = !!(state.shop && state.shop.girlsActive);  
 document.getElementById('girlsClaimBox').style.display = grClaimed ? 'none' : 'block';  
 document.getElementById('girlsActiveBox').style.display = grClaimed ? 'flex' : 'none';  
 document.getElementById('girlsActiveTogglePill').classList.toggle('on', grActive);  
  
 const psClaimed = !!(state.shop && state.shop.postalClaimed);  
 const psActive = !!(state.shop && state.shop.postalActive);  
 document.getElementById('postalClaimBox').style.display = psClaimed ? 'none' : 'block';  
 document.getElementById('postalActiveBox').style.display = psClaimed ? 'flex' : 'none';  
 document.getElementById('postalActiveTogglePill').classList.toggle('on', psActive);  
  
 const bhClaimed = !!(state.shop && state.shop.biohazardClaimed);  
 const bhActive = !!(state.shop && state.shop.biohazardActive);  
 document.getElementById('biohazardClaimBox').style.display = bhClaimed ? 'none' : 'block';  
 document.getElementById('biohazardActiveBox').style.display = bhClaimed ? 'flex' : 'none';  
 document.getElementById('biohazardActiveTogglePill').classList.toggle('on', bhActive);  
 }  
  
 function resetPackAnimations(packBehaviors) {  
 const set = new Set(packBehaviors);  
 creatures.forEach((c) => {  
 if (set.has(c.behavior)) {  
 c.partnerId = null;  
 setBehavior(c, 'float', 2.5 + Math.random() * 2.5);  
 }  
 });  
 }  
  
 function toggleNewYearPack(enable) {  
 state.shop.nyActive = enable;  
 if (enable) {  
 state.day.theme = 'frost_ny';  
 state.night.theme = 'pine_ny';  
 } else {  
 if (state.day.theme === 'frost_ny') state.day.theme = 'morning';  
 if (state.night.theme === 'pine_ny') state.night.theme = 'midnight';  
 resetPackAnimations(NEW_YEAR_BEHAVIORS);  
 }  
 saveState();  
 applyVisualTheme();  
 renderThemeCardsInSettings();  
 renderShopUI();  
 if (enable) creatures.forEach((c) => pickNextBehavior(c));  
 }  
  
 function toggleBrutalPack(enable) {  
 state.shop.brutalActive = enable;  
 if (enable) {  
 state.day.theme = 'brutal_steel';  
 state.night.theme = 'brutal_obsidian';  
 } else {  
 if (state.day.theme === 'brutal_steel') state.day.theme = 'morning';  
 if (state.night.theme === 'brutal_obsidian') state.night.theme = 'midnight';  
 resetPackAnimations(BRUTAL_BEHAVIORS);  
 }  
 saveState();  
 applyVisualTheme();  
 renderThemeCardsInSettings();  
 renderShopUI();  
 if (enable) creatures.forEach((c) => pickNextBehavior(c));  
 }  
  
 function toggleLawnPack(enable) {  
 state.shop.lawnActive = enable;  
 if (enable) {  
 state.day.theme = 'lawn_day';  
 state.night.theme = 'lawn_night';  
 resetLawnEcosystem();  
 } else {  
 lawnFlora = [];  
 lawnCritters = [];  
 if (state.day.theme === 'lawn_day') state.day.theme = 'morning';  
 if (state.night.theme === 'lawn_night') state.night.theme = 'midnight';  
 }  
 saveState();  
 applyVisualTheme();  
 renderThemeCardsInSettings();  
 renderShopUI();  
 }  
  
 function toggleGirlsPack(enable) {  
 state.shop.girlsActive = enable;  
 if (enable) {  
 state.day.theme = 'girls_sakura';  
 state.night.theme = 'girls_velvet';  
 } else {  
 if (state.day.theme === 'girls_sakura') state.day.theme = 'morning';  
 if (state.night.theme === 'girls_velvet') state.night.theme = 'midnight';  
 resetPackAnimations(GIRLS_BEHAVIORS);  
 for (let i = particles.length - 1; i >= 0; i--) {  
 if (particles[i].type === 'sakura' || particles[i].type === 'heart') particles.splice(i, 1);  
 }  
 }  
 saveState();  
 applyVisualTheme();  
 renderThemeCardsInSettings();  
 renderShopUI();  
 if (enable) creatures.forEach((c) => pickNextBehavior(c));  
 }  
  
 function togglePostalPack(enable) {  
 state.shop.postalActive = enable;  
 if (enable) {  
 state.day.theme = 'postal_day';  
 state.night.theme = 'postal_night';  
 } else {  
 if (state.day.theme === 'postal_day') state.day.theme = 'morning';  
 if (state.night.theme === 'postal_night') state.night.theme = 'midnight';  
 resetPackAnimations(POSTAL_BEHAVIORS);  
 }  
 saveState();  
 applyVisualTheme();  
 renderThemeCardsInSettings();  
 renderShopUI();  
 if (enable) creatures.forEach((c) => pickNextBehavior(c));  
 }  
  
 function toggleBiohazardPack(enable) {  
 state.shop.biohazardActive = enable;  
 if (enable) {  
 state.day.theme = 'biohazard_day';  
 state.night.theme = 'biohazard_night';  
 } else {  
 if (state.day.theme === 'biohazard_day') state.day.theme = 'morning';  
 if (state.night.theme === 'biohazard_night') state.night.theme = 'midnight';  
 resetPackAnimations(BIOHAZARD_BEHAVIORS);  
 }  
 saveState();  
 applyVisualTheme();  
 renderThemeCardsInSettings();  
 renderShopUI();  
 if (enable) creatures.forEach((c) => pickNextBehavior(c));  
 }  
  
 document.getElementById('claimPostalPackBtn')?.addEventListener('click', () => {  
 state.shop.postalClaimed = true;  
 togglePostalPack(true);  
 playAsmrSound('spawn');  
 showToast('Почтовый пак активирован 📮');  
 });  
  
 document.getElementById('postalActiveToggleRow')?.addEventListener('click', () => {  
 const nextVal = !(state.shop && state.shop.postalActive);  
 togglePostalPack(nextVal);  
 playAsmrSound('tap');  
 showToast(nextVal ? 'Почтовый режим включён 📮' : 'Почтовый режим выключен');  
 });  
  
 document.getElementById('claimBiohazardPackBtn')?.addEventListener('click', () => {  
 state.shop.biohazardClaimed = true;  
 toggleBiohazardPack(true);  
 playAsmrSound('spawn');  
 showToast('Biohazard Pack активирован ☣️');  
 });  
  
 document.getElementById('biohazardActiveToggleRow')?.addEventListener('click', () => {  
 const nextVal = !(state.shop && state.shop.biohazardActive);  
 toggleBiohazardPack(nextVal);  
 playAsmrSound('tap');  
 showToast(nextVal ? 'Режим Biohazard включён ☣️' : 'Режим Biohazard выключен');  
 });  
  
 document.getElementById('claimNyPackBtn')?.addEventListener('click', () => {  
 state.shop.nyClaimed = true;  
 toggleNewYearPack(true);  
 playAsmrSound('spawn');  
 spawnFireworkBurst(width * 0.5, height * 0.35);  
 showToast('Пак «Новый год» активирован 🎄');  
 });  
  
 document.getElementById('nyActiveToggleRow')?.addEventListener('click', () => {  
 const nextVal = !(state.shop && state.shop.nyActive);  
 toggleNewYearPack(nextVal);  
 playAsmrSound('tap');  
 showToast(nextVal ? 'Новогодний режим включён 🎄' : 'Новогодний режим выключен');  
 });  
  
 document.getElementById('claimBrutalPackBtn')?.addEventListener('click', () => {  
 state.shop.brutalClaimed = true;  
 toggleBrutalPack(true);  
 playAsmrSound('spawn');  
 showToast('Tiny Brutal Pack активирован 🤘');  
 });  
  
 document.getElementById('brutalActiveToggleRow')?.addEventListener('click', () => {  
 const nextVal = !(state.shop && state.shop.brutalActive);  
 toggleBrutalPack(nextVal);  
 playAsmrSound('tap');  
 showToast(nextVal ? 'Tiny Brutal Pack включён 🤘' : 'Tiny Brutal Pack выключен');  
 });  
  
 document.getElementById('claimLawnPackBtn')?.addEventListener('click', () => {  
 state.shop.lawnClaimed = true;  
 toggleLawnPack(true);  
 playAsmrSound('spawn');  
 showToast('Локация «Газон» открыта 🌿');  
 });  
  
 document.getElementById('lawnActiveToggleRow')?.addEventListener('click', () => {  
 const nextVal = !(state.shop && state.shop.lawnActive);  
 toggleLawnPack(nextVal);  
 playAsmrSound('tap');  
 showToast(nextVal ? 'Живой газон включён 🌿' : 'Живой газон выключен');  
 });  
  
 document.getElementById('claimGirlsPackBtn')?.addEventListener('click', () => {  
 state.shop.girlsClaimed = true;  
 toggleGirlsPack(true);  
 playAsmrSound('spawn');  
 for (let i = 0; i < 6; i++) spawnSakuraPetal(width * 0.5, height * 0.4);  
 showToast('Пак «For Girls Only» активирован 🌸');  
 });  
  
 document.getElementById('girlsActiveToggleRow')?.addEventListener('click', () => {  
 const nextVal = !(state.shop && state.shop.girlsActive);  
 toggleGirlsPack(nextVal);  
 playAsmrSound('tap');  
 showToast(nextVal ? 'Режим For Girls Only включён 🌸' : 'Режим For Girls Only выключен');  
 });  
  
 function renderOwnedPacksInSettings() {  
 const sec = document.getElementById('ownedPacksSection');  
 const list = document.getElementById('ownedPacksList');  
 if (!sec || !list) return;  
 list.innerHTML = '';  
 const isEn = state.lang === 'en';  
  
 const ownedItems = [  
 { key: 'giftsPackClaimed', activeKey: 'giftsPackActive', labelRu: '🎁 Расширенный пул подарков', labelEn: '🎁 Extended Gift Pool', toggle: (v) => { state.shop.giftsPackActive = v; saveState(); renderOwnedPacksInSettings(); } },  
 { key: 'lawnClaimed', activeKey: 'lawnActive', labelRu: '🌿 Живой газон', labelEn: '🌿 Living Lawn', toggle: (v) => { toggleLawnPack(v); renderOwnedPacksInSettings(); } },  
 { key: 'girlsClaimed', activeKey: 'girlsActive', labelRu: '🌸 For Girls Only', labelEn: '🌸 For Girls Only', toggle: (v) => { toggleGirlsPack(v); renderOwnedPacksInSettings(); } },  
 { key: 'brutalClaimed', activeKey: 'brutalActive', labelRu: '🤘 Tiny Brutal Pack', labelEn: '🤘 Tiny Brutal Pack', toggle: (v) => { toggleBrutalPack(v); renderOwnedPacksInSettings(); } },  
 { key: 'postalClaimed', activeKey: 'postalActive', labelRu: '📮 Почтовый пак', labelEn: '📮 Express Post Pack', toggle: (v) => { togglePostalPack(v); renderOwnedPacksInSettings(); } },  
 { key: 'biohazardClaimed', activeKey: 'biohazardActive', labelRu: '☣️ Biohazard Pack', labelEn: '☣️ Biohazard Pack', toggle: (v) => { toggleBiohazardPack(v); renderOwnedPacksInSettings(); } },  
 { key: 'nyClaimed', activeKey: 'nyActive', labelRu: '🎄 Новогодний режим', labelEn: '🎄 New Year Mode', toggle: (v) => { toggleNewYearPack(v); renderOwnedPacksInSettings(); } }  
 ].filter((it) => !!(state.shop && state.shop[it.key]));  
  
 if (ownedItems.length === 0) {  
 sec.style.display = 'none';  
 return;  
 }  
  
 sec.style.display = 'block';  
 ownedItems.forEach((it) => {  
 const row = document.createElement('div');  
 row.className = 'toggle-row';  
 const isOn = !!(state.shop && state.shop[it.activeKey]);  
 row.innerHTML = `<span style="font-size:13.5px;font-weight:600;">${isEn ? it.labelEn : it.labelRu}</span><div class="toggle-pill ${isOn ? 'on' : ''}"></div>`;  
 row.addEventListener('click', () => {  
 it.toggle(!isOn);  
 playAsmrSound('tap');  
 });  
 list.appendChild(row);  
 });  
 }  
  
 function renderThemeCardsInSettings() {  
 const selector = document.getElementById('themeSelector');  
 selector.innerHTML = '';  
 const isNight = state.mode === 'night';  
 const isEn = state.lang === 'en';  
 const currentTheme = getCurrentWorldTheme();  
  
 const themes = isNight  
 ? [  
 { id: 'midnight', name: isEn ? 'Midnight Indigo' : 'Полночный индиго', bg: 'radial-gradient(#2c3552, #0e111a)' },  
 { id: 'graphite', name: isEn ? 'Warm Graphite' : 'Тёплый графит', bg: 'radial-gradient(#3d3732, #12100e)' },  
 { id: 'plum', name: isEn ? 'Plum Dusk' : 'Винный сумрак', bg: 'radial-gradient(#422939, #140b10)' }  
 ]  
 : [  
 { id: 'morning', name: isEn ? 'Morning Mist' : 'Утренний туман', bg: 'radial-gradient(#f7f9fc, #d6dfec)' },  
 { id: 'golden', name: isEn ? 'Golden Haze' : 'Золотистая дымка', bg: 'radial-gradient(#fcf9f2, #e5d8c0)' },  
 { id: 'rose', name: isEn ? 'Soft Dawn' : 'Нежный рассвет', bg: 'radial-gradient(#fcf6f8, #e6cfd9)' }  
 ];  
  
 if (state.shop?.nyClaimed) {  
 themes.push(isNight  
 ? { id: 'pine_ny', name: isEn ? '🎄 New Year Midnight' : '🎄 Новогодняя полночь', bg: 'radial-gradient(#1f4754, #060f14)' }  
 : { id: 'frost_ny', name: isEn ? '❄️ Frosty Morning' : '❄️ Морозное утро', bg: 'radial-gradient(#f4faff, #c5daf0)' });  
 }  
 if (state.shop?.brutalClaimed) {  
 themes.push(isNight  
 ? { id: 'brutal_obsidian', name: isEn ? '🤘 Black Obsidian' : '🤘 Чёрный обсидиан', bg: 'radial-gradient(#232a35, #07090c)' }  
 : { id: 'brutal_steel', name: isEn ? '💼 Steel Concrete' : '💼 Стальной бетон', bg: 'radial-gradient(#edf1f5, #bcc6d4)' });  
 }  
 if (state.shop?.lawnClaimed) {  
 themes.push(isNight  
 ? { id: 'lawn_night', name: isEn ? '🍄 Night Lawn' : '🍄 Ночной газон', bg: 'radial-gradient(#1c4236, #060f0c)' }  
 : { id: 'lawn_day', name: isEn ? '🌿 Green Lawn' : '🌿 Зелёный газон', bg: 'radial-gradient(#f3faef, #bfe0b8)' });  
 }  
 if (state.shop?.girlsClaimed) {  
 themes.push(isNight  
 ? { id: 'girls_velvet', name: isEn ? '🌸 Pink Velvet' : '🌸 Розовый бархат', bg: 'radial-gradient(#4a203c, #11070e)' }  
 : { id: 'girls_sakura', name: isEn ? '🌸 Sakura & Silk' : '🌸 Сакура и шёлк', bg: 'radial-gradient(#fff6fa, #f4c8de)' });  
 }  
 if (state.shop?.postalClaimed) {  
 themes.push(isNight  
 ? { id: 'postal_night', name: isEn ? '📮 Night Post Office' : '📮 Ночной почтамт', bg: 'radial-gradient(#1c283b, #080c12)' }  
 : { id: 'postal_day', name: isEn ? '📮 Kraft & Post' : '📮 Крафт и почта', bg: 'radial-gradient(#faf6ee, #d2c6b4)' });  
 }  
 if (state.shop?.biohazardClaimed) {  
 themes.push(isNight  
 ? { id: 'biohazard_night', name: isEn ? '☣️ Dark Bunker' : '☣️ Тёмный бункер', bg: 'radial-gradient(#141a13, #040504)' }  
 : { id: 'biohazard_day', name: isEn ? '☣️ Quarantine Zone' : '☣️ Зона карантина', bg: 'radial-gradient(#384035, #171b16)' });  
 }  
  
 themes.forEach((t) => {  
 const card = document.createElement('div');  
 card.className = 'theme-card' + (t.id === currentTheme ? ' active' : '');  
 card.innerHTML = `<div class="theme-dot" style="background: ${t.bg};"></div><div class="theme-name">${t.name}</div>`;  
 card.addEventListener('click', () => {  
 setCurrentWorldTheme(t.id);  
 saveState();  
 applyVisualTheme();  
 renderThemeCardsInSettings();  
 playAsmrSound('tap');  
 });  
 selector.appendChild(card);  
 });  
 }  
  
 document.getElementById('openSettingsBtn')?.addEventListener('click', () => {  
 triggerFirstButtonOnboarding('settings', () => {  
 document.getElementById('newDaySection').style.display = state.mode === 'night' ? 'block' : 'none';  
 document.getElementById('newDayConfirmRow').style.display = 'none';  
 document.getElementById('soundTogglePill').classList.toggle('on', state.soundEnabled);  
 renderThemeCardsInSettings();  
 renderOwnedPacksInSettings();  
 applyLanguageUI();  
 settingsModal.classList.add('open');  
 });  
 });  
  
 document.getElementById('closeSettingsModal')?.addEventListener('click', () => settingsModal.classList.remove('open'));  
 settingsModal.addEventListener('click', (e) => { if (e.target === settingsModal) settingsModal.classList.remove('open'); });  
  
 document.getElementById('soundToggleRow')?.addEventListener('click', () => {  
 state.soundEnabled = !state.soundEnabled;  
 saveState();  
 document.getElementById('soundTogglePill').classList.toggle('on', state.soundEnabled);  
 if (state.soundEnabled) playAsmrSound('tap');  
 });  
  
 document.getElementById('renameCurrentSpaceBtn')?.addEventListener('click', () => {  
 settingsModal.classList.remove('open');  
 if (state.mode === 'night') openNightWorldModal('rename');  
 else openRenameDayModal();  
 });  
  
 document.getElementById('deleteCurrentSpaceBtn')?.addEventListener('click', () => {  
 if (state.mode === 'night') {  
 if (state.night.worlds.length <= 1) {  
 showToast('Нельзя удалить единственный мир');  
 return;  
 }  
 const curNightId = getActiveNightWorld().id;  
 state.night.worlds = state.night.worlds.filter((w) => w.id !== curNightId);  
 state.night.activeWorldId = state.night.worlds[0].id;  
 } else {  
 if (dayPath.length > 0) {  
 const targetId = dayPath.pop();  
 removeThoughtById(getActiveDaySpace().thoughts, targetId);  
 } else {  
 if (state.day.spaces.length <= 1) {  
 showToast('Нельзя удалить единственное пространство');  
 return;  
 }  
 const curDayId = getActiveDaySpace().id;  
 state.day.spaces = state.day.spaces.filter((s) => s.id !== curDayId);  
 state.day.activeSpaceId = state.day.spaces[0].id;  
 }  
 }  
 saveState();  
 settingsModal.classList.remove('open');  
 playAsmrSound('dissolve');  
 renderTopHeader();  
 syncCreaturesWithState();  
 });  
  
 document.getElementById('newDayBtn')?.addEventListener('click', () => {  
 const row = document.getElementById('newDayConfirmRow');  
 row.style.display = row.style.display === 'none' ? 'grid' : 'none';  
 });  
  
 function resetNewDay(allWorlds) {  
 creatures.forEach((c) => {  
 spawnSmokePuff(c.x, c.y, 8, c.tint);  
 spawnSparkle(c.x, c.y, 4, c.tint);  
 });  
 if (allWorlds) state.night.worlds.forEach((w) => { w.imps = []; });  
 else getActiveNightWorld().imps = [];  
 saveState();  
 settingsModal.classList.remove('open');  
 playAsmrSound('dissolve');  
 renderTopHeader();  
 syncCreaturesWithState();  
 showToast('Новый день начался ✦');  
 }  
  
 document.getElementById('newDayCurrentBtn')?.addEventListener('click', () => resetNewDay(false));  
 document.getElementById('newDayAllBtn')?.addEventListener('click', () => resetNewDay(true));  
  
 const calendarModal = document.getElementById('calendarModal');  
 let selectedCalDateKey = getLocalDateKey();  
  
 function getCurrentWeekDays() {  
 const now = new Date();  
 const jsDay = now.getDay();  
 const mondayOffset = jsDay === 0 ? -6 : 1 - jsDay;  
 const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + mondayOffset);  
 const names = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];  
 return Array.from({ length: 7 }, (_, i) => {  
 const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);  
 return { dateKey: getLocalDateKey(d.getTime()), name: names[i], num: d.getDate() };  
 });  
 }  
  
 function renderCalendarModal() {  
 const weekDays = getCurrentWeekDays();  
 const weekKeys = new Set(weekDays.map((d) => d.dateKey));  
 if (!weekKeys.has(selectedCalDateKey)) selectedCalDateKey = getLocalDateKey();  
  
 const weekLogs = (state.night.historyLog || []).filter((item) => weekKeys.has(item.dateKey));  
 const strip = document.getElementById('weekStrip');  
 strip.innerHTML = '';  
  
 weekDays.forEach((day) => {  
 const count = weekLogs.filter((c) => c.dateKey === day.dateKey).length;  
 const cell = document.createElement('div');  
 cell.className = 'day-cell' + (day.dateKey === selectedCalDateKey ? ' selected' : '') + (count > 0 ? ' has-items' : '');  
 cell.innerHTML = `<span class="day-cell-name">${day.name}</span><span class="day-cell-num">${day.num}</span><span class="day-cell-dot"></span>`;  
 cell.addEventListener('click', () => {  
 selectedCalDateKey = day.dateKey;  
 renderCalendarModal();  
 });  
 strip.appendChild(cell);  
 });  
  
 const selectedDayObj = weekDays.find((d) => d.dateKey === selectedCalDateKey) || weekDays[0];  
 const todayKey = getLocalDateKey();  
 document.getElementById('calDayLabel').textContent = selectedDayObj.dateKey === todayKey  
 ? `Сегодня (${selectedDayObj.name}, ${selectedDayObj.num})`  
 : `${selectedDayObj.name}, ${selectedDayObj.num}`;  
 document.getElementById('calWeekTotal').textContent = `За неделю: ${weekLogs.length}`;  
  
 const dayLogs = weekLogs.filter((item) => item.dateKey === selectedCalDateKey);  
 const container = document.getElementById('calWorldsContainer');  
 container.innerHTML = '';  
  
 state.night.worlds.forEach((w) => {  
 const items = dayLogs.filter((log) => log.worldId === w.id);  
 const group = document.createElement('div');  
 group.className = 'cal-world-group';  
  
 let chipsHtml = '';  
 if (items.length === 0) {  
 chipsHtml = '<div style="font-size: 12px; color: var(--text-muted);">Тихий день — шалостей не было</div>';  
 } else {  
 const chips = items.map((it) => {  
 const svg = NIGHT_STICKER_MAP.get(it.stickerId) || NIGHT_STICKERS[0].svg;  
 const dtObj = new Date(it.createdAt);  
 const tm = `${String(dtObj.getHours()).padStart(2, '0')}:${String(dtObj.getMinutes()).padStart(2, '0')}`;  
 return `<span class="cal-imp-chip">${svg}<span>${tm}</span></span>`;  
 });  
 chipsHtml = `<div class="cal-imps-row">${chips.join('')}</div>`;  
 }  
  
 group.innerHTML = `<div class="cal-world-head"><span>Каждый раз когда я <strong>${w.habit}</strong></span><span class="world-count-badge">${items.length}</span></div>${chipsHtml}`;  
 container.appendChild(group);  
 });  
 }  
  
 document.getElementById('openCalendarBtn')?.addEventListener('click', () => {  
 settingsModal.classList.remove('open');  
 selectedCalDateKey = getLocalDateKey();  
 renderCalendarModal();  
 calendarModal.classList.add('open');  
 });  
  
 document.getElementById('closeCalendarModal')?.addEventListener('click', () => calendarModal.classList.remove('open'));  
 calendarModal.addEventListener('click', (e) => { if (e.target === calendarModal) calendarModal.classList.remove('open'); });  
  
 const onboardModal = document.getElementById('onboardModal');  
 let activeOnboardType = 'day';  
 let pendingButtonCallback = null;  
  
 const BUTTON_ONBOARDINGS = {  
 shop: {  
 icon: '🛒',  
 badgeRu: 'Магазин паков',  
 badgeEn: 'Pack Shop',  
 titleRu: 'Новые миры и подарки',  
 titleEn: 'New Worlds & Gifts',  
 descRu: 'Здесь можно открыть тематические наборы: «Живой Газон», «For Girls Only», «Tiny Brutal Pack» и «Новый год» — каждый добавляет уникальные анимации, стикеры, фоны и 2 редких подарка.',  
 descEn: 'Unlock themed packs: Living Lawn, For Girls Only, Tiny Brutal Pack, and New Year — each adds animations, stickers, themes, and 2 exclusive gifts.'  
 },  
 friends: {  
 icon: '👥',  
 badgeRu: 'Онлайн • Друзья',  
 badgeEn: 'Online • Friends',  
 titleRu: 'Друзья и общие миры',  
 titleEn: 'Friends & Shared Worlds',  
 descRu: 'Добавляй друзей по ID, отправляй им мысли и шалости самолётиком ✈️ и создавай общие пространства. Для проверки уже доступен «Туманный Бот 🤖»!',  
 descEn: 'Add friends by ID, send thoughts & imps via paper plane ✈️, and create shared spaces. Try «Mist Bot 🤖» right away!'  
 },  
 settings: {  
 icon: '⚙️',  
 badgeRu: 'Настройки мира',  
 badgeEn: 'World Settings',  
 titleRu: 'Стиль каждого мира и звук',  
 titleEn: 'Per-World Style & Sound',  
 descRu: 'Включай «Стиль на каждый мир отдельно», чтобы задавать свой оттенок тумана каждому пространству, управляй купленными наборами, языком и звуками АСМР.',  
 descEn: 'Enable «Style per world separately» to give each space its own mist theme, manage owned packs, language, and ASMR sounds.'  
 },  
 wardrobe: {  
 icon: '🧥',  
 badgeRu: 'Гардероб подарков',  
 badgeEn: 'Gift Wardrobe',  
 titleRu: 'Штучные эффекты и ауры',  
 titleEn: 'Single-Use Auras & Frames',  
 descRu: 'Пойманные в тумане подарки 🎁 дают по 1 заряду эффекта (золотая идея, живое пламя, шлейф и др.). Назначь эффект осознанно — при развеивании он сгорает.',  
 descEn: 'Gifts 🎁 caught in the mist grant 1 charge of an effect. Equip wisely — dissolving or replacing consumes it.'  
 },  
 modeToggle: {  
 icon: '🌓',  
 badgeRu: 'День и Ночь',  
 badgeEn: 'Day & Night',  
 titleRu: 'Два режима тумана',  
 titleEn: 'Two Modes of Mist',  
 descRu: 'Солнце и луна переключают мир: Днём живут твои мысли, идеи и вложенные миры, а Ночью — трекер привычек и шалостей.',  
 descEn: 'Switch between Day (your thoughts, ideas & nested worlds) and Night (habit & mischief tracker).'  
 },  
 plusBtn: {  
 icon: '✨',  
 badgeRu: 'Создать в тумане',  
 badgeEn: 'Create in Mist',  
 titleRu: 'Новая мысль или шалость',  
 titleEn: 'New Thought or Mischief',  
 descRu: 'Нажми «+», чтобы поселить новую мысль со стикером в Дневном мире или отметить шалость в Ночном.',  
 descEn: 'Tap «+» to release a new thought in Day mode or log a little imp in Night mode.'  
 }  
 };  
  
 function triggerFirstButtonOnboarding(btnKey, proceedFn) {  
 const storageKey = `mysli_v09_btn_seen_${btnKey}`;  
 let seen = false;  
 try { seen = !!localStorage.getItem(storageKey); } catch (e) {}  
 if (seen || !BUTTON_ONBOARDINGS[btnKey]) {  
 if (proceedFn) proceedFn();  
 return;  
 }  
 try { localStorage.setItem(storageKey, '1'); } catch (e) {}  
 pendingButtonCallback = proceedFn || null;  
 openOnboarding('btn_' + btnKey);  
 }  
  
 function openOnboarding(type) {  
 activeOnboardType = type || state.mode;  
 const visual = document.getElementById('onboardVisual');  
 const badge = document.getElementById('onboardBadge');  
 const title = document.getElementById('onboardTitle');  
 const desc = document.getElementById('onboardDesc');  
 const btn = document.getElementById('onboardNextBtn');  
 const patchBtn = document.getElementById('openPatchLogBtn');  
  
 const isEn = state.lang === 'en';  
 if (activeOnboardType.startsWith('btn_')) {  
 const key = activeOnboardType.slice(4);  
 const info = BUTTON_ONBOARDINGS[key];  
 visual.innerHTML = `<span style="font-size: 38px;">${info.icon}</span>`;  
 badge.textContent = isEn ? info.badgeEn : info.badgeRu;  
 title.textContent = isEn ? info.titleEn : info.titleRu;  
 desc.textContent = isEn ? info.descEn : info.descRu;  
 btn.textContent = isEn ? 'Continue' : 'Продолжить';  
 if (patchBtn) patchBtn.style.display = 'none';  
 onboardModal.classList.add('open');  
 return;  
 }  
  
 if (patchBtn) {  
 patchBtn.style.display = 'inline-flex';  
 patchBtn.textContent = isEn ? '📋 Patch Log (What’s New)' : '📋 Патч-лог (Что нового)';  
 }  
  
 if (activeOnboardType === 'day') {  
 visual.innerHTML = '<svg width="46" height="46" viewBox="0 0 40 40"><path d="M20 31 V17" stroke="#6aa374" stroke-width="2.4" stroke-linecap="round"/><path d="M20 20 C13 19, 11 13, 17 11 C20 10, 20 16, 20 20 Z" fill="#8fd19e"/><path d="M20 17 C27 16, 29 10, 23 8 C20 7, 20 13, 20 17 Z" fill="#a8e3b5"/><ellipse cx="20" cy="31" rx="6" ry="2.5" fill="#d4c3ae"/></svg>';  
 badge.textContent = isEn ? 'Day Mode • Thoughts' : 'День • Мысли';  
 title.textContent = isEn ? 'Everything is simple in Day World' : 'Всё просто в Дневном мире';  
 desc.textContent = isEn  
 ? 'Created a thought → assigned a sticker (its personality) → released it into the mist. Pet thoughts so they don’t grow whiskers, drag one into another to create inner worlds, and swipe right from the left edge to return.'  
 : 'Создал мысль → назначил смайлик (это её индивидуальность) → отпустил в туман. Гладь мысли, чтобы у них не росли усики, перетаскивай одну в другую для создания миров и свайпай слева направо для возврата.';  
 btn.textContent = isEn ? 'Into the mist' : 'Отпустить в туман';  
 } else {  
 visual.innerHTML = '<svg width="46" height="46" viewBox="0 0 40 40"><path d="M12 13 Q7 6 5 9 Q6 14 10 17 Z" fill="#d89bc2"/><path d="M28 13 Q33 6 35 9 Q34 14 30 17 Z" fill="#d89bc2"/><circle cx="20" cy="22" r="12" fill="#2a324b" stroke="#d89bc2" stroke-width="1.6"/><circle cx="16" cy="22" r="1.6" fill="#fff"/><circle cx="24" cy="22" r="1.6" fill="#fff"/><path d="M17.5 25 Q20 27.5 22.5 25" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>';  
 badge.textContent = isEn ? 'Night Mode • Mischief' : 'Ночь • Шалости';  
 title.textContent = isEn ? 'Night World of Mischief' : 'Ночной мир шалостей';  
 desc.textContent = isEn  
 ? 'Created a bad habit space → slipped up & tapped plus → a little imp settled in your world. Start a new day in Settings each morning and track stats in Calendar.'  
 : 'Создал пространство вредной привычки → согрешил — нажал плюсик → в мире поселилась шалость. Утром жми «✦ Начать новый день», а историю смотри в «📅 Календаре».';  
 btn.textContent = isEn ? 'Got it' : 'Понятно';  
 }  
 onboardModal.classList.add('open');  
 }  
  
 document.getElementById('onboardNextBtn')?.addEventListener('click', () => {  
 onboardModal.classList.remove('open');  
 try {  
 if (activeOnboardType === 'day') localStorage.setItem(ONBOARD_DAY_KEY, '1');  
 else if (activeOnboardType === 'night') localStorage.setItem(ONBOARD_NIGHT_KEY, '1');  
 } catch (e) {}  
 playAsmrSound('spawn');  
 if (pendingButtonCallback) {  
 const cb = pendingButtonCallback;  
 pendingButtonCallback = null;  
 setTimeout(cb, 120);  
 }  
 });  
  
 document.getElementById('openHelpCircleBtn')?.addEventListener('click', () => {  
 playAsmrSound('tap');  
 openOnboarding(state.mode);  
 });  
  
  
  
  
 const patchLogModal = document.getElementById('patchLogModal');  
 function openPatchLogModal() {  
 const isEn = state.lang === 'en';  
 document.getElementById('patchLogModalTitle').textContent = isEn ? 'Patch Log' : 'Патч-лог обновлений';  
 const listEl = document.getElementById('patchLogList');  
 const entries = isEn  
 ? [  
 { ver: 'v2.4 • Single-Use Gifts & Clean UI', text: 'Each gift 🎁 grants strictly 1 consumable aura item (no infinite unlock; dissolving or changing consumes it). Shop moved to top cart icon 🛒; Settings now shows only owned packs.' },  
 { ver: 'v2.3 • Left-to-Right Swipe & Per-World Style', text: 'Swipe left-to-right to return from nested worlds (with Yandex/Safari edge-swipe protection), per-world theme toggle, and English language support.' },  
 { ver: 'v2.2 • Living Lawn & For Girls Only', text: 'Added Living Lawn location (day flowers/bunnies/birds & night glowing mushrooms/owls/fireflies) and For Girls Only pack (bows, sakura, heart fountain, hugs).' },  
 { ver: 'v2.1 • Thought Aging & Brutal Pack', text: 'Thoughts grow cute whiskers after 24h and a wise beard after 48h without petting. Added Tiny Brutal Pack for Man & New Year pack.' }  
 ]  
 : [  
 { ver: 'v2.4 • Штучные подарки и чистый интерфейс', text: 'Каждый пойманный подарок 🎁 даёт строго 1 штуку эффекта (при развеивании или переодевании не возвращается). Магазин вынесен в отдельную кнопку корзины 🛒, в Настройках — только купленные наборы.' },  
 { ver: 'v2.3 • Свайп возврата и стили миров', text: 'Свайп слева направо возвращает на уровень выше (с защитой от закрытия вкладки в Яндекс Браузере), индивидуальный фон для каждого мира и выбор языка RU/EN.' },  
 { ver: 'v2.2 • Живой Газон и For Girls Only', text: 'Добавлена локация «Живой Газон» (дневной и ночной газон с обитателями) и пак «For Girls Only» (бантики, сакура, фонтан сердечек, обнимашки).' },  
 { ver: 'v2.1 • Старение мыслей и Brutal Pack', text: 'Без поглаживания мысли отращивают усики через 24 часа и мудрую бородку через 48 часов. Добавлены «Tiny Brutal Pack for Man» и «Новый год».' }  
 ];  
 listEl.innerHTML = entries.map((e) => `<div class="hint-card"><div class="hint-card-title">${e.ver}</div><div class="hint-card-text">${e.text}</div></div>`).join('');  
 patchLogModal.classList.add('open');  
 }  
  
 document.getElementById('openPatchLogBtn')?.addEventListener('click', () => {  
 onboardModal.classList.remove('open');  
 openPatchLogModal();  
 playAsmrSound('tap');  
 });  
 document.getElementById('closePatchLogModal')?.addEventListener('click', () => patchLogModal.classList.remove('open'));  
 patchLogModal.addEventListener('click', (e) => { if (e.target === patchLogModal) patchLogModal.classList.remove('open'); });  
  
  
 // --- Онлайн-слой v0.9: Друзья, Входящие, Общие пространства и Тестовый Бот ---  
  
 // --- Боевая синхронизация с Supabase (profiles, friendships, parcels, shared_spaces) ---  
 const SUPABASE_URL = 'https://hnhmdgkhlqpzzyvzkphs.supabase.co';  
 const SUPABASE_ANON_KEY = 'sb_publishable_M9X-KT8-LulbbfqbfAnhMA_R2we2O8N';  
 const SUPABASE_REST_URL = `${SUPABASE_URL}/rest/v1`;  
  
 function getSupabaseHeaders(extra = {}) {  
 return Object.assign({  
 'apikey': SUPABASE_ANON_KEY,  
 'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,  
 'Content-Type': 'application/json',  
 'Prefer': 'return=representation'  
 }, extra);  
 }  
  
 let cloudSyncTimer = null;  
  
 function setCloudBadgeStatus(text, isLive = true) {  
 const el = document.getElementById('cloudSyncBadge');  
 if (!el) return;  
 el.textContent = text;  
 el.classList.toggle('live', !!isLive);  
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
 day: state.day,  
 night: state.night,  
 online: {  
 myId: state.online.myId,  
 nickname: state.online.nickname || 'Игрок',  
 pin: state.online.pin || '',  
 friends: state.online.friends  
 }  
 },  
 updated_at: new Date().toISOString()  
 };  
  
 const checkRes = await fetch(`${SUPABASE_REST_URL}/profiles?friend_code=eq.${encodeURIComponent(state.online.myId)}`, {  
 method: 'GET',  
 headers: getSupabaseHeaders()  
 });  
 if (!checkRes.ok) {  
 const errText = await checkRes.text();  
 setCloudBadgeStatus('⚠️ Ошибка БД ' + checkRes.status, false);  
 if (notifyOnSuccess) showToast('Supabase profiles (' + checkRes.status + '): ' + errText.slice(0, 70));  
 return false;  
 }  
  
 const rows = await checkRes.json();  
 if (Array.isArray(rows) && rows.length > 0) {  
 const matchFilter = rows[0].id  
 ? `id=eq.${encodeURIComponent(rows[0].id)}`  
 : `friend_code=eq.${encodeURIComponent(state.online.myId)}`;  
 const patchRes = await fetch(`${SUPABASE_REST_URL}/profiles?${matchFilter}`, {  
 method: 'PATCH',  
 headers: getSupabaseHeaders(),  
 body: JSON.stringify({  
 nickname: profilePayload.nickname,  
 state_json: profilePayload.state_json,  
 updated_at: profilePayload.updated_at  
 })  
 });  
 if (!patchRes.ok) {  
 const errText = await patchRes.text();  
 setCloudBadgeStatus('⚠️ Ошибка записи ' + patchRes.status, false);  
 if (notifyOnSuccess) showToast('Ошибка обновления профиля: ' + errText.slice(0, 70));  
 return false;  
 }  
 } else {  
 const insRes = await fetch(`${SUPABASE_REST_URL}/profiles`, {  
 method: 'POST',  
 headers: getSupabaseHeaders(),  
 body: JSON.stringify(profilePayload)  
 });  
 if (!insRes.ok) {  
 const errText = await insRes.text();  
 setCloudBadgeStatus('⚠️ Нужен фикс SQL (' + insRes.status + ')', false);  
 if (notifyOnSuccess) showToast('Профиль не записан (' + insRes.status + '): проверьте SQL для profiles.id');  
 return false;  
 }  
 }  
  
 try {  
 const sharedSpaces = (state.day && Array.isArray(state.day.spaces))  
 ? state.day.spaces.filter((s) => !!s.sharedWithName)  
 : [];  
 for (const sp of sharedSpaces) {  
 await fetch(`${SUPABASE_REST_URL}/shared_spaces`, {  
 method: 'POST',  
 headers: getSupabaseHeaders({ 'Prefer': 'return=minimal' }),  
 body: JSON.stringify({  
 title: sp.name,  
 thoughts_json: sp.thoughts || [],  
 updated_at: new Date().toISOString()  
 })  
 }).catch(() => {});  
 }  
 const customFriends = (state.online && Array.isArray(state.online.friends))  
 ? state.online.friends.filter((f) => !f.isBot && f.handle && f.handle.toUpperCase().startsWith('MIST-'))  
 : [];  
 const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;  
 for (const fr of customFriends) {  
 const payloadFr = { status: 'accepted', created_at: new Date().toISOString() };  
 if (fr.id && uuidRegex.test(String(fr.id))) {  
 payloadFr.friend_id = fr.id;  
 }  
 await fetch(`${SUPABASE_REST_URL}/friendships`, {  
 method: 'POST',  
 headers: getSupabaseHeaders({ 'Prefer': 'return=minimal' }),  
 body: JSON.stringify(payloadFr)  
 }).catch(() => {});  
 }  
 } catch (e) {}  
  
 setCloudBadgeStatus('☁️ Облако активно', true);  
 if (notifyOnSuccess) showToast('Синхронизировано с Supabase (профиль, миры, связи) ☁️');  
 return true;  
 } catch (e) {  
 setCloudBadgeStatus('☁️ Локальный буфер', false);  
 if (notifyOnSuccess) showToast('Нет сети или блок запроса: ' + (e && e.message ? e.message : 'ошибка'));  
 return false;  
 }  
 }  
  
 function scheduleCloudSave() {  
 clearTimeout(cloudSyncTimer);  
 cloudSyncTimer = setTimeout(() => {  
 pushStateToSupabaseCloud();  
 }, 900);  
 }  
  
 async function lookupFriendInSupabase(codeOrHandle) {  
 const clean = codeOrHandle.trim();  
 const upperCode = clean.toUpperCase();  
 try {  
 const url = `${SUPABASE_REST_URL}/profiles?or=(friend_code.eq.${encodeURIComponent(upperCode)},nickname.ilike.${encodeURIComponent(clean.replace(/^@/, ''))})&limit=1`;  
 const res = await fetch(url, { headers: getSupabaseHeaders() });  
 if (res.ok) {  
 const rows = await res.json();  
 if (Array.isArray(rows) && rows.length > 0) {  
 const row = rows[0];  
 return {  
 id: row.id || `fr_${Date.now()}`,  
 name: row.nickname || row.friend_code,  
 handle: row.friend_code || `@${clean.replace(/^@/, '')}`,  
 avatar: '🌐',  
 isBot: false,  
 online: true,  
 fromCloud: true  
 };  
 }  
 }  
 } catch (e) {}  
 return null;  
 }  
  
 async function sendParcelToSupabase(friend, payload) {  
 try {  
 const res = await fetch(`${SUPABASE_REST_URL}/parcels`, {  
 method: 'POST',  
 headers: getSupabaseHeaders(),  
 body: JSON.stringify({  
 payload_json: Object.assign({}, payload, {  
 toFriendCode: friend ? friend.handle : null,  
 fromFriendCode: state.online ? state.online.myId : null  
 }),  
 is_accepted: false,  
 created_at: new Date().toISOString()  
 })  
 });  
 if (!res.ok) {  
 const txt = await res.text();  
 showToast('Ошибка записи в parcels (' + res.status + '): ' + txt.slice(0, 65));  
 } else {  
 showToast('Записано в таблицу parcels ☁️');  
 }  
 } catch (e) {  
 showToast('Ошибка сети при отправке в parcels');  
 }  
 }  
  
 async function pullRecentParcelsFromSupabase() {  
 ensureOnlineState();  
 try {  
 setCloudBadgeStatus('☁️ Проверка почты...', true);  
 const res = await fetch(`${SUPABASE_REST_URL}/parcels?is_accepted=eq.false&order=created_at.desc&limit=10`, {  
 headers: getSupabaseHeaders()  
 });  
 if (res.ok) {  
 const rows = await res.json();  
 if (Array.isArray(rows) && rows.length > 0) {  
 let imported = 0;  
 const seenIds = new Set(state.online.inbox.map((x) => x.remoteId).filter(Boolean));  
 for (const r of rows) {  
 if (!r || !r.id || seenIds.has(r.id)) continue;  
 const p = r.payload_json || {};  
 if (p.fromFriendCode && p.fromFriendCode === state.online.myId) continue;  
 if (p.toFriendCode && p.toFriendCode !== state.online.myId) continue;  
 seenIds.add(r.id);  
 const fromLabel = p.fromFriendCode || 'Друг из облака';  
 spawnIncomingParcelInMist(p, fromLabel);  
 state.online.inbox.unshift({  
 id: `inb_sb_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,  
 remoteId: r.id,  
 fromId: r.from_user_id || 'cloud_friend',  
 fromName: fromLabel,  
 kind: p.kind || 'thought',  
 stickerId: p.stickerId || 'd_sparkle',  
 sourcePack: p.sourcePack || 'base',  
 aura: p.aura || 'none',  
 title: p.title || 'Посылка из облака',  
 note: p.note || '',  
 createdAt: Date.now()  
 });  
 imported++;  
 }  
 if (imported > 0) {  
 saveState();  
 updateFriendsBadge();  
 playAsmrSound('spawn');  
 showToast(state.lang === 'en' ? `Received ${imported} parcel(s) from cloud 📮` : `Получено посылок из облака: ${imported} 📮`);  
 }  
 }  
 }  
 setCloudBadgeStatus('☁️ Облако активно', true);  
 } catch (e) {  
 setCloudBadgeStatus('☁️ Локальный буфер', false);  
 }  
 }  
  
 function ensureOnlineState() {  
 if (!state.online || typeof state.online !== 'object') {  
 state.online = {  
 myId: 'MIST-' + Math.floor(1000 + Math.random() * 9000),  
 friends: [  
 { id: 'bot_mist', name: 'Туманный Бот', handle: '@mist_bot', avatar: '🤖', isBot: true, online: true }  
 ],  
 inbox: [  
 {  
 id: 'inb_welcome_bot',  
 fromId: 'bot_mist',  
 fromName: 'Туманный Бот 🤖',  
 kind: 'thought',  
 stickerId: 'd_sparkle',  
 title: 'Привет из облачного тумана!',  
 note: 'Я тестовый бот для проверки онлайна. Отправь мне любую мысль или шалость через самолётик ✈️, и я пришлю ответ!',  
 createdAt: Date.now()  
 }  
 ]  
 };  
 saveState();  
 }  
 if (!Array.isArray(state.online.friends)) state.online.friends = [];  
 if (!state.online.friends.some((f) => f.id === 'bot_mist')) {  
 state.online.friends.unshift({ id: 'bot_mist', name: 'Туманный Бот', handle: '@mist_bot', avatar: '🤖', isBot: true, online: true });  
 }  
 if (!Array.isArray(state.online.inbox)) state.online.inbox = [];  
 }  
  
 ensureOnlineState();  
  
 // Адаптер для будущей синхронизации (WebSocket / Firebase / BroadcastChannel)  
 window.MIST_ONLINE_BRIDGE = {  
 getProfile: () => ({ id: state.online.myId, friendsCount: state.online.friends.length, supabaseUrl: SUPABASE_URL }),  
 sendPacket: (friendId, payload) => {  
 const friendObj = state.online.friends.find((f) => f.id === friendId) || null;  
 sendParcelToSupabase(friendObj, payload);  
 try {  
 if (typeof BroadcastChannel !== 'undefined') {  
 const ch = new BroadcastChannel('mysli_online_sync_v1');  
 ch.postMessage({ type: 'PACKET', to: friendId, from: state.online.myId, payload });  
 ch.close();  
 }  
 } catch (e) {}  
 if (friendId === 'bot_mist') {  
 scheduleBotReply(payload);  
 }  
 },  
 pushSharedThought: (spaceId, thought) => {  
 scheduleCloudSave();  
 try {  
 if (typeof BroadcastChannel !== 'undefined') {  
 const ch = new BroadcastChannel('mysli_online_sync_v1');  
 ch.postMessage({ type: 'SHARED_SPACE_UPDATE', spaceId, thought });  
 ch.close();  
 }  
 } catch (e) {}  
 }  
 };  
  
 function updateFriendsBadge() {  
 ensureOnlineState();  
 const dot = document.getElementById('friendsBadgeDot');  
 if (!dot) return;  
 const count = state.online.inbox.length;  
 if (count > 0) {  
 dot.textContent = String(count);  
 dot.classList.add('visible');  
 } else {  
 dot.classList.remove('visible');  
 }  
 }  
  
 function spawnIncomingParcelInMist(packet, fromName) {  
 const now = Date.now();  
 if (packet.kind === 'imp') {  
 const w = getActiveNightWorld();  
 const imp = {  
 id: `imp_in_${now}_${Math.random().toString(36).slice(2, 5)}`,  
 stickerId: packet.stickerId || 'n_spark',  
 hornStyle: packet.hornStyle || 'curved',  
 tint: packet.tint || '#e3a1cc',  
 aura: packet.aura || 'none',  
 packVariant: packet.packVariant || null,  
 packLabel: packet.packLabel || '',  
 sourcePack: packet.sourcePack || 'base',  
 isIncomingParcel: true,  
 parcelFromName: fromName || 'Друг',  
 parcelHabit: packet.habit || w.habit,  
 createdAt: now  
 };  
 w.imps.push(imp);  
 saveState();  
 if (state.mode === 'night') {  
 renderTopHeader();  
 syncCreaturesWithState(imp.id);  
 }  
 return imp.id;  
 } else {  
 const newTh = {  
 id: `th_in_${now}_${Math.random().toString(36).slice(2, 5)}`,  
 stickerId: packet.stickerId || 'd_sparkle',  
 aura: packet.aura || 'none',  
 emoji: packet.emoji || '',  
 sourcePack: packet.sourcePack || 'base',  
 title: packet.title || 'Посылка от друга',  
 note: packet.note || '',  
 isIncomingParcel: true,  
 parcelFromName: fromName || 'Друг',  
 createdAt: now,  
 lastInteractedAt: now,  
 children: []  
 };  
 getActiveDaySpace().thoughts.push(newTh);  
 saveState();  
 if (state.mode === 'day' && dayPath.length === 0) {  
 syncCreaturesWithState(newTh.id);  
 }  
 return newTh.id;  
 }  
 }  
  
 function receiveBotGiftItem(customReplyTitle, sentPayload) {  
 ensureOnlineState();  
 const botDrops = [  
 { kind: 'thought', stickerId: 'ps_envelope', sourcePack: 'postal', aura: 'wax_seal_aura', title: 'Скрытая мысль 📮', note: 'Посылка из Почтового пака! Нажми «Поселить мысль у себя», чтобы раскрыть текст.' },  
 { kind: 'thought', stickerId: 'bh_symbol', sourcePack: 'biohazard', aura: 'toxic_spores', title: 'Секретный контейнер ☣️', note: 'Образец из пака Biohazard! Оформление сохранилось, даже если пак у тебя ещё не куплен.' },  
 { kind: 'thought', stickerId: 'gr_sakura', sourcePack: 'girls', aura: 'sakura_ring', title: 'Письмо с сакурой 🌸', note: 'Нежная посылка из пака For Girls Only от Туманного Бота!' },  
 { kind: 'thought', stickerId: 'br_chart_up', sourcePack: 'brutal', aura: 'gold_bullion', title: 'Срочный отчёт 💼', note: 'Деловая посылка из Tiny Brutal Pack!' }  
 ];  
 const pick = botDrops[Math.floor(Math.random() * botDrops.length)];  
 const packet = sentPayload && sentPayload.kind === 'imp'  
 ? {  
 kind: 'imp',  
 stickerId: sentPayload.stickerId || 'bh_symbol',  
 sourcePack: sentPayload.sourcePack || 'biohazard',  
 aura: sentPayload.aura || 'toxic_spores',  
 packLabel: 'Ответ Бота',  
 habit: sentPayload.habit || 'тревожусь'  
 }  
 : {  
 kind: 'thought',  
 stickerId: pick.stickerId,  
 sourcePack: pick.sourcePack,  
 aura: pick.aura,  
 title: customReplyTitle || pick.title,  
 note: pick.note  
 };  
  
 spawnIncomingParcelInMist(packet, 'Туманный Бот 🤖');  
  
 state.online.inbox.unshift({  
 id: `inb_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,  
 fromId: 'bot_mist',  
 fromName: 'Туманный Бот 🤖',  
 kind: packet.kind,  
 stickerId: packet.stickerId,  
 sourcePack: packet.sourcePack,  
 aura: packet.aura,  
 title: packet.title || `Шалость: ${packet.habit}`,  
 note: packet.note || '',  
 createdAt: Date.now()  
 });  
 saveState();  
 updateFriendsBadge();  
 if (document.getElementById('friendsModal').classList.contains('open')) {  
 renderFriendsModalUI();  
 }  
 }  
  
 function scheduleBotReply(sentPayload) {  
 setTimeout(() => {  
 const replyTitle = sentPayload && sentPayload.title  
 ? `Ответ на «${sentPayload.title}» 🤖`  
 : 'Ответная шалость от Бота 😈';  
 receiveBotGiftItem(replyTitle, sentPayload);  
 playAsmrSound('spawn');  
 showToast(state.lang === 'en' ? 'Mist Bot 🤖 sent you a reply!' : 'Туманный Бот 🤖 прислал ответ во Входящие!');  
 }, 1100);  
 }  
  
 const friendsModal = document.getElementById('friendsModal');  
 let activeFriendsTab = 'friends';  
  
 function setFriendsTab(tab) {  
 activeFriendsTab = tab;  
 document.getElementById('tabFriendsListBtn').classList.toggle('active', tab === 'friends');  
 document.getElementById('tabInboxBtn').classList.toggle('active', tab === 'inbox');  
 document.getElementById('tabSharedSpacesBtn').classList.toggle('active', tab === 'shared');  
  
 document.getElementById('friendsListPane').style.display = tab === 'friends' ? 'block' : 'none';  
 document.getElementById('inboxPane').style.display = tab === 'inbox' ? 'block' : 'none';  
 document.getElementById('sharedSpacesPane').style.display = tab === 'shared' ? 'block' : 'none';  
 renderFriendsModalUI();  
 }  
  
 document.getElementById('tabFriendsListBtn')?.addEventListener('click', () => setFriendsTab('friends'));  
 document.getElementById('tabInboxBtn')?.addEventListener('click', () => setFriendsTab('inbox'));  
 document.getElementById('tabSharedSpacesBtn')?.addEventListener('click', () => setFriendsTab('shared'));  
  
 function renderFriendsModalUI() {  
 ensureOnlineState();  
 const isEn = state.lang === 'en';  
 const syncBar = document.getElementById('cloudSyncBar');  
 if (syncBar) syncBar.style.display = 'flex';  
 document.getElementById('myFriendCodeValue').textContent = state.online.myId;  
 document.getElementById('tabInboxBtn').textContent = (isEn ? 'Inbox' : 'Входящие') + (state.online.inbox.length ? ` (${state.online.inbox.length})` : '');  
  
 // 1. Список друзей  
 const fc = document.getElementById('friendsContainer');  
 fc.innerHTML = '';  
 state.online.friends.forEach((fr) => {  
 const card = document.createElement('div');  
 card.className = 'friend-card';  
 const botActionBtn = fr.isBot  
 ? `<button type="button" class="soft-btn" style="width:auto;padding:7px 11px;font-size:12px;" data-ping-bot="1">${isEn ? 'Test drop' : 'Тест-посылка'}</button>`  
 : `<button type="button" class="soft-btn danger" style="width:auto;padding:7px 11px;font-size:12px;" data-del-friend="${fr.id}">${isEn ? 'Remove' : 'Удалить'}</button>`;  
 card.innerHTML = `  
 <div style="display:flex;align-items:center;gap:10px;min-width:0;">  
 <div class="friend-avatar">${fr.avatar || '👤'}</div>  
 <div style="min-width:0;">  
 <div style="font-size:14px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${fr.name}</div>  
 <div style="font-size:11.5px;color:var(--text-muted);"><span class="friend-status-dot"></span>${fr.handle}</div>  
 </div>  
 </div>  
 ${botActionBtn}  
 `;  
 fc.appendChild(card);  
 });  
  
 fc.querySelectorAll('[data-ping-bot]').forEach((btn) => {  
 btn.addEventListener('click', () => {  
 receiveBotGiftItem();  
 playAsmrSound('spawn');  
 showToast(isEn ? 'Bot sent a thought to Inbox!' : 'Бот прислал мысль во Входящие ✦');  
 });  
 });  
  
 fc.querySelectorAll('[data-del-friend]').forEach((btn) => {  
 btn.addEventListener('click', () => {  
 const fid = btn.getAttribute('data-del-friend');  
 const fr = state.online.friends.find((f) => f.id === fid);  
 if (!btn.dataset.confirmed) {  
 btn.dataset.confirmed = '1';  
 btn.classList.add('confirming');  
 btn.textContent = isEn ? 'Confirm?' : 'Точно?';  
 setTimeout(() => {  
 if (btn && btn.isConnected) {  
 delete btn.dataset.confirmed;  
 btn.classList.remove('confirming');  
 btn.textContent = isEn ? 'Remove' : 'Удалить';  
 }  
 }, 3000);  
 return;  
 }  
 state.online.friends = state.online.friends.filter((f) => f.id !== fid);  
 saveState();  
 renderFriendsModalUI();  
 showToast(isEn ? `Removed ${fr ? fr.name : 'friend'}` : `Друг ${fr ? fr.name : ''} удалён`);  
 });  
 });  
  
 // 2. Входящие мысли и шалости  
 const ic = document.getElementById('inboxContainer');  
 ic.innerHTML = '';  
 if (state.online.inbox.length === 0) {  
 ic.innerHTML = `<div style="text-align:center;padding:24px 10px;font-size:13px;color:var(--text-muted);">${isEn ? 'No incoming thoughts or imps yet' : 'Пока нет входящих мыслей и шалостей'}</div>`;  
 } else {  
 state.online.inbox.forEach((item) => {  
 const card = document.createElement('div');  
 card.className = 'hint-card';  
 card.innerHTML = `  
 <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">  
 <span style="font-size:11.5px;font-weight:700;color:var(--accent-color);">${item.fromName}</span>  
 <span style="font-size:11px;color:var(--text-muted);">${item.kind === 'imp' ? (isEn ? 'Mischief' : 'Шалость') : (isEn ? 'Thought' : 'Мысль')}</span>  
 </div>  
 <div class="hint-card-title">${item.title}</div>  
 ${item.note ? `<div class="hint-card-text" style="margin-bottom:8px;">${item.note}</div>` : ''}  
 <div class="btn-row-2" style="margin-top:6px;">  
 <button type="button" class="primary-btn" style="padding:8px 10px;font-size:12.5px;" data-accept-inb="${item.id}">${isEn ? 'Accept to mist' : 'Поселить к себе'}</button>  
 <button type="button" class="soft-btn" style="padding:8px 10px;font-size:12.5px;" data-dismiss-inb="${item.id}">${isEn ? 'Dismiss' : 'Скрыть'}</button>  
 </div>  
 `;  
 ic.appendChild(card);  
 });  
  
 ic.querySelectorAll('[data-accept-inb]').forEach((btn) => {  
 btn.addEventListener('click', () => {  
 const iid = btn.getAttribute('data-accept-inb');  
 const idx = state.online.inbox.findIndex((x) => x.id === iid);  
 if (idx === -1) return;  
 const item = state.online.inbox[idx];  
 state.online.inbox.splice(idx, 1);  
 const now = Date.now();  
 if (item.kind === 'imp') {  
 state.mode = 'night';  
 const w = getActiveNightWorld();  
 const imp = makeRandomImpData();  
 if (item.stickerId) imp.stickerId = item.stickerId;  
 if (item.aura) imp.aura = item.aura;  
 if (item.sourcePack) imp.sourcePack = item.sourcePack;  
 imp.packLabel = `От: ${item.fromName}`;  
 w.imps.push(imp);  
 } else {  
 state.mode = 'day';  
 const newTh = {  
 id: `th_fr_${now}`,  
 stickerId: item.stickerId || 'd_sparkle',  
 aura: item.aura || 'golden_idea',  
 sourcePack: item.sourcePack || 'base',  
 emoji: item.emoji || '',  
 title: item.title,  
 note: (item.note ? item.note + '\n\n' : '') + `Отправлено: ${item.fromName}`,  
 createdAt: now,  
 lastInteractedAt: now,  
 children: []  
 };  
 getCurrentDayThoughtList().push(newTh);  
 }  
 saveState();  
 updateFriendsBadge();  
 friendsModal.classList.remove('open');  
 playAsmrSound('spawn');  
 applyVisualTheme();  
 renderTopHeader();  
 syncCreaturesWithState();  
 showToast(isEn ? 'Settled in your mist ✦' : 'Поселено в ваш туман ✦');  
 });  
 });  
  
 ic.querySelectorAll('[data-dismiss-inb]').forEach((btn) => {  
 btn.addEventListener('click', () => {  
 const iid = btn.getAttribute('data-dismiss-inb');  
 state.online.inbox = state.online.inbox.filter((x) => x.id !== iid);  
 saveState();  
 updateFriendsBadge();  
 renderFriendsModalUI();  
 });  
 });  
 }  
  
 // 3. Общие пространства  
 const sel = document.getElementById('sharedFriendSelect');  
 sel.innerHTML = state.online.friends.map((f) => `<option value="${f.id}">${f.avatar} ${f.name}</option>`).join('');  
  
 const sc = document.getElementById('sharedSpacesContainer');  
 sc.innerHTML = '';  
 const sharedList = state.day.spaces.filter((s) => !!s.sharedWithName);  
 if (sharedList.length === 0) {  
 sc.innerHTML = `<div style="text-align:center;padding:16px 10px;font-size:12.5px;color:var(--text-muted);">${isEn ? 'No shared spaces yet. Create one with Mist Bot above!' : 'Пока нет общих пространств. Создайте мир с другом или Ботом выше!'}</div>`;  
 } else {  
 sharedList.forEach((sp) => {  
 const card = document.createElement('div');  
 card.className = 'friend-card';  
 card.innerHTML = `  
 <div>  
 <div style="font-size:14px;font-weight:800;">${sp.name}</div>  
 <div style="font-size:11.5px;color:var(--accent-color);">👥 ${sp.sharedWithName} • ${sp.thoughts.length} мыслей</div>  
 </div>  
 <button type="button" class="soft-btn" style="width:auto;padding:7px 12px;font-size:12px;" data-open-shared="${sp.id}">${isEn ? 'Open' : 'Войти'}</button>  
 `;  
 sc.appendChild(card);  
 });  
 sc.querySelectorAll('[data-open-shared]').forEach((btn) => {  
 btn.addEventListener('click', () => {  
 const sid = btn.getAttribute('data-open-shared');  
 state.mode = 'day';  
 state.day.activeSpaceId = sid;  
 dayPath = [];  
 saveState();  
 friendsModal.classList.remove('open');  
 playAsmrSound('tap');  
 applyVisualTheme();  
 renderTopHeader();  
 syncCreaturesWithState();  
 });  
 });  
 }  
 }  
  
 document.getElementById('confirmAddFriendBtn')?.addEventListener('click', async () => {  
 const inp = document.getElementById('addFriendInput');  
 const raw = inp.value.trim();  
 if (!raw) return;  
 ensureOnlineState();  
 const foundCloud = await lookupFriendInSupabase(raw);  
 const cleanHandle = raw.startsWith('@') ? raw : `@${raw.toLowerCase().replace(/[^a-z0-9_а-яё]/gi, '')}`;  
 const displayName = raw.replace(/^@/, '');  
 const avatars = ['🦊', '🐱', '🐼', '🐨', '🦋', '🌸', '✨'];  
 const friendEntry = foundCloud || {  
 id: `fr_${Date.now()}`,  
 name: displayName,  
 handle: cleanHandle,  
 avatar: avatars[state.online.friends.length % avatars.length],  
 isBot: false,  
 online: true  
 };  
 state.online.friends.push(friendEntry);  
 inp.value = '';  
 saveState();  
 playAsmrSound('spawn');  
 renderFriendsModalUI();  
 showToast(  
 foundCloud  
 ? (state.lang === 'en' ? `Found ${friendEntry.name} in Supabase ☁️` : `Найден в облаке: ${friendEntry.name} ☁️`)  
 : (state.lang === 'en' ? `Friend ${displayName} added!` : `Друг ${displayName} добавлен!`)  
 );  
 });  
  
 document.getElementById('forceCloudPullBtn')?.addEventListener('click', async () => {  
 playAsmrSound('tap');  
 await pushStateToSupabaseCloud(true);  
 await pullRecentParcelsFromSupabase();  
 renderFriendsModalUI();  
 });  
  
 document.getElementById('createSharedSpaceBtn')?.addEventListener('click', () => {  
 const nameInp = document.getElementById('sharedSpaceNameInput');  
 const friendSel = document.getElementById('sharedFriendSelect');  
 const friendId = friendSel.value;  
 const friend = state.online.friends.find((f) => f.id === friendId) || state.online.friends[0];  
 const name = nameInp.value.trim() || `Общий мир (${friend.name})`;  
 const now = Date.now();  
 const initialThoughts = [];  
 if (friend && friend.isBot) {  
 initialThoughts.push({  
 id: `th_bot_shared_${now}`,  
 stickerId: 'd_blossom',  
 emoji: '',  
 title: 'Общая идея от Бота 🌸',  
 note: 'Это общее пространство! Все мысли здесь синхронизируются между участниками.',  
 createdAt: now,  
 lastInteractedAt: now,  
 children: []  
 });  
 }  
 const newSp = {  
 id: `space_shared_${now}`,  
 name,  
 theme: state.day.theme || 'morning',  
 sharedWithId: friend.id,  
 sharedWithName: friend.name,  
 thoughts: initialThoughts  
 };  
 state.day.spaces.push(newSp);  
 state.day.activeSpaceId = newSp.id;  
 state.mode = 'day';  
 dayPath = [];  
 nameInp.value = '';  
 saveState();  
 friendsModal.classList.remove('open');  
 playAsmrSound('spawn');  
 applyVisualTheme();  
 renderTopHeader();  
 syncCreaturesWithState();  
 showToast(state.lang === 'en' ? `Shared space with ${friend.name} created!` : `Общее пространство с ${friend.name} создано!`);  
 });  
  
 document.getElementById('openFriendsBtn')?.addEventListener('click', () => {  
 triggerFirstButtonOnboarding('friends', () => {  
 playAsmrSound('tap');  
 setFriendsTab(state.online && state.online.inbox && state.online.inbox.length > 0 ? 'inbox' : 'friends');  
 friendsModal.classList.add('open');  
 });  
 });  
  
 document.getElementById('closeFriendsModal')?.addEventListener('click', () => friendsModal.classList.remove('open'));  
 friendsModal.addEventListener('click', (e) => { if (e.target === friendsModal) friendsModal.classList.remove('open'); });  
  
 // Отправка мысли или шалости другу (модалка при нажатии на самолётик)  
 const sendToFriendModal = document.getElementById('sendToFriendModal');  
 let pendingSharePayload = null;  
  
 function openSendToFriendModal(payload) {  
 ensureOnlineState();  
 pendingSharePayload = payload;  
 const isEn = state.lang === 'en';  
 document.getElementById('sendPreviewBox').innerHTML = `<strong>${payload.title}</strong>${payload.note ? `<div style="font-size:12px;color:var(--text-muted);margin-top:3px;">${payload.note}</div>` : ''}`;  
 const listEl = document.getElementById('sendFriendsList');  
 listEl.innerHTML = '';  
 state.online.friends.forEach((fr) => {  
 const row = document.createElement('div');  
 row.className = 'friend-card';  
 row.innerHTML = `  
 <div style="display:flex;align-items:center;gap:9px;">  
 <span style="font-size:20px;">${fr.avatar || '👤'}</span>  
 <div>  
 <div style="font-size:13.5px;font-weight:800;">${fr.name}</div>  
 <div style="font-size:11px;color:var(--text-muted);">${fr.handle}</div>  
 </div>  
 </div>  
 <button type="button" class="primary-btn" style="width:auto;padding:7px 13px;font-size:12.5px;" data-send-to="${fr.id}">${isEn ? 'Send ✈️' : 'Отправить ✈️'}</button>  
 `;  
 listEl.appendChild(row);  
 });  
  
 listEl.querySelectorAll('[data-send-to]').forEach((btn) => {  
 btn.addEventListener('click', () => {  
 const fid = btn.getAttribute('data-send-to');  
 const fr = state.online.friends.find((f) => f.id === fid);  
 window.MIST_ONLINE_BRIDGE.sendPacket(fid, pendingSharePayload);  
 sendToFriendModal.classList.remove('open');  
 playAsmrSound('spawn');  
 showToast(isEn ? `Sent to ${fr ? fr.name : 'friend'} ✈️` : `Отправлено другу ${fr ? fr.name : ''} ✈️`);  
 });  
 });  
  
 sendToFriendModal.classList.add('open');  
 }  
  
 document.getElementById('closeSendToFriendModal')?.addEventListener('click', () => sendToFriendModal.classList.remove('open'));  
 sendToFriendModal.addEventListener('click', (e) => { if (e.target === sendToFriendModal) sendToFriendModal.classList.remove('open'); });  
  
 document.getElementById('systemShareFallbackBtn')?.addEventListener('click', () => {  
 if (!pendingSharePayload) return;  
 const text = pendingSharePayload.note ? `${pendingSharePayload.title} — ${pendingSharePayload.note}` : pendingSharePayload.title;  
 if (navigator.share) {  
 navigator.share({ title: 'Мысли и шалости', text }).catch(() => {});  
 } else if (navigator.clipboard && navigator.clipboard.writeText) {  
 navigator.clipboard.writeText(text).then(() => {  
 showToast(state.lang === 'en' ? 'Copied to clipboard ✈️' : 'Скопировано для отправки ✈️');  
 }).catch(() => {});  
 }  
 sendToFriendModal.classList.remove('open');  
 });  
  
 document.getElementById('shareThoughtBtn')?.addEventListener('click', () => {  
 if (!viewingThoughtId) return;  
 const th = findThoughtById(getActiveDaySpace().thoughts, viewingThoughtId);  
 if (!th) return;  
 thoughtViewModal.classList.remove('open');  
 openSendToFriendModal({  
 kind: 'thought',  
 stickerId: th.stickerId,  
 emoji: th.emoji || '',  
 aura: th.aura || 'none',  
 sourcePack: th.sourcePack || getActiveStylePack(),  
 title: th.title,  
 note: th.note || ''  
 });  
 });  
  
 document.getElementById('shareImpBtn')?.addEventListener('click', () => {  
 if (!viewingImpId) return;  
 const w = getActiveNightWorld();  
 const imp = w.imps.find((it) => it.id === viewingImpId);  
 if (!imp) return;  
 impViewModal.classList.remove('open');  
 openSendToFriendModal({  
 kind: 'imp',  
 stickerId: imp.stickerId,  
 tint: imp.tint,  
 hornStyle: imp.hornStyle,  
 aura: imp.aura || 'none',  
 packVariant: imp.packVariant || null,  
 packLabel: imp.packLabel || '',  
 sourcePack: imp.sourcePack || getActiveStylePack(),  
 habit: w.habit,  
 title: `Каждый раз когда я ${w.habit}`  
 });  
 });  
  
  
 function copyTextToClipboard(text, successMsg) {  
 if (!text) return;  
 if (navigator.clipboard && navigator.clipboard.writeText) {  
 navigator.clipboard.writeText(text).then(() => {  
 showToast(successMsg || 'Скопировано в буфер обмена 📋');  
 }).catch(() => {  
 fallbackCopy(text, successMsg);  
 });  
 } else {  
 fallbackCopy(text, successMsg);  
 }  
 }  
  
 function fallbackCopy(text, successMsg) {  
 try {  
 const ta = document.createElement('textarea');  
 ta.value = text;  
 ta.style.position = 'fixed';  
 ta.style.opacity = '0';  
 document.body.appendChild(ta);  
 ta.focus();  
 ta.select();  
 document.execCommand('copy');  
 ta.remove();  
 showToast(successMsg || 'Скопировано в буфер обмена 📋');  
 } catch (e) {  
 showToast('Не удалось скопировать');  
 }  
 }  
  
 function collectAllThoughtsFlat(list, acc = []) {  
 if (!Array.isArray(list)) return acc;  
 for (const item of list) {  
 acc.push(item);  
 if (Array.isArray(item.children) && item.children.length) {  
 collectAllThoughtsFlat(item.children, acc);  
 }  
 }  
 return acc;  
 }  
  
 function buildAllNotesAndImpsExportText() {  
 const lines = [];  
 lines.push('=== МЫСЛИ (ДЕНЬ) ===');  
 let tCount = 0;  
 (state.day.spaces || []).forEach((sp) => {  
 const flat = collectAllThoughtsFlat(sp.thoughts || []);  
 if (flat.length) {  
 lines.push(`Пространство: ${sp.name}`);  
 flat.forEach((th) => {  
 tCount++;  
 lines.push(`• ${th.title || 'Без названия'}${th.note ? ': ' + th.note.trim() : ''}`);  
 });  
 }  
 });  
 if (!tCount) lines.push('(пока пусто)');  
  
 lines.push('');  
 lines.push('=== ШАЛОСТИ (НОЧЬ) ===');  
 let iCount = 0;  
 (state.night.worlds || []).forEach((w) => {  
 const imps = Array.isArray(w.imps) ? w.imps : [];  
 if (imps.length) {  
 lines.push(`Мир: Каждый раз когда я ${w.habit}`);  
 imps.forEach((imp) => {  
 iCount++;  
 const tm = imp.createdAt ? formatBirthTime(imp.createdAt) : '';  
 lines.push(`• ${imp.packLabel || imp.stickerId || 'Шалость'} (${tm})`);  
 });  
 }  
 });  
 if (!iCount) lines.push('(пока пусто)');  
 return lines.join('\n');  
 }  
  
 document.getElementById('copyThoughtBtn')?.addEventListener('click', () => {  
 if (!viewingThoughtId) return;  
 const th = findThoughtById(getActiveDaySpace().thoughts, viewingThoughtId);  
 if (!th) return;  
 const txt = th.note && th.note.trim() ? `${th.title || 'Без названия'}\n${th.note.trim()}` : (th.title || 'Без названия');  
 copyTextToClipboard(txt, 'Мысль скопирована 📋');  
 playAsmrSound('tap');  
 });  
  
 document.getElementById('copyAllNotesBtn')?.addEventListener('click', () => {  
 const fullText = buildAllNotesAndImpsExportText();  
 copyTextToClipboard(fullText, 'Все мысли и шалости скопированы 📋');  
 playAsmrSound('tap');  
 });  
  
  
 const thoughtRelationModal = document.getElementById('thoughtRelationModal');  
 let relationSourceId = null;  
  
 function getThoughtRelationKind(sourceThought, targetId) {  
 if (!sourceThought || !targetId) return 'none';  
 if (Array.isArray(sourceThought.relatedIds) && sourceThought.relatedIds.includes(targetId)) return 'related';  
 if (Array.isArray(sourceThought.oppositeIds) && sourceThought.oppositeIds.includes(targetId)) return 'opposite';  
 return 'none';  
 }  
  
 function setThoughtRelationKind(sourceThought, targetId, kind) {  
 if (!sourceThought || !targetId || sourceThought.id === targetId) return;  
 if (!Array.isArray(sourceThought.relatedIds)) sourceThought.relatedIds = [];  
 if (!Array.isArray(sourceThought.oppositeIds)) sourceThought.oppositeIds = [];  
 sourceThought.relatedIds = sourceThought.relatedIds.filter((id) => id !== targetId);  
 sourceThought.oppositeIds = sourceThought.oppositeIds.filter((id) => id !== targetId);  
 if (kind === 'related') sourceThought.relatedIds.push(targetId);  
 else if (kind === 'opposite') sourceThought.oppositeIds.push(targetId);  
 }  
  
 function openThoughtRelationModal(sourceId) {  
 const sp = getActiveDaySpace();  
 const src = findThoughtById(sp.thoughts, sourceId);  
 if (!src) return;  
 relationSourceId = sourceId;  
 document.getElementById('relationSourceInfo').textContent = `Мысль: ${src.title || 'Без названия'}`;  
 const listEl = document.getElementById('thoughtRelationList');  
 listEl.innerHTML = '';  
  
 const peers = getCurrentDayThoughtList().filter((item) => item.id !== sourceId);  
 if (peers.length === 0) {  
 listEl.innerHTML = `<div style="text-align:center;padding:16px;font-size:13px;color:var(--text-muted);">В этом уровне пока нет других мыслей для связей</div>`;  
 } else {  
 peers.forEach((peer) => {  
 const curKind = getThoughtRelationKind(src, peer.id);  
 const row = document.createElement('div');  
 row.className = 'friend-card';  
 row.style.flexDirection = 'column';  
 row.style.alignItems = 'stretch';  
 row.style.gap = '8px';  
 row.innerHTML = `  
 <div style="font-size:14px;font-weight:800;">${peer.title || 'Без названия'}</div>  
 <div class="btn-row-3" style="margin-top:0;">  
 <button type="button" class="${curKind === 'related' ? 'primary-btn' : 'soft-btn'}" style="padding:7px 8px;font-size:12px;" data-rel-set="related" data-peer-id="${peer.id}">♥ Связанная</button>  
 <button type="button" class="${curKind === 'opposite' ? 'primary-btn' : 'soft-btn'}" style="padding:7px 8px;font-size:12px;" data-rel-set="opposite" data-peer-id="${peer.id}">⚡ Антипод</button>  
 <button type="button" class="soft-btn" style="padding:7px 8px;font-size:12px;" data-rel-set="none" data-peer-id="${peer.id}">✕ Нет</button>  
 </div>  
 `;  
 listEl.appendChild(row);  
 });  
  
 listEl.querySelectorAll('[data-rel-set]').forEach((btn) => {  
 btn.addEventListener('click', () => {  
 const kind = btn.getAttribute('data-rel-set');  
 const peerId = btn.getAttribute('data-peer-id');  
 const peer = findThoughtById(sp.thoughts, peerId);  
 setThoughtRelationKind(src, peerId, kind);  
 if (peer) setThoughtRelationKind(peer, src.id, kind);  
 saveState();  
 playAsmrSound('tap');  
 openThoughtRelationModal(sourceId);  
 showToast(kind === 'related' ? 'Назначена связь ♥' : kind === 'opposite' ? 'Назначен антипод ⚡' : 'Связь снята');  
 });  
 });  
 }  
 thoughtRelationModal.classList.add('open');  
 }  
  
 document.getElementById('openThoughtRelationBtn')?.addEventListener('click', () => {  
 if (!viewingThoughtId) return;  
 const id = viewingThoughtId;  
 thoughtViewModal.classList.remove('open');  
 openThoughtRelationModal(id);  
 });  
 document.getElementById('closeThoughtRelationModal')?.addEventListener('click', () => thoughtRelationModal.classList.remove('open'));  
 thoughtRelationModal.addEventListener('click', (e) => { if (e.target === thoughtRelationModal) thoughtRelationModal.classList.remove('open'); });  
  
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
  
  
 function applyLanguageUI() {  
 const isEn = state.lang === 'en';  
 document.getElementById('langRuBtn').classList.toggle('active', !isEn);  
 document.getElementById('langEnBtn').classList.toggle('active', isEn);  
 document.getElementById('worldPrefix').textContent = isEn ? 'Every time I' : 'Каждый раз когда я';  
 document.getElementById('settingsModalTitle').textContent = isEn ? 'Settings' : 'Настройки';  
 document.getElementById('shopModalTitle').textContent = isEn ? 'Shop' : 'Магазин';  
 document.getElementById('enterWorldBtn').textContent = isEn ? 'Enter world' : 'Войти в мир';  
 document.getElementById('editThoughtBtn').textContent = isEn ? 'Edit' : 'Изменить';  
 document.getElementById('dissolveThoughtBtn').textContent = isEn ? 'Dissolve' : 'Развеять';  
 document.getElementById('perWorldThemeLabel').textContent = isEn ? 'Style per world separately' : 'Стиль на каждый мир отдельно';  
 document.getElementById('themeSectionLabel').textContent = isEn ? 'Mist Background & Style' : 'Фон и стиль тумана';  
 document.getElementById('ownedPacksLabel').textContent = isEn ? 'Purchased Packs' : 'Купленные наборы';  
 document.getElementById('soundLabel').textContent = isEn ? 'ASMR Sounds' : 'Звуки АСМР';  
 document.getElementById('langSectionLabel').textContent = isEn ? 'Language / Язык' : 'Язык / Language';  
 document.getElementById('spaceManageLabel').textContent = isEn ? 'Space Management' : 'Управление пространством';  
 document.getElementById('renameCurrentSpaceBtn').textContent = isEn ? 'Rename' : 'Переименовать';  
 document.getElementById('deleteCurrentSpaceBtn').textContent = isEn ? 'Delete world' : 'Удалить мир';  
 document.getElementById('newDayBtnLabel').textContent = isEn ? 'Start a new day' : 'Начать новый день';  
 document.getElementById('calendarBtnLabel').textContent = isEn ? 'Calendar' : 'Календарь';  
 document.getElementById('perWorldThemePill').classList.toggle('on', !!state.perWorldTheme);  
 }  
  
 document.getElementById('langRuBtn')?.addEventListener('click', () => {  
 state.lang = 'ru';  
 saveState();  
 applyLanguageUI();  
 renderThemeCardsInSettings();  
 renderOwnedPacksInSettings();  
 playAsmrSound('tap');  
 });  
  
 document.getElementById('langEnBtn')?.addEventListener('click', () => {  
 state.lang = 'en';  
 saveState();  
 applyLanguageUI();  
 renderThemeCardsInSettings();  
 renderOwnedPacksInSettings();  
 playAsmrSound('tap');  
 });  
  
 document.getElementById('perWorldThemeRow')?.addEventListener('click', () => {  
 state.perWorldTheme = !state.perWorldTheme;  
 saveState();  
 applyLanguageUI();  
 applyVisualTheme();  
 renderThemeCardsInSettings();  
 playAsmrSound('tap');  
 });  
  
 document.getElementById('claimGiftsPackBtn')?.addEventListener('click', () => {  
 state.shop.giftsPackClaimed = true;  
 state.shop.giftsPackActive = true;  
 saveState();  
 renderShopUI();  
 trySpawnTimedGift(true);  
 playAsmrSound('spawn');  
 showToast(state.lang === 'en' ? 'Gift Pack unlocked! Tap 🎁 on screen' : 'Пак подарков открыт! Нажми на 🎁 на экране');  
 });  
  
 document.getElementById('giftsActiveToggleRow')?.addEventListener('click', () => {  
 const nextVal = !(state.shop && state.shop.giftsPackActive);  
 state.shop.giftsPackActive = nextVal;  
 saveState();  
 renderShopUI();  
 playAsmrSound('tap');  
 });  
  
 document.getElementById('testDropGiftNowBtn')?.addEventListener('click', () => {  
 shopModal.classList.remove('open');  
 trySpawnTimedGift(true);  
 playAsmrSound('spawn');  
 });  
  
 function bootApp() {  
 if (window.__mysliBooted) return;  
 window.__mysliBooted = true;  
 try {  
 generateAppIcons();  
 resizeCanvas();  
 initAtmosphere();  
 if (isLawnActive()) resetLawnEcosystem();  
 applyLanguageUI();  
 applyVisualTheme();  
 updateFriendsBadge();  
 renderTopHeader();  
 syncCreaturesWithState();  
 trySpawnTimedGift(false);  
  
 try {  
 if (!localStorage.getItem(ONBOARD_DAY_KEY)) {  
 openOnboarding('day');  
 }  
 } catch (e) {}  
  
 requestAnimationFrame(loop);  
 setTimeout(() => { pushStateToSupabaseCloud(); pullRecentParcelsFromSupabase(); }, 1200);  
 } catch (err) {  
 console.error('Boot error:', err);  
 const t = document.getElementById('toastPill');  
 if (t) {  
 t.textContent = 'Ошибка запуска: ' + (err && err.message ? err.message : err);  
 t.classList.add('show');  
 }  
 }  
 }  
  
  
  
 // --- Обновления v1.1.4: выразительный Royal Black (квадраты + золотые искорки/лучики), Почта с конвертами/язычком/печатью, Котята с ушками, разные луны ночью, ник+PIN в онбординге/магазине/настройках ---  
 const ROYAL_DAY_CATEGORY = {  
 id: 'royal',  
 label: '👑 Royal Black',  
 stickers: [  
 { id: 'ry_crown', svg: '<svg viewBox="0 0 40 40"><polygon points="8,27 10,13 16,19 20,9 24,19 30,13 32,27" fill="#eab308" stroke="#fef08a" stroke-width="1.3" stroke-linejoin="round"/><circle cx="20" cy="21" r="2.2" fill="#111827"/></svg>' },  
 { id: 'ry_crest', svg: '<svg viewBox="0 0 40 40"><path d="M20 7 L31 12 V21 C31 28, 25 32, 20 34 C15 32, 9 28, 9 21 V12 Z" fill="#18181b" stroke="#eab308" stroke-width="2"/><polygon points="20,14 22,19 27,20 22,22 20,27 18,22 13,20 18,19" fill="#facc15"/></svg>' },  
 { id: 'ry_diamond', svg: '<svg viewBox="0 0 40 40"><polygon points="13,10 27,10 33,18 20,31 7,18" fill="#eab308" stroke="#fef9c3" stroke-width="1.4" stroke-linejoin="round"/></svg>' },  
 { id: 'ry_scepter', svg: '<svg viewBox="0 0 40 40"><line x1="11" y1="29" x2="27" y2="13" stroke="#eab308" stroke-width="2.8" stroke-linecap="round"/><circle cx="28" cy="12" r="5" fill="#facc15" stroke="#fef08a" stroke-width="1.2"/></svg>' },  
 { id: 'ry_key', svg: '<svg viewBox="0 0 40 40"><circle cx="14" cy="16" r="5.5" fill="none" stroke="#facc15" stroke-width="2.4"/><path d="M18.5 20 L29 30 M25 26 L28 23" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/></svg>' },  
 { id: 'ry_ring', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="22" r="8.5" fill="none" stroke="#eab308" stroke-width="2.6"/><polygon points="20,9 23.5,13.5 20,16 16.5,13.5" fill="#fef08a"/></svg>' }  
 ]  
 };  
  
 const CATS_DAY_CATEGORY = {  
 id: 'cats',  
 label: '🐱 Котята',  
 stickers: [  
 { id: 'ct_kitten', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="22" r="9.5" fill="#ffd6e7" stroke="#e06d9b" stroke-width="1.4"/><polygon points="11,16 13,7 18,14" fill="#ffd6e7" stroke="#e06d9b" stroke-width="1.3"/><polygon points="29,16 27,7 22,14" fill="#ffd6e7" stroke="#e06d9b" stroke-width="1.3"/><circle cx="16.5" cy="21" r="1.5" fill="#3f2230"/><circle cx="23.5" cy="21" r="1.5" fill="#3f2230"/><polygon points="18.8,24 21.2,24 20,25.8" fill="#ff699f"/></svg>' },  
 { id: 'ct_paw', svg: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="24" rx="6.5" ry="5" fill="#ff9ec9"/><circle cx="13" cy="17" r="2.6" fill="#ff9ec9"/><circle cx="18" cy="14" r="2.6" fill="#ff9ec9"/><circle cx="23" cy="14" r="2.6" fill="#ff9ec9"/><circle cx="27.5" cy="17" r="2.6" fill="#ff9ec9"/></svg>' },  
 { id: 'ct_yarn', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10" fill="#f9a8d4" stroke="#db2777" stroke-width="1.3"/><path d="M12 17 Q20 23 28 16 M13 24 Q20 19 27 25" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/></svg>' },  
 { id: 'ct_fish', svg: '<svg viewBox="0 0 40 40"><ellipse cx="19" cy="20" rx="9" ry="5.5" fill="#93c5fd"/><polygon points="28,20 34,15 34,25" fill="#60a5fa"/><circle cx="15" cy="19" r="1.3" fill="#1e3a8a"/></svg>' },  
 { id: 'ct_bell', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="9.5" fill="#fde047" stroke="#ca8a04" stroke-width="1.4"/><line x1="11" y1="20" x2="29" y2="20" stroke="#ca8a04" stroke-width="1.4"/><circle cx="20" cy="24" r="2.2" fill="#854d0e"/></svg>' },  
 { id: 'ct_milk', svg: '<svg viewBox="0 0 40 40"><rect x="13" y="13" width="14" height="18" rx="3" fill="#ffffff" stroke="#e06d9b" stroke-width="1.4"/><path d="M15 13 L18 9 H22 L25 13" fill="#fce7f3" stroke="#e06d9b" stroke-width="1.3"/></svg>' }  
 ]  
 };  
  
 const MARINE_DAY_CATEGORY = {  
 id: 'marine',  
 label: '🌊 Морской',  
 stickers: [  
 { id: 'mr_wave', svg: '<svg viewBox="0 0 40 40"><path d="M7 24 Q13 14 20 21 Q27 28 33 17" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/><path d="M9 17 Q15 10 21 15" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/></svg>' },  
 { id: 'mr_shell', svg: '<svg viewBox="0 0 40 40"><path d="M20 10 C11 10, 8 18, 12 28 H28 C32 18, 29 10, 20 10 Z" fill="#fbcfe8" stroke="#0e7490" stroke-width="1.4"/><path d="M20 11 V28 M14 13 L18 28 M26 13 L22 28" stroke="#0e7490" stroke-width="1.2"/></svg>' },  
 { id: 'mr_lighthouse', svg: '<svg viewBox="0 0 40 40"><polygon points="16,14 24,14 26,31 14,31" fill="#f43f5e"/><rect x="16" y="10" width="8" height="4" rx="1" fill="#fde047"/><path d="M12 31 H28" stroke="#0e7490" stroke-width="2.2" stroke-linecap="round"/></svg>' },  
 { id: 'mr_anchor', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="11" r="2.6" fill="none" stroke="#0e7490" stroke-width="2.2"/><line x1="20" y1="13.5" x2="20" y2="29" stroke="#0e7490" stroke-width="2.4" stroke-linecap="round"/><path d="M11 22 A9 9 0 0 0 29 22" fill="none" stroke="#0e7490" stroke-width="2.4" stroke-linecap="round"/></svg>' },  
 { id: 'mr_jellyfish', svg: '<svg viewBox="0 0 40 40"><path d="M11 20 A9 9 0 0 1 29 20 Z" fill="#67e8f9" stroke="#0891b2" stroke-width="1.3"/><path d="M15 20 V29 M20 20 V31 M25 20 V29" stroke="#22d3ee" stroke-width="1.6" stroke-linecap="round"/></svg>' },  
 { id: 'mr_starfish', svg: '<svg viewBox="0 0 40 40"><polygon points="20,8 23,16 32,16 25,21 28,30 20,25 12,30 15,21 8,16 17,16" fill="#fb923c" stroke="#ea580c" stroke-width="1.2"/></svg>' }  
 ]  
 };  
  
 // Переделываем почтовый набор стикеров: конверты с треугольным язычком внутри и скрепляющей печатью  
 if (POSTAL_DAY_CATEGORY && Array.isArray(POSTAL_DAY_CATEGORY.stickers)) {  
 POSTAL_DAY_CATEGORY.stickers = [  
 { id: 'ps_flap_seal', svg: '<svg viewBox="0 0 40 40"><rect x="7" y="11" width="26" height="18" rx="3" fill="#fffaf0" stroke="#3f6699" stroke-width="1.7"/><polygon points="7,11 33,11 20,23" fill="#e8dfd1" stroke="#3f6699" stroke-width="1.6" stroke-linejoin="round"/><circle cx="20" cy="23" r="4.2" fill="#d94e64" stroke="#ffd97d" stroke-width="1.2"/></svg>' },  
 { id: 'ps_wax_envelope', svg: '<svg viewBox="0 0 40 40"><rect x="7" y="11" width="26" height="18" rx="3" fill="#f7eedc" stroke="#855d3b" stroke-width="1.6"/><polygon points="7,11 33,11 20,22" fill="#ebd8be" stroke="#855d3b" stroke-width="1.5" stroke-linejoin="round"/><circle cx="20" cy="22" r="4.8" fill="#b91c1c" stroke="#fca5a5" stroke-width="1.1"/><polygon points="20,19.3 21,21.2 23,21.5 21.5,22.8 21.9,24.8 20,23.8 18.1,24.8 18.5,22.8 17,21.5 19,21.2" fill="#fde047"/></svg>' },  
 { id: 'ps_blue_letter', svg: '<svg viewBox="0 0 40 40"><rect x="7" y="11" width="26" height="18" rx="3" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><polygon points="7,11 33,11 20,22.5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5" stroke-linejoin="round"/><circle cx="20" cy="22.5" r="4" fill="#dc2626" stroke="#ffffff" stroke-width="1.1"/></svg>' },  
 { id: 'ps_gold_letter', svg: '<svg viewBox="0 0 40 40"><rect x="7" y="11" width="26" height="18" rx="3" fill="#fefce8" stroke="#b45309" stroke-width="1.6"/><polygon points="7,11 33,11 20,22" fill="#fde68a" stroke="#b45309" stroke-width="1.5" stroke-linejoin="round"/><circle cx="20" cy="22" r="4.2" fill="#d94e64" stroke="#fef08a" stroke-width="1.2"/></svg>' },  
 { id: 'ps_stamp', svg: '<svg viewBox="0 0 40 40"><rect x="10" y="9" width="20" height="22" rx="2" fill="#e8f1fa" stroke="#3f6699" stroke-width="1.6" stroke-dasharray="2.5 2"/><rect x="13" y="12" width="14" height="16" rx="1.5" fill="#7aa6db"/><circle cx="20" cy="18" r="3" fill="#ffd966"/></svg>' },  
 { id: 'ps_airmail', svg: '<svg viewBox="0 0 40 40"><rect x="7" y="11" width="26" height="18" rx="3" fill="#ffffff" stroke="#3f6699" stroke-width="1.7"/><polygon points="7,11 33,11 20,22" fill="#f1f5f9" stroke="#3f6699" stroke-width="1.5" stroke-linejoin="round"/><circle cx="20" cy="22" r="4" fill="#e05666"/><rect x="25" y="13" width="5" height="4" fill="#e05666"/></svg>' }  
 ];  
 DAY_STICKER_MAP.clear();  
 [...BASE_DAY_CATEGORIES.flatMap((c) => c.stickers), ...NEW_YEAR_DAY_CATEGORY.stickers, ...BRUTAL_DAY_CATEGORY.stickers, ...LAWN_DAY_CATEGORY.stickers, ...GIRLS_DAY_CATEGORY.stickers, ...POSTAL_DAY_CATEGORY.stickers, ...BIOHAZARD_DAY_CATEGORY.stickers, ...ROYAL_DAY_CATEGORY.stickers, ...CATS_DAY_CATEGORY.stickers, ...MARINE_DAY_CATEGORY.stickers].forEach((st) => {  
 if (!ALL_DAY_STICKERS.some((x) => x.id === st.id)) ALL_DAY_STICKERS.push(st);  
 DAY_STICKER_MAP.set(st.id, st.svg);  
 });  
 }  
  
 GIFT_ITEMS.push(  
 { id: 'royal_gold_aura', icon: '👑', nameRu: 'Золотая корона', nameEn: 'Royal Gold', descRu: 'Royal Black • Сияющее золото', descEn: 'Royal Black • Golden radiance', pack: 'royal' },  
 { id: 'obsidian_edge', icon: '🖤', nameRu: 'Обсидиановый ореол', nameEn: 'Obsidian Edge', descRu: 'Royal Black • Тёмный контур', descEn: 'Royal Black • Dark outline', pack: 'royal' },  
 { id: 'cat_yarn_aura', icon: '🧶', nameRu: 'Клубок с бантиком', nameEn: 'Yarn & Bow', descRu: 'Котята • Нежные клубочки', descEn: 'Cats • Cozy yarn orbit', pack: 'cats' },  
 { id: 'cat_paw_halo', icon: '🐾', nameRu: 'Кошачий нимб', nameEn: 'Kitty Halo', descRu: 'Котята • Мягкое сияние', descEn: 'Cats • Soft kitty glow', pack: 'cats' },  
 { id: 'marine_foam', icon: '🌊', nameRu: 'Морская пена', nameEn: 'Sea Foam', descRu: 'Морской • Брызги и волны', descEn: 'Marine • Ocean waves & foam', pack: 'marine' },  
 { id: 'pearl_shine', icon: '🐚', nameRu: 'Жемчужное сияние', nameEn: 'Pearl Shine', descRu: 'Морской • Перламутровый свет', descEn: 'Marine • Pearl luster', pack: 'marine' }  
 );  
  
 const _origIsGiftUnlocked = isGiftItemUnlockedByPack;  
 isGiftItemUnlockedByPack = function (item) {  
 if (!item) return false;  
 if (item.pack === 'royal') return !!(state.shop && state.shop.royalClaimed);  
 if (item.pack === 'cats') return !!(state.shop && state.shop.catsClaimed);  
 if (item.pack === 'marine') return !!(state.shop && state.shop.marineClaimed);  
 return _origIsGiftUnlocked(item);  
 };  
  
 const _origGetStylePack = getActiveStylePack;  
 getActiveStylePack = function () {  
 if (state.shop && state.shop.royalClaimed && state.shop.royalActive) return 'royal';  
 if (state.shop && state.shop.catsClaimed && state.shop.catsActive) return 'cats';  
 if (state.shop && state.shop.marineClaimed && state.shop.marineActive) return 'marine';  
 return _origGetStylePack();  
 };  
  
 const _origGetCats = getAvailableDayCategories;  
 getAvailableDayCategories = function () {  
 const list = _origGetCats();  
 if (state.shop && state.shop.marineClaimed && state.shop.marineActive) list.unshift(MARINE_DAY_CATEGORY);  
 if (state.shop && state.shop.catsClaimed && state.shop.catsActive) list.unshift(CATS_DAY_CATEGORY);  
 if (state.shop && state.shop.royalClaimed && state.shop.royalActive) list.unshift(ROYAL_DAY_CATEGORY);  
 return list;  
 };  
  
 // Квадратная форма для Royal Black (как в Biohazard), а также кошачьи ушки на существах при активном паке Котят  
 const _origDrawDayThought = drawDayThought;  
 drawDayThought = function (c) {  
 const effPack = getEffectivePack(c);  
 if (effPack === 'royal') {  
 const bobY = Math.sin(c.phase) * 3.5;  
 const drawX = c.x;  
 const drawY = c.y + bobY + c.hopOffset;  
 const r = c.radius;  
 ctx.save();  
 ctx.translate(drawX, drawY);  
 ctx.rotate(c.spinAngle);  
 drawCreatureAuraBack(c, r);  
  
 const g = ctx.createRadialGradient(0, 0, r * 0.4, 0, 0, r + 18);  
 g.addColorStop(0, 'rgba(250, 204, 21, 0.45)');  
 g.addColorStop(1, 'rgba(234, 179, 8, 0)');  
 ctx.fillStyle = g;  
 ctx.beginPath();  
 ctx.arc(0, 0, r + 18, 0, Math.PI * 2);  
 ctx.fill();  
  
 ctx.fillStyle = '#0c0e14';  
 ctx.strokeStyle = '#eab308';  
 ctx.lineWidth = 2.4;  
 ctx.beginPath();  
 ctx.roundRect(-r, -r, r * 2, r * 2, 14);  
 ctx.fill();  
 ctx.stroke();  
  
 // Золотой строгий визор-глазки как в Biohazard (без милой рожицы и без внутренней рамки)  
 ctx.save();  
 ctx.fillStyle = '#090b10';  
 ctx.strokeStyle = '#eab308';  
 ctx.lineWidth = 1.4;  
 ctx.beginPath();  
 ctx.roundRect(-15, 10, 30, 7, 3.5);  
 ctx.fill();  
 ctx.stroke();  
  
 ctx.fillStyle = '#facc15';  
 ctx.beginPath();  
 ctx.roundRect(-11, 12.2, 9, 2.5, 1.2);  
 ctx.roundRect(2, 12.2, 9, 2.5, 1.2);  
 ctx.fill();  
 ctx.restore();  
 ctx.restore();  
 if (c.domEl) {  
 c.domEl.style.transform = `translate3d(${drawX.toFixed(1)}px, ${(drawY - 5).toFixed(1)}px, 0) rotate(${c.spinAngle.toFixed(3)}rad) scale(${c.squashX.toFixed(3)}, ${c.squashY.toFixed(3)})`;  
 }  
 return;  
 }  
  
 _origDrawDayThought(c);  
  
 if (effPack === 'cats') {  
 const bobY = Math.sin(c.phase) * 3.5;  
 const drawX = c.x;  
 const drawY = c.y + bobY + c.hopOffset;  
 const r = c.radius;  
 ctx.save();  
 ctx.translate(drawX, drawY);  
 ctx.rotate(c.spinAngle);  
 // Милые кошачьи ушки с розовой серединкой  
 ctx.fillStyle = '#ffd6e7';  
 ctx.strokeStyle = '#e06d9b';  
 ctx.lineWidth = 1.6;  
 ctx.beginPath();  
 ctx.moveTo(-22, -r + 8); ctx.lineTo(-17, -r - 12); ctx.lineTo(-7, -r + 1); ctx.closePath();  
 ctx.fill(); ctx.stroke();  
  
 ctx.beginPath();  
 ctx.moveTo(22, -r + 8); ctx.lineTo(17, -r - 12); ctx.lineTo(7, -r + 1); ctx.closePath();  
 ctx.fill(); ctx.stroke();  
  
 ctx.fillStyle = '#ff8ec4';  
 ctx.beginPath();  
 ctx.moveTo(-19, -r + 6); ctx.lineTo(-16.5, -r - 7); ctx.lineTo(-10.5, -r + 1); ctx.closePath();  
 ctx.fill();  
 ctx.beginPath();  
 ctx.moveTo(19, -r + 6); ctx.lineTo(16.5, -r - 7); ctx.lineTo(10.5, -r + 1); ctx.closePath();  
 ctx.fill();  
 ctx.restore();  
 }  
 };  
  
 // В Royal Black в мире постоянно вспыхивают золотые искорки и лучики  
 const _origUpdateSim = updateSimulation;  
 updateSimulation = function (dt) {  
 _origUpdateSim(dt);  
 if (state.shop && state.shop.royalClaimed && state.shop.royalActive) {  
 if (Math.random() < dt * 7) {  
 const sx = 40 + Math.random() * Math.max(100, width - 80);  
 const sy = 120 + Math.random() * Math.max(120, height - 220);  
 spawnSparkle(sx, sy, 2, Math.random() < 0.5 ? '#facc15' : '#fef08a');  
 particles.push({  
 x: sx, y: sy,  
 vx: (Math.random() - 0.5) * 0.4,  
 vy: -0.35 - Math.random() * 0.4,  
 symbol: '✦',  
 color: '#eab308',  
 alpha: 0.95,  
 phase: Math.random() * Math.PI * 2,  
 type: 'note'  
 });  
 }  
 }  
 const INTERACTION_CAP_SEC = 3.2;  
 for (const c of creatures) {  
 if (['greeting_joy', 'clash_brawl', 'group_hug', 'flirt_wink'].includes(c.behavior)) {  
 if (c.actionElapsed > INTERACTION_CAP_SEC) {  
 c.partnerId = null;  
 setBehavior(c, 'float', 3.2 + Math.random() * 2.5);  
 }  
 }  
 }  
 };  
  
 // Разные ночные луны и звёзды для разных паков!  
 const nightStars = Array.from({ length: 48 }, () => ({  
 x: Math.random() * 390,  
 y: Math.random() * 844 * 0.72,  
 r: 0.7 + Math.random() * 1.6,  
 phase: Math.random() * Math.PI * 2,  
 spd: 1.4 + Math.random() * 2.2  
 }));  
  
 const nyFieldCritters = Array.from({ length: 5 }, (_, idx) => ({  
 kind: idx % 2 === 0 ? 'ginger' : 'fox',  
 x: 60 + idx * 95,  
 y: 580 + (idx % 3) * 24,  
 vx: (idx % 2 === 0 ? 1 : -1) * 0.55,  
 phase: idx * 1.3  
 }));  
  
 function drawDistinctNightMoon(pack) {  
 const moonX = width - 58;  
 const moonY = 96;  
 ctx.save();  
 if (pack === 'royal') {  
 // Золотой серп с королевскими лучами  
 const g = ctx.createRadialGradient(moonX, moonY, 4, moonX, moonY, 46);  
 g.addColorStop(0, 'rgba(250, 204, 21, 0.42)');  
 g.addColorStop(1, 'rgba(250, 204, 21, 0)');  
 ctx.fillStyle = g;  
 ctx.beginPath(); ctx.arc(moonX, moonY, 46, 0, Math.PI * 2); ctx.fill();  
 ctx.fillStyle = '#facc15';  
 ctx.beginPath();  
 ctx.arc(moonX, moonY, 14, 0.25 * Math.PI, 1.75 * Math.PI);  
 ctx.quadraticCurveTo(moonX + 4, moonY, moonX, moonY + 14 * Math.sin(0.25 * Math.PI));  
 ctx.fill();  
 } else if (pack === 'biohazard') {  
 // Кислотно-зелёная луна-реактор  
 const g = ctx.createRadialGradient(moonX, moonY, 4, moonX, moonY, 44);  
 g.addColorStop(0, 'rgba(163, 230, 53, 0.35)');  
 g.addColorStop(1, 'rgba(163, 230, 53, 0)');  
 ctx.fillStyle = g;  
 ctx.beginPath(); ctx.arc(moonX, moonY, 44, 0, Math.PI * 2); ctx.fill();  
 ctx.strokeStyle = '#a3e635';  
 ctx.lineWidth = 2;  
 ctx.beginPath(); ctx.arc(moonX, moonY, 13, 0, Math.PI * 2); ctx.stroke();  
 ctx.fillStyle = 'rgba(163, 230, 53, 0.28)';  
 ctx.beginPath(); ctx.arc(moonX, moonY, 7, 0, Math.PI * 2); ctx.fill();  
 } else if (pack === 'postal') {  
 // Почтовая полная луна с маркой-окантовкой  
 ctx.fillStyle = 'rgba(254, 243, 199, 0.45)';  
 ctx.beginPath(); ctx.arc(moonX, moonY, 14, 0, Math.PI * 2); ctx.fill();  
 ctx.strokeStyle = 'rgba(217, 78, 100, 0.6)';  
 ctx.setLineDash([3, 3]);  
 ctx.beginPath(); ctx.arc(moonX, moonY, 18, 0, Math.PI * 2); ctx.stroke();  
 ctx.setLineDash([]);  
 } else if (pack === 'marine') {  
 // Морская луна с отражением-волной  
 ctx.fillStyle = 'rgba(125, 211, 252, 0.45)';  
 ctx.beginPath(); ctx.arc(moonX, moonY, 13.5, 0, Math.PI * 2); ctx.fill();  
 ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';  
 ctx.lineWidth = 1.6;  
 ctx.beginPath();  
 ctx.moveTo(moonX - 16, moonY + 19); ctx.quadraticCurveTo(moonX, moonY + 15, moonX + 16, moonY + 19);  
 ctx.stroke();  
 } else if (pack === 'cats' || pack === 'girls') {  
 // Розово-персиковый полумесяц  
 ctx.fillStyle = 'rgba(255, 182, 217, 0.52)';  
 ctx.beginPath(); ctx.arc(moonX, moonY, 13.5, 0, Math.PI * 2); ctx.fill();  
 ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--bg-base').trim() || '#1b1224';  
 ctx.beginPath(); ctx.arc(moonX + 5, moonY - 3, 11.5, 0, Math.PI * 2); ctx.fill();  
 } else {  
 // Базовый мягкий серп  
 const mg = ctx.createRadialGradient(moonX, moonY, 4, moonX, moonY, 40);  
 mg.addColorStop(0, 'rgba(226, 232, 240, 0.28)');  
 mg.addColorStop(1, 'rgba(226, 232, 240, 0)');  
 ctx.fillStyle = mg;  
 ctx.beginPath(); ctx.arc(moonX, moonY, 40, 0, Math.PI * 2); ctx.fill();  
 ctx.fillStyle = 'rgba(241, 245, 249, 0.48)';  
 ctx.beginPath(); ctx.arc(moonX, moonY, 12, 0, Math.PI * 2); ctx.fill();  
 }  
 ctx.restore();  
 }  
  
 function triggerPackClickEffect(c) {  
 if (!c) return;  
 const pack = getEffectivePack(c);  
 const fx = document.createElement('div');  
 fx.className = 'click-fx-ring';  
 fx.style.left = c.x + 'px';  
 fx.style.top = c.y + 'px';  
 fx.style.width = '84px';  
 fx.style.height = '84px';  
  
 if (pack === 'biohazard') {  
 fx.style.border = '3px solid #a3e635';  
 fx.style.background = 'rgba(163, 230, 53, 0.24)';  
 spawnSmokePuff(c.x, c.y, 9, 'rgba(132, 204, 22, 0.75)');  
 spawnBubble(c.x, c.y - 6, false);  
 spawnBubble(c.x + 8, c.y - 12, false);  
 spawnNote(c.x, c.y - 24, '☣️', '#a3e635');  
 } else if (pack === 'postal') {  
 fx.style.border = '3px dashed #3f6699';  
 fx.style.background = 'rgba(217, 78, 100, 0.16)';  
 spawnSparkle(c.x, c.y, 6, '#ffd97d');  
 spawnNote(c.x, c.y - 24, '✉️', '#d94e64');  
 } else if (pack === 'royal') {  
 fx.style.border = '3px solid #eab308';  
 fx.style.background = 'rgba(234, 179, 8, 0.24)';  
 spawnSparkle(c.x, c.y, 12, '#facc15');  
 spawnNote(c.x, c.y - 24, '✦', '#facc15');  
 } else if (pack === 'cats') {  
 fx.style.border = '2.5px solid #ff8ec4';  
 fx.style.background = 'rgba(255, 142, 196, 0.2)';  
 spawnHeartParticle(c.x, c.y - 18, 12);  
 spawnNote(c.x, c.y - 24, '🐾', '#ff699f');  
 } else if (pack === 'marine') {  
 fx.style.border = '3px solid #38bdf8';  
 fx.style.background = 'rgba(56, 189, 248, 0.22)';  
 ripples.push({ x: c.x, y: c.y, r: 10, alpha: 0.95 });  
 spawnBubble(c.x, c.y - 8, false);  
 spawnNote(c.x, c.y - 24, '🌊', '#0284c7');  
 } else if (pack === 'ny') {  
 fx.style.border = '2.5px solid #7dd3fc';  
 fx.style.background = 'rgba(125, 211, 252, 0.2)';  
 spawnFireworkBurst(c.x, c.y - 16);  
 spawnNote(c.x, c.y - 24, '🎄', '#34d399');  
 } else if (pack === 'girls') {  
 fx.style.border = '2.5px solid #ff8ec4';  
 fx.style.background = 'rgba(255, 142, 196, 0.18)';  
 spawnHeartParticle(c.x, c.y - 16, 13);  
 spawnSakuraPetal(c.x, c.y);  
 } else if (pack === 'brutal') {  
 fx.style.border = '3px solid #c2410c';  
 fx.style.background = 'rgba(194, 65, 12, 0.18)';  
 spawnSparkle(c.x, c.y, 7, '#f97316');  
 spawnNote(c.x, c.y - 24, '⚡', '#c2410c');  
 } else if (pack === 'lawn') {  
 fx.style.border = '2.5px solid #4f945c';  
 fx.style.background = 'rgba(79, 148, 92, 0.18)';  
 spawnSparkle(c.x, c.y, 6, '#7ee0a8');  
 spawnNote(c.x, c.y - 24, '🌿', '#4f945c');  
 } else {  
 fx.style.border = '2px solid var(--accent-color)';  
 fx.style.background = 'var(--accent-glow)';  
 spawnSparkle(c.x, c.y, 4, '#ffd97d');  
 }  
 document.body.appendChild(fx);  
 setTimeout(() => fx.remove(), 700);  
 }  
  
 const _origOpenThoughtView = openThoughtViewModal;  
 openThoughtViewModal = function (id) {  
 const c = creatures.find((item) => item.id === id);  
 if (c) triggerPackClickEffect(c);  
 return _origOpenThoughtView(id);  
 };  
 const _origOpenImpView = openImpViewModal;  
 openImpViewModal = function (impId) {  
 const c = creatures.find((item) => item.id === impId);  
 if (c) triggerPackClickEffect(c);  
 return _origOpenImpView(impId);  
 };  
  
 const _origRenderScene = renderScene;  
 renderScene = function () {  
 _origRenderScene();  
 const isNight = state.mode === 'night';  
 const activePack = getActiveStylePack();  
 if (isNight) {  
 ctx.save();  
 for (const st of nightStars) {  
 const sx = (st.x / 390) * width;  
 const sy = (st.y / 844) * height * 0.72;  
 const tw = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(performance.now() * 0.002 * st.spd + st.phase));  
 ctx.fillStyle = `rgba(248, 250, 252, ${tw.toFixed(2)})`;  
 ctx.beginPath();  
 ctx.arc(sx, sy, st.r, 0, Math.PI * 2);  
 ctx.fill();  
 }  
 drawDistinctNightMoon(activePack);  
 ctx.restore();  
 }  
  
 if (isNewYearActive()) {  
 ctx.save();  
 const tx = 52;  
 const ty = height - 122;  
 ctx.fillStyle = '#785236';  
 ctx.fillRect(tx - 4, ty + 24, 8, 10);  
 ctx.fillStyle = '#2e7d5b';  
 ctx.beginPath();  
 ctx.moveTo(tx, ty - 22); ctx.lineTo(tx - 20, ty + 2); ctx.lineTo(tx + 20, ty + 2); ctx.closePath();  
 ctx.fill();  
 ctx.beginPath();  
 ctx.moveTo(tx, ty - 10); ctx.lineTo(tx - 24, ty + 14); ctx.lineTo(tx + 24, ty + 14); ctx.closePath();  
 ctx.fill();  
 ctx.beginPath();  
 ctx.moveTo(tx, ty + 2); ctx.lineTo(tx - 28, ty + 25); ctx.lineTo(tx + 28, ty + 25); ctx.closePath();  
 ctx.fill();  
 ctx.fillStyle = '#ffd966';  
 ctx.beginPath();  
 ctx.arc(tx, ty - 24, 4, 0, Math.PI * 2);  
 ctx.fill();  
  
 for (const cr of nyFieldCritters) {  
 cr.phase += 0.04;  
 cr.x += cr.vx;  
 if (cr.x < 30) { cr.x = 30; cr.vx = Math.abs(cr.vx); }  
 if (cr.x > width - 30) { cr.x = width - 30; cr.vx = -Math.abs(cr.vx); }  
 const cy = Math.min(height - 96, Math.max(150, cr.y)) + Math.sin(cr.phase) * 2.5;  
 ctx.save();  
 ctx.translate(cr.x, cy);  
 if (cr.kind === 'ginger') {  
 ctx.fillStyle = '#c68642';  
 ctx.beginPath();  
 ctx.arc(0, -7, 5, 0, Math.PI * 2);  
 ctx.roundRect(-4.5, -2, 9, 10, 3);  
 ctx.fill();  
 ctx.fillStyle = '#ff6b8b';  
 ctx.beginPath();  
 ctx.arc(0, 1, 1.3, 0, Math.PI * 2);  
 ctx.fill();  
 } else {  
 ctx.fillStyle = '#ea8c55';  
 ctx.beginPath();  
 ctx.ellipse(0, 2, 8.5, 5.5, 0, 0, Math.PI * 2);  
 ctx.arc(cr.vx >= 0 ? 7 : -7, -1, 4.5, 0, Math.PI * 2);  
 ctx.fill();  
 ctx.fillStyle = '#fff7ed';  
 ctx.beginPath();  
 ctx.arc(cr.vx >= 0 ? 10 : -10, -1, 2, 0, Math.PI * 2);  
 ctx.fill();  
 }  
 ctx.restore();  
 }  
 ctx.restore();  
 }  
 };  
  
 // 3-шаговый мастер создания мысли  
 let currentWizardStep = 1;  
 function setWizardStep(step) {  
 currentWizardStep = Math.max(1, Math.min(3, step));  
 document.getElementById('wizardStep1').classList.toggle('active', currentWizardStep === 1);  
 document.getElementById('wizardStep2').classList.toggle('active', currentWizardStep === 2);  
 document.getElementById('wizardStep3').classList.toggle('active', currentWizardStep === 3);  
 document.querySelectorAll('[data-step-dot]').forEach((d) => {  
 d.classList.toggle('active', Number(d.getAttribute('data-step-dot')) === currentWizardStep);  
 });  
 const heading = document.getElementById('thoughtFormHeading');  
 if (editingThoughtId) {  
 heading.textContent = `Изменить • Шаг ${currentWizardStep}/3`;  
 } else if (currentWizardStep === 1) {  
 heading.textContent = 'Шаг 1/3 • Название';  
 } else if (currentWizardStep === 2) {  
 heading.textContent = 'Шаг 2/3 • Описание';  
 } else {  
 heading.textContent = 'Шаг 3/3 • Смайлик';  
 }  
 if (currentWizardStep === 3) renderDayStickerPicker();  
 }  
  
 const _origOpenThoughtForm = openThoughtFormModal;  
 openThoughtFormModal = function (mode, targetId) {  
 _origOpenThoughtForm(mode, targetId);  
 setWizardStep(1);  
 };  
  
 document.getElementById('wizardStep1NextBtn')?.addEventListener('click', () => { setWizardStep(2); playAsmrSound('tap'); });  
 document.getElementById('wizardStep2SkipBtn')?.addEventListener('click', () => { thoughtNoteInput.value = ''; setWizardStep(3); playAsmrSound('tap'); });  
 document.getElementById('wizardStep2NextBtn')?.addEventListener('click', () => { setWizardStep(3); playAsmrSound('tap'); });  
 document.getElementById('wizardStep3BackBtn')?.addEventListener('click', () => { setWizardStep(2); playAsmrSound('tap'); });  
 document.getElementById('wizardStep3ToDescBtn')?.addEventListener('click', () => { setWizardStep(2); playAsmrSound('tap'); });  
 document.querySelectorAll('[data-step-dot]').forEach((dot) => {  
 dot.addEventListener('click', () => { setWizardStep(Number(dot.getAttribute('data-step-dot')) || 1); playAsmrSound('tap'); });  
 });  
  
 // Ник и PIN в стартовом онбординге + бесплатная смена ника в магазине + смена PIN и восстановление в настройках  
 const _origOpenOnboard = openOnboarding;  
 openOnboarding = function (type) {  
 _origOpenOnboard(type);  
 ensureOnlineState();  
 const box = document.getElementById('onboardIdentityBox');  
 const isMainOnboard = !(type && String(type).startsWith('btn_'));  
 if (box) box.style.display = isMainOnboard ? 'block' : 'none';  
 const nInp = document.getElementById('onboardNickInput');  
 const pInp = document.getElementById('onboardPinInput');  
 if (nInp) nInp.value = state.online.nickname || '';  
 if (pInp) pInp.value = state.online.pin || '';  
 };  
  
 const _origOnboardNextHandler = document.getElementById('onboardNextBtn').onclick;  
 document.getElementById('onboardNextBtn')?.addEventListener('click', () => {  
 ensureOnlineState();  
 const nInp = document.getElementById('onboardNickInput');  
 const pInp = document.getElementById('onboardPinInput');  
 const nick = nInp ? nInp.value.trim() : '';  
 const pin = pInp ? pInp.value.trim() : '';  
 if (nick) state.online.nickname = nick;  
 if (pin) state.online.pin = pin;  
 if (nick || pin) saveState();  
 }, true);  
  
 document.getElementById('shopFreeNickSaveBtn')?.addEventListener('click', async () => {  
 ensureOnlineState();  
 const inp = document.getElementById('shopFreeNickInput');  
 const nick = (inp.value || '').trim();  
 if (!nick) {  
 showToast('Введите новый ник');  
 return;  
 }  
 state.online.nickname = nick;  
 saveState();  
 playAsmrSound('spawn');  
 await pushStateToSupabaseCloud(true);  
 showToast(`Ник изменён на «${nick}» (бесплатно) ✦`);  
 });  
  
 document.getElementById('settingsSavePinBtn')?.addEventListener('click', async () => {  
 ensureOnlineState();  
 const inp = document.getElementById('settingsNewPinInput');  
 const pin = (inp.value || '').trim();  
 if (!pin) {  
 showToast('Введите новый PIN-код');  
 return;  
 }  
 state.online.pin = pin;  
 inp.value = '';  
 saveState();  
 playAsmrSound('spawn');  
 await pushStateToSupabaseCloud(true);  
 showToast('Новый PIN-код сохранён ✦');  
 });  
  
 document.getElementById('settingsRestoreAccessBtn')?.addEventListener('click', async () => {  
 const nick = (document.getElementById('settingsRestoreNickInput').value || '').trim();  
 const pin = (document.getElementById('settingsRestorePinInput').value || '').trim();  
 if (!nick || !pin) {  
 showToast('Введите ник и PIN-код');  
 return;  
 }  
 try {  
 const url = `${SUPABASE_REST_URL}/profiles?nickname=ilike.${encodeURIComponent(nick)}&order=updated_at.desc&limit=5`;  
 const res = await fetch(url, { headers: getSupabaseHeaders() });  
 if (!res.ok) { showToast('Ошибка поиска в БД'); return; }  
 const rows = await res.json();  
 const matched = Array.isArray(rows)  
 ? rows.find((r) => r && r.state_json && r.state_json.online && String(r.state_json.online.pin || '') === pin)  
 : null;  
 if (!matched || !matched.state_json) { showToast('Неверный ник или PIN-код'); return; }  
 const restored = matched.state_json;  
 state = Object.assign(defaultState(), restored, {  
 gifts: Object.assign({ lastDropAt: 0, inventory: {} }, restored.gifts || {}),  
 shop: Object.assign(defaultState().shop, restored.shop || {}),  
 day: Object.assign(defaultState().day, restored.day || {}),  
 night: Object.assign(defaultState().night, restored.night || {}),  
 online: Object.assign({ myId: matched.friend_code || state.online.myId, friends: [], inbox: [] }, restored.online || {})  
 });  
 state.online.nickname = nick;  
 state.online.pin = pin;  
 dayPath = [];  
 try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}  
 playAsmrSound('spawn');  
 applyLanguageUI();  
 applyVisualTheme();  
 updateFriendsBadge();  
 renderTopHeader();  
 syncCreaturesWithState();  
 showToast(`Доступ к миру «${nick}» восстановлен ☁️`);  
 } catch (e) {  
 showToast('Ошибка сети при восстановлении');  
 }  
 });  
  
 // Новые паки: Royal Black, Котята с ушками, Морской пак  
 function toggleRoyalPack(enable) {  
 state.shop.royalClaimed = true;  
 state.shop.royalActive = enable;  
 if (enable) {  
 state.day.theme = 'royal_day';  
 state.night.theme = 'royal_night';  
 } else if (getCurrentWorldTheme() === 'royal_day' || getCurrentWorldTheme() === 'royal_night') {  
 setCurrentWorldTheme(state.mode === 'night' ? 'midnight' : 'morning');  
 }  
 saveState();  
 applyVisualTheme();  
 renderThemeCardsInSettings();  
 renderShopUI();  
 }  
 function toggleCatsPack(enable) {  
 state.shop.catsClaimed = true;  
 state.shop.catsActive = enable;  
 if (enable) {  
 state.day.theme = 'cats_day';  
 state.night.theme = 'cats_night';  
 } else if (getCurrentWorldTheme() === 'cats_day' || getCurrentWorldTheme() === 'cats_night') {  
 setCurrentWorldTheme(state.mode === 'night' ? 'midnight' : 'morning');  
 }  
 saveState();  
 applyVisualTheme();  
 renderThemeCardsInSettings();  
 renderShopUI();  
 }  
 function toggleMarinePack(enable) {  
 state.shop.marineClaimed = true;  
 state.shop.marineActive = enable;  
 if (enable) {  
 state.day.theme = 'marine_day';  
 state.night.theme = 'marine_night';  
 } else if (getCurrentWorldTheme() === 'marine_day' || getCurrentWorldTheme() === 'marine_night') {  
 setCurrentWorldTheme(state.mode === 'night' ? 'midnight' : 'morning');  
 }  
 saveState();  
 applyVisualTheme();  
 renderThemeCardsInSettings();  
 renderShopUI();  
 }  
  
 document.getElementById('claimRoyalPackBtn')?.addEventListener('click', () => { toggleRoyalPack(true); playAsmrSound('spawn'); showToast('Royal Black активирован 👑'); });  
 document.getElementById('royalActiveToggleRow')?.addEventListener('click', () => { toggleRoyalPack(!state.shop.royalActive); playAsmrSound('tap'); });  
 document.getElementById('claimCatsPackBtn')?.addEventListener('click', () => { toggleCatsPack(true); playAsmrSound('spawn'); showToast('Пак котят активирован 🐱'); });  
 document.getElementById('catsActiveToggleRow')?.addEventListener('click', () => { toggleCatsPack(!state.shop.catsActive); playAsmrSound('tap'); });  
 document.getElementById('claimMarinePackBtn')?.addEventListener('click', () => { toggleMarinePack(true); playAsmrSound('spawn'); showToast('Морской пак активирован 🌊'); });  
 document.getElementById('marineActiveToggleRow')?.addEventListener('click', () => { toggleMarinePack(!state.shop.marineActive); playAsmrSound('tap'); });  
  
 const _origRenderShop = renderShopUI;  
 renderShopUI = function () {  
 _origRenderShop();  
 ensureOnlineState();  
 const nickInp = document.getElementById('shopFreeNickInput');  
 if (nickInp && document.activeElement !== nickInp) nickInp.value = state.online.nickname || '';  
 document.getElementById('royalClaimBox').style.display = state.shop.royalClaimed ? 'none' : 'block';  
 document.getElementById('royalActiveBox').style.display = state.shop.royalClaimed ? 'flex' : 'none';  
 document.getElementById('royalActiveTogglePill').classList.toggle('on', !!state.shop.royalActive);  
  
 document.getElementById('catsClaimBox').style.display = state.shop.catsClaimed ? 'none' : 'block';  
 document.getElementById('catsActiveBox').style.display = state.shop.catsClaimed ? 'flex' : 'none';  
 document.getElementById('catsActiveTogglePill').classList.toggle('on', !!state.shop.catsActive);  
  
 document.getElementById('marineClaimBox').style.display = state.shop.marineClaimed ? 'none' : 'block';  
 document.getElementById('marineActiveBox').style.display = state.shop.marineClaimed ? 'flex' : 'none';  
 document.getElementById('marineActiveTogglePill').classList.toggle('on', !!state.shop.marineActive);  
 };  
  
 const _origRenderThemes = renderThemeCardsInSettings;  
 renderThemeCardsInSettings = function () {  
 _origRenderThemes();  
 const selector = document.getElementById('themeSelector');  
 const isNight = state.mode === 'night';  
 const cur = getCurrentWorldTheme();  
 const extraThemes = [];  
 if (state.shop?.royalClaimed) extraThemes.push({ id: isNight ? 'royal_night' : 'royal_day', name: '👑 Royal Black', bg: 'radial-gradient(#272414, #050507)' });  
 if (state.shop?.catsClaimed) extraThemes.push({ id: isNight ? 'cats_night' : 'cats_day', name: '🐱 Котята', bg: 'radial-gradient(#fce7f3, #fbcfe8)' });  
 if (state.shop?.marineClaimed) extraThemes.push({ id: isNight ? 'marine_night' : 'marine_day', name: '🌊 Морской', bg: 'radial-gradient(#7dd3fc, #0369a1)' });  
 extraThemes.forEach((t) => {  
 const card = document.createElement('div');  
 card.className = 'theme-card' + (t.id === cur ? ' active' : '');  
 card.innerHTML = `<div class="theme-dot" style="background:${t.bg};"></div><div class="theme-name">${t.name}</div>`;  
 card.addEventListener('click', () => {  
 setCurrentWorldTheme(t.id);  
 saveState();  
 applyVisualTheme();  
 renderThemeCardsInSettings();  
 playAsmrSound('tap');  
 });  
 selector.appendChild(card);  
 });  
 };  
  
 const _origRenderOwned = renderOwnedPacksInSettings;  
 renderOwnedPacksInSettings = function () {  
 _origRenderOwned();  
 const sec = document.getElementById('ownedPacksSection');  
 const list = document.getElementById('ownedPacksList');  
 const extras = [  
 { key: 'royalClaimed', activeKey: 'royalActive', label: '👑 Royal Black', fn: toggleRoyalPack },  
 { key: 'catsClaimed', activeKey: 'catsActive', label: '🐱 Котята с ушками', fn: toggleCatsPack },  
 { key: 'marineClaimed', activeKey: 'marineActive', label: '🌊 Морской пак', fn: toggleMarinePack }  
 ].filter((x) => state.shop && state.shop[x.key]);  
 if (extras.length) {  
 sec.style.display = 'block';  
 extras.forEach((x) => {  
 const row = document.createElement('div');  
 row.className = 'toggle-row';  
 const isOn = !!state.shop[x.activeKey];  
 row.innerHTML = `<span style="font-size:13.5px;font-weight:600;">${x.label}</span><div class="toggle-pill ${isOn ? 'on' : ''}"></div>`;  
 row.addEventListener('click', () => { x.fn(!isOn); renderOwnedPacksInSettings(); playAsmrSound('tap'); });  
 list.appendChild(row);  
 });  
 }  
 };  
  
 document.getElementById('mainSyncArrowsBtn')?.addEventListener('click', async () => {  
 const btn = document.getElementById('mainSyncArrowsBtn');  
 btn.classList.add('spinning');  
 playAsmrSound('tap');  
 await pushStateToSupabaseCloud(true);  
 await pullRecentParcelsFromSupabase();  
 setTimeout(() => btn.classList.remove('spinning'), 650);  
 });  
  
 
  const PACK_STROKE = {
    base:      'rgba(79, 156, 184, 0.82)',
    ny:        'rgba(96, 178, 255, 0.86)',
    brutal:    'rgba(249, 115, 22, 0.86)',
    lawn:      'rgba(74, 222, 128, 0.84)',
    girls:     'rgba(244, 114, 182, 0.86)',
    postal:    'rgba(96, 165, 250, 0.84)',
    biohazard: 'rgba(163, 230, 53, 0.88)',
    royal:     'rgba(250, 204, 21, 0.92)',
    cyberpunk: 'rgba(0, 240, 255, 0.92)',
    cats:      'rgba(244, 154, 194, 0.86)',
    marine:    'rgba(56, 189, 248, 0.88)'
  };

  function drawPackLinkStripes() {
    if (typeof creatures === 'undefined' || !Array.isArray(creatures) || creatures.length < 2) return;
    if (typeof getActiveDaySpace !== 'function' || typeof findThoughtById !== 'function') return;
    const sp = getActiveDaySpace();
    if (!sp || !Array.isArray(sp.thoughts)) return;

    const pack = (typeof getActiveStylePack === 'function') ? getActiveStylePack() : 'base';
    const byId = new Map(creatures.map((c) => [c.id, c]));
    const seen = new Set();

    ctx.save();
    for (const c of creatures) {
      const th = findThoughtById(sp.thoughts, c.id);
      if (!th) continue;
      const rels = Array.isArray(th.relatedIds) ? th.relatedIds : [];
      const opps = Array.isArray(th.oppositeIds) ? th.oppositeIds : [];
      for (const tid of [...rels, ...opps]) {
        const other = byId.get(tid);
        if (!other) continue;
        const pair = [c.id, other.id].sort().join('::');
        if (seen.has(pair)) continue;
        seen.add(pair);

        const isOpp = opps.includes(tid);
        const y1 = c.y + Math.sin(c.phase || 0) * 3.5 + (c.hopOffset || 0);
        const y2 = other.y + Math.sin(other.phase || 0) * 3.5 + (other.hopOffset || 0);
        const mx = (c.x + other.x) * 0.5;
        const my = (y1 + y2) * 0.5 - 14;
        const strokeColor = isOpp
          ? 'rgba(255, 78, 118, 0.9)'
          : (PACK_STROKE[pack] || PACK_STROKE.base);

        // Внешний мягкий светящийся слой
        ctx.save();
        ctx.strokeStyle = strokeColor;
        ctx.shadowColor = strokeColor;
        ctx.shadowBlur = 11;
        ctx.lineWidth = 2.3;
        ctx.lineCap = 'round';
        ctx.setLineDash(isOpp ? [6, 5] : []);
        ctx.beginPath();
        ctx.moveTo(c.x, y1);
        ctx.quadraticCurveTo(mx, my, other.x, y2);
        ctx.stroke();

        // Тонкое яркое ядро линии
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(c.x, y1);
        ctx.quadraticCurveTo(mx, my, other.x, y2);
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  function lockStickerAnchor() {
    if (typeof creatures === 'undefined' || !Array.isArray(creatures)) return;
    for (const c of creatures) {
      if (!c || !c.domEl) continue;
      const bobY = Math.sin(c.phase || 0) * 3.5;
      const hop = c.hopOffset || 0;
      const px = c.x;
      const py = c.y + bobY + hop - 5 * (c.squashY || 1);
      const rot = c.spinAngle || 0;
      const sx = c.squashX || 1;
      const sy = c.squashY || 1;
      c.domEl.style.left = '0px';
      c.domEl.style.top = '0px';
      c.domEl.style.marginLeft = '-18px';
      c.domEl.style.marginTop = '-18px';
      c.domEl.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) rotate(${rot.toFixed(3)}rad) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
    }
  }

  if (typeof renderScene === 'function') {
    const _prevRenderScene = renderScene;
    renderScene = function () {
      _prevRenderScene();
      drawPackLinkStripes();
      lockStickerAnchor();
    };
  }

  
  // --- Рабочие модули: Календарь, Часики напоминания и Теги с лампочками ---
  const TAG_PRESETS = [
    { id: 'none',     label: 'Без тега', color: '' },
    { id: 'content',  label: 'Контент',  color: '#f43f5e' },
    { id: 'tasks',    label: 'Дела',     color: '#22c55e' },
    { id: 'thoughts', label: 'Мысли',    color: '#38bdf8' },
    { id: 'shopping', label: 'Покупки',  color: '#facc15' }
  ];
  let selectedTagId = 'none';
  let activeTagFilter = 'all';

  function getTagObj(tagId) {
    return TAG_PRESETS.find((t) => t.id === tagId) || TAG_PRESETS[0];
  }

  function renderThoughtTagPicker() {
    const wrap = document.getElementById('thoughtTagChips');
    if (!wrap) return;
    wrap.innerHTML = '';
    TAG_PRESETS.forEach((tag) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tag-bulb-chip' + (selectedTagId === tag.id ? ' active' : '');
      if (tag.color) {
        btn.innerHTML = `<span class="tag-bulb-dot" style="background:${tag.color};color:${tag.color};"></span><span>${tag.label}</span>`;
      } else {
        btn.textContent = tag.label;
      }
      btn.addEventListener('click', () => {
        selectedTagId = tag.id;
        renderThoughtTagPicker();
        playAsmrSound('tap');
      });
      wrap.appendChild(btn);
    });
  }

  function renderTagFilterStrip() {
    const strip = document.getElementById('tagFilterStrip');
    if (!strip) return;
    if (state.mode !== 'day') {
      strip.innerHTML = '';
      return;
    }
    strip.innerHTML = '';
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'tag-filter-bulb' + (activeTagFilter === 'all' ? ' active' : '');
    allBtn.title = 'Все мысли';
    allBtn.textContent = '💡';
    allBtn.addEventListener('click', () => {
      activeTagFilter = 'all';
      renderTagFilterStrip();
      syncCreaturesWithState();
      playAsmrSound('tap');
    });
    strip.appendChild(allBtn);

    TAG_PRESETS.filter((t) => t.id !== 'none').forEach((tag) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tag-filter-bulb' + (activeTagFilter === tag.id ? ' active' : '');
      b.title = tag.label;
      b.innerHTML = `<span class="tag-bulb-dot" style="width:11px;height:11px;background:${tag.color};color:${tag.color};"></span>`;
      b.addEventListener('click', () => {
        activeTagFilter = (activeTagFilter === tag.id) ? 'all' : tag.id;
        renderTagFilterStrip();
        syncCreaturesWithState();
        playAsmrSound('tap');
        showToast(activeTagFilter === 'all' ? 'Показаны все мысли' : `Фильтр: 💡 ${tag.label}`);
      });
      strip.appendChild(b);
    });
  }

  // Фильтрация существ по активному тегу + передача tagId на существо
  const _prevSyncCreatures = syncCreaturesWithState;
  syncCreaturesWithState = function (newestId) {
    _prevSyncCreatures(newestId);
    if (state.mode === 'day') {
      const list = getCurrentDayThoughtList();
      const byId = new Map(list.map((t) => [t.id, t]));
      for (let i = creatures.length - 1; i >= 0; i--) {
        const c = creatures[i];
        const th = byId.get(c.id);
        c.tagId = (th && th.tagId) ? th.tagId : 'none';
        c.remindDate = (th && th.remindDate) ? th.remindDate : '';
        c.remindTime = (th && th.remindTime) ? th.remindTime : '';
        if (activeTagFilter !== 'all' && c.tagId !== activeTagFilter) {
          if (c.domEl) c.domEl.remove();
          creatures.splice(i, 1);
        }
      }
    }
  };

  // Отрисовка горящей лампочки тега и значка напоминания на мыслях
  const _prevDrawDayForTags = drawDayThought;
  drawDayThought = function (c) {
    _prevDrawDayForTags(c);
    const hasTag = c.tagId && c.tagId !== 'none';
    const hasRem = !!(c.remindDate || c.remindTime);
    if (!hasTag && !hasRem) return;
    const bobY = Math.sin(c.phase || 0) * 3.5;
    const drawX = c.x;
    const drawY = c.y + bobY + (c.hopOffset || 0);
    const r = c.radius || 34;

    if (hasTag) {
      const tag = getTagObj(c.tagId);
      if (tag && tag.color) {
        const bx = drawX - r * 0.72;
        const by = drawY - r * 0.72;
        const pulse = 0.85 + 0.15 * Math.sin((c.phase || 0) * 3.2);
        ctx.save();
        const g = ctx.createRadialGradient(bx, by, 2, bx, by, 13 * pulse);
        g.addColorStop(0, tag.color);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bx, by, 13 * pulse, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = tag.color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(bx, by, 5.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }


  };

  // --- Часики напоминания в форме мысли ---
  function updateThoughtReminderSummary() {
    const dVal = (document.getElementById('thoughtRemindDate')?.value || '').trim();
    const tVal = (document.getElementById('thoughtRemindTime')?.value || '').trim();
    const sumEl = document.getElementById('thoughtReminderSummary');
    if (!sumEl) return;
    if (!dVal && !tVal) {
      sumEl.textContent = 'Не задано';
    } else {
      const dFmt = dVal ? dVal.split('-').reverse().slice(0, 2).join('.') : 'Сегодня';
      sumEl.textContent = tVal ? `${dFmt} • ${tVal}` : dFmt;
    }
  }

  document.getElementById('toggleThoughtClockBtn')?.addEventListener('click', () => {
    const fields = document.getElementById('thoughtReminderFields');
    if (!fields) return;
    const isHidden = fields.style.display === 'none';
    fields.style.display = isHidden ? 'grid' : 'none';
    if (isHidden) {
      const dInp = document.getElementById('thoughtRemindDate');
      if (dInp && !dInp.value) dInp.value = getLocalDateKey();
      updateThoughtReminderSummary();
    }
    playAsmrSound('tap');
  });
  document.getElementById('thoughtRemindDate')?.addEventListener('change', updateThoughtReminderSummary);
  document.getElementById('thoughtRemindTime')?.addEventListener('change', updateThoughtReminderSummary);

  // --- Часики в ночном мире привычки ---
  function updateHabitTriggerSummary() {
    const fields = document.getElementById('habitTriggerFields');
    const sumEl = document.getElementById('habitTriggerSummary');
    if (!sumEl || !fields) return;
    if (fields.style.display === 'none') {
      sumEl.textContent = 'Выкл';
      return;
    }
    const tm = document.getElementById('habitTriggerTime')?.value || '11:30';
    const rep = document.getElementById('habitTriggerRepeat')?.value === 'once' ? 'Один раз' : 'Каждый день';
    sumEl.textContent = `${tm} • ${rep}`;
  }

  document.getElementById('toggleHabitClockBtn')?.addEventListener('click', () => {
    const fields = document.getElementById('habitTriggerFields');
    if (!fields) return;
    fields.style.display = fields.style.display === 'none' ? 'grid' : 'none';
    updateHabitTriggerSummary();
    playAsmrSound('tap');
  });
  document.getElementById('habitTriggerTime')?.addEventListener('change', updateHabitTriggerSummary);
  document.getElementById('habitTriggerRepeat')?.addEventListener('change', updateHabitTriggerSummary);

  // Сохраняем remindDate, remindTime и tagId при открытии/сохранении мысли
  const _prevOpenThoughtFormForRem = openThoughtFormModal;
  openThoughtFormModal = function (mode, targetId) {
    _prevOpenThoughtFormForRem(mode, targetId);
    const dInp = document.getElementById('thoughtRemindDate');
    const tInp = document.getElementById('thoughtRemindTime');
    const fields = document.getElementById('thoughtReminderFields');
    if (mode === 'edit' && targetId) {
      const th = findThoughtById(getActiveDaySpace().thoughts, targetId);
      if (dInp) dInp.value = (th && th.remindDate) || '';
      if (tInp) tInp.value = (th && th.remindTime) || '';
      if (fields) fields.style.display = (th && (th.remindDate || th.remindTime)) ? 'grid' : 'none';
      selectedTagId = (th && th.tagId) ? th.tagId : 'none';
    } else {
      if (dInp) dInp.value = '';
      if (tInp) tInp.value = '';
      if (fields) fields.style.display = 'none';
      selectedTagId = 'none';
    }
    updateThoughtReminderSummary();
    renderThoughtTagPicker();
  };

  document.getElementById('saveThoughtBtn')?.addEventListener('click', () => {
    const dVal = (document.getElementById('thoughtRemindDate')?.value || '').trim();
    const tVal = (document.getElementById('thoughtRemindTime')?.value || '').trim();
    const list = getCurrentDayThoughtList();
    const target = editingThoughtId
      ? findThoughtById(getActiveDaySpace().thoughts, editingThoughtId)
      : (list.length ? list[list.length - 1] : null);
    if (target) {
      target.remindDate = dVal;
      target.remindTime = tVal;
      target.tagId = selectedTagId || 'none';
      saveState();
      syncCreaturesWithState();
    }
  });

  // Показ тега и напоминания в карточке просмотра мысли
  const _prevOpenThoughtViewForRem = openThoughtViewModal;
  openThoughtViewModal = function (id) {
    _prevOpenThoughtViewForRem(id);
    const th = findThoughtById(getActiveDaySpace().thoughts, id);
    if (!th) return;
    const ageEl = document.getElementById('viewThoughtAge');
    if (!ageEl) return;
    const parts = [];
    if (th.tagId && th.tagId !== 'none') {
      const tg = getTagObj(th.tagId);
      parts.push(`💡 ${tg.label}`);
    }
    if (th.remindDate || th.remindTime) {
      const dFmt = th.remindDate ? th.remindDate.split('-').reverse().slice(0, 2).join('.') : 'Сегодня';
      parts.push(`⏰ ${dFmt}${th.remindTime ? ' ' + th.remindTime : ''}`);
    }
    if (parts.length > 0 && !th.isIncomingParcel) {
      const existing = ageEl.style.display !== 'none' ? ageEl.textContent : '';
      ageEl.textContent = existing ? `${existing} • ${parts.join(' • ')}` : parts.join(' • ');
      ageEl.style.display = 'inline-block';
    }
  };

  // --- Кнопка Календаря внизу экрана + показ дневных напоминаний в календаре ---
  document.getElementById('bottomCalendarBtn')?.addEventListener('click', () => {
    selectedCalDateKey = getLocalDateKey();
    renderCalendarModal();
    calendarModal.classList.add('open');
    playAsmrSound('tap');
  });

  function collectDayRemindersByDate(dateKey) {
    const res = [];
    (state.day.spaces || []).forEach((sp) => {
      const flat = collectAllThoughtsFlat(sp.thoughts || []);
      flat.forEach((th) => {
        if (th.remindDate === dateKey || (!th.remindDate && th.remindTime && dateKey === getLocalDateKey())) {
          res.push({ spaceName: sp.name, thought: th });
        }
      });
    });
    return res;
  }

  const _prevRenderCalendar = renderCalendarModal;
  renderCalendarModal = function () {
    _prevRenderCalendar();
    // Подсветим точки на днях недели, где есть дневные напоминания
    const weekDays = getCurrentWeekDays();
    const cells = document.querySelectorAll('#weekStrip .day-cell');
    weekDays.forEach((d, idx) => {
      const rems = collectDayRemindersByDate(d.dateKey);
      if (rems.length > 0 && cells[idx]) cells[idx].classList.add('has-items');
    });

    // Добавим блок дневных напоминаний в начало calWorldsContainer
    const container = document.getElementById('calWorldsContainer');
    if (!container) return;
    const dayRems = collectDayRemindersByDate(selectedCalDateKey);
    const remGroup = document.createElement('div');
    remGroup.className = 'cal-world-group';
    if (dayRems.length === 0) {
      remGroup.innerHTML = `<div class="cal-world-head"><span>⏰ Напоминания (Мысли)</span><span class="world-count-badge">0</span></div><div style="font-size:12px;color:var(--text-muted);">На этот день напоминаний нет</div>`;
    } else {
      const itemsHtml = dayRems.map((r) => {
        const tg = (r.thought.tagId && r.thought.tagId !== 'none') ? `💡 ${getTagObj(r.thought.tagId).label} • ` : '';
        const tm = r.thought.remindTime ? `${r.thought.remindTime} ` : '';
        return `<span class="cal-imp-chip"><span>⏰ ${tm}${tg}${r.thought.title || 'Мысль'}</span></span>`;
      }).join('');
      remGroup.innerHTML = `<div class="cal-world-head"><span>⏰ Напоминания (Мысли)</span><span class="world-count-badge">${dayRems.length}</span></div><div class="cal-imps-row">${itemsHtml}</div>`;
    }
    container.prepend(remGroup);
  };

  // Обновляем полоску фильтров тегов при перерисовке шапки
  const _prevRenderTopHeader = renderTopHeader;
  renderTopHeader = function () {
    _prevRenderTopHeader();
    renderTagFilterStrip();
  };

  
  // --- Расширение контента v1.2: Пак Киберпанк, новые стикеры под ситуации, новые анимации и ауры ---
  const EXTRA_SITUATION_CATEGORIES = [
    {
      id: 'content_cat',
      label: '🎬 Контент',
      stickers: [
        { id: 'cnt_clapper', svg: '<svg viewBox="0 0 40 40"><rect x="8" y="15" width="24" height="16" rx="2.5" fill="#334155"/><polygon points="8,15 32,15 30,9 10,9" fill="#f43f5e"/><line x1="14" y1="9" x2="12" y2="15" stroke="#fff" stroke-width="2"/><line x1="22" y1="9" x2="20" y2="15" stroke="#fff" stroke-width="2"/><line x1="28" y1="9" x2="26" y2="15" stroke="#fff" stroke-width="2"/></svg>' },
        { id: 'cnt_mic', svg: '<svg viewBox="0 0 40 40"><rect x="15" y="8" width="10" height="15" rx="5" fill="#fb7185" stroke="#be123c" stroke-width="1.4"/><path d="M12 19 A8 8 0 0 0 28 19" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"/><line x1="20" y1="27" x2="20" y2="32" stroke="#475569" stroke-width="2"/><line x1="15" y1="32" x2="25" y2="32" stroke="#475569" stroke-width="2" stroke-linecap="round"/></svg>' },
        { id: 'cnt_play', svg: '<svg viewBox="0 0 40 40"><rect x="8" y="10" width="24" height="20" rx="5" fill="#f43f5e"/><polygon points="17,15 27,20 17,25" fill="#ffffff"/></svg>' },
        { id: 'cnt_script', svg: '<svg viewBox="0 0 40 40"><rect x="10" y="8" width="20" height="24" rx="3" fill="#fffbeb" stroke="#d97706" stroke-width="1.4"/><line x1="14" y1="14" x2="26" y2="14" stroke="#d97706" stroke-width="1.8" stroke-linecap="round"/><line x1="14" y1="19" x2="24" y2="19" stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round"/><line x1="14" y1="24" x2="21" y2="24" stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round"/></svg>' },
        { id: 'cnt_ringlight', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="17" r="8.5" fill="none" stroke="#fde047" stroke-width="3.2"/><line x1="20" y1="26" x2="20" y2="33" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/><line x1="14" y1="33" x2="26" y2="33" stroke="#64748b" stroke-width="2" stroke-linecap="round"/></svg>' },
        { id: 'cnt_trend', svg: '<svg viewBox="0 0 40 40"><path d="M9 28 L16 20 L21 23 L30 12" fill="none" stroke="#f43f5e" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="24,12 30,12 30,18" fill="none" stroke="#f43f5e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
        { id: 'cnt_podcast', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10" fill="none" stroke="#a855f7" stroke-width="1.8" stroke-dasharray="4 3"/><circle cx="20" cy="20" r="6" fill="none" stroke="#c084fc" stroke-width="1.8"/><circle cx="20" cy="20" r="2.6" fill="#a855f7"/></svg>' },
        { id: 'cnt_like', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="#ffe4e6"/><path d="M20 27 C14 23, 12 18, 15 15 C17 13, 19 14.5, 20 16 C21 14.5, 23 13, 25 15 C28 18, 26 23, 20 27 Z" fill="#f43f5e"/></svg>' },
        { id: 'cnt_edit', svg: '<svg viewBox="0 0 40 40"><rect x="8" y="13" width="24" height="14" rx="3" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/><line x1="18" y1="10" x2="18" y2="30" stroke="#f43f5e" stroke-width="2" stroke-linecap="round"/><rect x="11" y="17" width="5" height="6" rx="1" fill="#38bdf8"/><rect x="21" y="17" width="8" height="6" rx="1" fill="#0284c7"/></svg>' },
        { id: 'cnt_idea_bulb', svg: '<svg viewBox="0 0 40 40"><path d="M14 21 A6.5 6.5 0 1 1 26 21 L23.5 26 H16.5 Z" fill="#fef08a" stroke="#eab308" stroke-width="1.5"/><rect x="17" y="27" width="6" height="3.5" rx="1.2" fill="#64748b"/></svg>' }
      ]
    },
    {
      id: 'shopping_cat',
      label: '🛍️ Покупки',
      stickers: [
        { id: 'shp_bag', svg: '<svg viewBox="0 0 40 40"><rect x="10" y="14" width="20" height="17" rx="3.5" fill="#fbbf24" stroke="#d97706" stroke-width="1.4"/><path d="M15 14 V11 A5 5 0 0 1 25 11 V14" fill="none" stroke="#d97706" stroke-width="2"/></svg>' },
        { id: 'shp_cart', svg: '<svg viewBox="0 0 40 40"><polyline points="8,12 13,12 16,24 29,24 31,15 14,15" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="29" r="2.3" fill="#334155"/><circle cx="27" cy="29" r="2.3" fill="#334155"/></svg>' },
        { id: 'shp_card', svg: '<svg viewBox="0 0 40 40"><rect x="8" y="12" width="24" height="16" rx="3" fill="#6366f1"/><rect x="8" y="16" width="24" height="3.5" fill="#312e81"/><rect x="12" y="22" width="6" height="3" rx="0.8" fill="#fde047"/></svg>' },
        { id: 'shp_tag', svg: '<svg viewBox="0 0 40 40"><polygon points="10,12 21,12 31,22 22,31 10,19" fill="#f472b6" stroke="#db2777" stroke-width="1.4" stroke-linejoin="round"/><circle cx="15" cy="17" r="2" fill="#ffffff"/></svg>' },
        { id: 'shp_sneaker', svg: '<svg viewBox="0 0 40 40"><path d="M9 25 H31 V28 H9 Z" fill="#e2e8f0"/><path d="M10 25 L13 16 L19 18 L24 21 L30 22 V25 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2"/></svg>' },
        { id: 'shp_grocery', svg: '<svg viewBox="0 0 40 40"><path d="M11 18 H29 L26 30 H14 Z" fill="#86efac" stroke="#16a34a" stroke-width="1.4"/><circle cx="16" cy="14" r="3.5" fill="#f87171"/><circle cx="23" cy="14" r="3.5" fill="#fde047"/></svg>' },
        { id: 'shp_box', svg: '<svg viewBox="0 0 40 40"><rect x="10" y="14" width="20" height="16" rx="2.5" fill="#fdba74" stroke="#c2410c" stroke-width="1.4"/><line x1="10" y1="20" x2="30" y2="20" stroke="#c2410c" stroke-width="1.4"/><line x1="20" y1="14" x2="20" y2="30" stroke="#fff7ed" stroke-width="2.4"/></svg>' },
        { id: 'shp_phone', svg: '<svg viewBox="0 0 40 40"><rect x="13" y="8" width="14" height="24" rx="3" fill="#1e293b" stroke="#64748b" stroke-width="1.4"/><rect x="15" y="11" width="10" height="16" rx="1" fill="#38bdf8"/><circle cx="20" cy="29.5" r="1.1" fill="#94a3b8"/></svg>' },
        { id: 'shp_receipt', svg: '<svg viewBox="0 0 40 40"><path d="M12 9 H28 V31 L25 29 L22 31 L18 29 L15 31 L12 29 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/><line x1="15" y1="14" x2="25" y2="14" stroke="#64748b" stroke-width="1.6"/><line x1="15" y1="19" x2="23" y2="19" stroke="#94a3b8" stroke-width="1.6"/><line x1="15" y1="24" x2="21" y2="24" stroke="#22c55e" stroke-width="1.8"/></svg>' },
        { id: 'shp_gift', svg: '<svg viewBox="0 0 40 40"><rect x="10" y="16" width="20" height="15" rx="2.5" fill="#a855f7"/><rect x="9" y="13" width="22" height="4" rx="1.2" fill="#c084fc"/><rect x="18.5" y="13" width="3" height="18" fill="#fde047"/></svg>' }
      ]
    },
    {
      id: 'mood_cat',
      label: '✨ Состояния',
      stickers: [
        { id: 'md_energy', svg: '<svg viewBox="0 0 40 40"><polygon points="22,7 11,22 20,22 18,33 29,18 20,18" fill="#facc15" stroke="#ca8a04" stroke-width="1.2" stroke-linejoin="round"/></svg>' },
        { id: 'md_zen', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10.5" fill="#ccfbf1" stroke="#14b8a6" stroke-width="1.5"/><path d="M14 21 Q20 14 26 21 Q20 27 14 21 Z" fill="#2dd4bf"/></svg>' },
        { id: 'md_sport', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10" fill="#fb923c" stroke="#c2410c" stroke-width="1.4"/><path d="M12 16 Q20 22 28 16 M12 24 Q20 18 28 24" fill="none" stroke="#fff7ed" stroke-width="1.5"/></svg>' },
        { id: 'md_coffee', svg: '<svg viewBox="0 0 40 40"><path d="M11 16 H26 V24 A7.5 7.5 0 0 1 11 24 Z" fill="#b45309"/><path d="M26 18 H29 A2.5 2.5 0 0 1 29 23 H26" fill="none" stroke="#b45309" stroke-width="1.8"/><path d="M16 11 Q17 8 15 6 M21 11 Q22 8 20 6" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round"/></svg>' },
        { id: 'md_sleep', svg: '<svg viewBox="0 0 40 40"><path d="M23 9 A10 10 0 1 0 30 26 A8 8 0 1 1 23 9 Z" fill="#818cf8"/><text x="24" y="16" font-size="8" font-weight="800" fill="#c7d2fe">z</text></svg>' },
        { id: 'md_party', svg: '<svg viewBox="0 0 40 40"><polygon points="10,30 16,12 28,24" fill="#f472b6" stroke="#db2777" stroke-width="1.3" stroke-linejoin="round"/><circle cx="25" cy="11" r="2.2" fill="#facc15"/><circle cx="30" cy="16" r="2" fill="#38bdf8"/></svg>' },
        { id: 'md_travel', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10.5" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/><path d="M11 20 H29 M20 10 V30" stroke="#0284c7" stroke-width="1.3"/></svg>' },
        { id: 'md_check', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="#dcfce7" stroke="#22c55e" stroke-width="1.6"/><polyline points="14,20 18.5,24.5 26.5,15.5" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
        { id: 'md_fire', svg: '<svg viewBox="0 0 40 40"><path d="M20 8 C26 15, 29 20, 27 26 A8 8 0 0 1 13 26 C11 20, 15 15, 20 8 Z" fill="#f97316"/><path d="M20 17 C23 21, 24 24, 23 27 A4 4 0 0 1 17 27 C16 24, 17 21, 20 17 Z" fill="#fde047"/></svg>' },
        { id: 'md_music', svg: '<svg viewBox="0 0 40 40"><circle cx="14" cy="26" r="3.5" fill="#ec4899"/><circle cx="26" cy="23" r="3.5" fill="#ec4899"/><path d="M17.5 26 V12 L29.5 9 V23" fill="none" stroke="#ec4899" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' }
      ]
    }
  ];

  // Пак Cyberpunk: 12 неоновых стикеров
  const CYBERPUNK_DAY_CATEGORY = {
    id: 'cyberpunk',
    label: '⚡ Киберпанк',
    stickers: [
      { id: 'cyb_visor', svg: '<svg viewBox="0 0 40 40"><rect x="7" y="13" width="26" height="14" rx="4" fill="#0f0a1e" stroke="#00f0ff" stroke-width="1.8"/><rect x="11" y="17" width="18" height="6" rx="2" fill="#ff2a85"/><line x1="13" y1="20" x2="27" y2="20" stroke="#00f0ff" stroke-width="1.4"/></svg>' },
      { id: 'cyb_chip', svg: '<svg viewBox="0 0 40 40"><rect x="12" y="12" width="16" height="16" rx="2.5" fill="#160c2e" stroke="#00f0ff" stroke-width="1.6"/><rect x="16" y="16" width="8" height="8" rx="1" fill="#ff2a85"/><path d="M16 8 V12 M24 8 V12 M16 28 V32 M24 28 V32 M8 16 H12 M8 24 H12 M28 16 H32 M28 24 H32" stroke="#00f0ff" stroke-width="1.8" stroke-linecap="round"/></svg>' },
      { id: 'cyb_katana', svg: '<svg viewBox="0 0 40 40"><line x1="10" y1="30" x2="29" y2="11" stroke="#00f0ff" stroke-width="2.8" stroke-linecap="round"/><line x1="13" y1="22" x2="18" y2="27" stroke="#ff2a85" stroke-width="2.6" stroke-linecap="round"/></svg>' },
      { id: 'cyb_drone', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="7" fill="#160c2e" stroke="#00f0ff" stroke-width="1.6"/><circle cx="20" cy="20" r="2.8" fill="#ff2a85"/><line x1="8" y1="14" x2="14" y2="17" stroke="#00f0ff" stroke-width="1.8"/><line x1="32" y1="14" x2="26" y2="17" stroke="#00f0ff" stroke-width="1.8"/></svg>' },
      { id: 'cyb_skull', svg: '<svg viewBox="0 0 40 40"><rect x="11" y="10" width="18" height="16" rx="6" fill="#160c2e" stroke="#ff2a85" stroke-width="1.6"/><rect x="14" y="25" width="12" height="5" rx="1.5" fill="#160c2e" stroke="#ff2a85" stroke-width="1.4"/><circle cx="16.5" cy="18" r="2.2" fill="#00f0ff"/><circle cx="23.5" cy="18" r="2.2" fill="#00f0ff"/></svg>' },
      { id: 'cyb_battery', svg: '<svg viewBox="0 0 40 40"><rect x="12" y="11" width="16" height="20" rx="2.5" fill="#0f0a1e" stroke="#00f0ff" stroke-width="1.6"/><rect x="17" y="8" width="6" height="3" fill="#00f0ff"/><rect x="15" y="15" width="10" height="4" fill="#ff2a85"/><rect x="15" y="21" width="10" height="4" fill="#00f0ff"/></svg>' },
      { id: 'cyb_city', svg: '<svg viewBox="0 0 40 40"><rect x="9" y="18" width="6" height="13" fill="#1e1b4b" stroke="#00f0ff" stroke-width="1.2"/><rect x="17" y="11" width="7" height="20" fill="#1e1b4b" stroke="#ff2a85" stroke-width="1.2"/><rect x="26" y="15" width="5" height="16" fill="#1e1b4b" stroke="#00f0ff" stroke-width="1.2"/></svg>' },
      { id: 'cyb_gamepad', svg: '<svg viewBox="0 0 40 40"><rect x="8" y="14" width="24" height="13" rx="6" fill="#160c2e" stroke="#00f0ff" stroke-width="1.6"/><line x1="14" y1="18" x2="14" y2="23" stroke="#ff2a85" stroke-width="2"/><line x1="11.5" y1="20.5" x2="16.5" y2="20.5" stroke="#ff2a85" stroke-width="2"/><circle cx="25" cy="19" r="1.5" fill="#00f0ff"/><circle cx="28" cy="21.5" r="1.5" fill="#ff2a85"/></svg>' },
      { id: 'cyb_server', svg: '<svg viewBox="0 0 40 40"><rect x="11" y="9" width="18" height="22" rx="2.5" fill="#0f0a1e" stroke="#00f0ff" stroke-width="1.5"/><line x1="14" y1="15" x2="26" y2="15" stroke="#ff2a85" stroke-width="2"/><line x1="14" y1="20" x2="26" y2="20" stroke="#00f0ff" stroke-width="2"/><line x1="14" y1="25" x2="22" y2="25" stroke="#a855f7" stroke-width="2"/></svg>' },
      { id: 'cyb_bolt', svg: '<svg viewBox="0 0 40 40"><polygon points="22,7 10,22 19,22 17,33 30,17 21,17" fill="#00f0ff" stroke="#ff2a85" stroke-width="1.3" stroke-linejoin="round"/></svg>' },
      { id: 'cyb_holo', svg: '<svg viewBox="0 0 40 40"><polygon points="20,9 30,27 10,27" fill="none" stroke="#00f0ff" stroke-width="2" stroke-linejoin="round"/><circle cx="20" cy="21" r="3" fill="#ff2a85"/></svg>' },
      { id: 'cyb_helmet', svg: '<svg viewBox="0 0 40 40"><path d="M11 22 A9 9 0 0 1 29 22 V28 H11 Z" fill="#160c2e" stroke="#00f0ff" stroke-width="1.6"/><rect x="13" y="18" width="14" height="5" rx="2" fill="#ff2a85"/></svg>' }
    ]
  };

  // Обогащаем существующие паки, в которых было мало стикеров (Royal, Cats, Marine, Postal)
  if (ROYAL_DAY_CATEGORY && ROYAL_DAY_CATEGORY.stickers.length < 12) {
    ROYAL_DAY_CATEGORY.stickers.push(
      { id: 'ry_lion', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10" fill="#18181b" stroke="#eab308" stroke-width="2"/><polygon points="20,12 24,18 20,27 16,18" fill="#facc15"/></svg>' },
      { id: 'ry_sword', svg: '<svg viewBox="0 0 40 40"><line x1="20" y1="8" x2="20" y2="30" stroke="#fef08a" stroke-width="2.6" stroke-linecap="round"/><line x1="13" y1="24" x2="27" y2="24" stroke="#eab308" stroke-width="2.6" stroke-linecap="round"/></svg>' },
      { id: 'ry_goblet', svg: '<svg viewBox="0 0 40 40"><path d="M13 10 H27 L24 20 A4 4 0 0 1 16 20 Z" fill="#eab308"/><line x1="20" y1="23" x2="20" y2="30" stroke="#eab308" stroke-width="2.4"/><line x1="15" y1="30" x2="25" y2="30" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round"/></svg>' },
      { id: 'ry_watch', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="9.5" fill="#090b10" stroke="#eab308" stroke-width="2"/><line x1="20" y1="20" x2="20" y2="14" stroke="#facc15" stroke-width="1.8" stroke-linecap="round"/><line x1="20" y1="20" x2="25" y2="20" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/></svg>' },
      { id: 'ry_star', svg: '<svg viewBox="0 0 40 40"><polygon points="20,7 23,16 32,16 25,22 27,31 20,26 13,31 15,22 8,16 17,16" fill="#0c0e14" stroke="#eab308" stroke-width="1.8"/></svg>' },
      { id: 'ry_seal', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10" fill="#eab308"/><circle cx="20" cy="20" r="6" fill="#090b10"/><circle cx="20" cy="20" r="2.5" fill="#fef08a"/></svg>' }
    );
  }
  if (CATS_DAY_CATEGORY && CATS_DAY_CATEGORY.stickers.length < 12) {
    CATS_DAY_CATEGORY.stickers.push(
      { id: 'ct_box', svg: '<svg viewBox="0 0 40 40"><rect x="10" y="17" width="20" height="14" rx="2.5" fill="#f5d0a9" stroke="#c08457" stroke-width="1.4"/><polygon points="14,17 16,11 19,17" fill="#ffd6e7"/><polygon points="26,17 24,11 21,17" fill="#ffd6e7"/></svg>' },
      { id: 'ct_mouse', svg: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="22" rx="8" ry="6" fill="#cbd5e1"/><circle cx="14" cy="16" r="3" fill="#cbd5e1"/><circle cx="26" cy="16" r="3" fill="#cbd5e1"/><circle cx="20" cy="23" r="1.4" fill="#fb7185"/></svg>' },
      { id: 'ct_heart_paw', svg: '<svg viewBox="0 0 40 40"><path d="M20 30 C12 24, 9 18, 13 14 C16 11, 19 13, 20 15 C21 13, 24 11, 27 14 C31 18, 28 24, 20 30 Z" fill="#ff8ec4"/><circle cx="20" cy="21" r="2.5" fill="#fff"/></svg>' },
      { id: 'ct_crown', svg: '<svg viewBox="0 0 40 40"><polygon points="10,26 12,15 17,20 20,12 23,20 28,15 30,26" fill="#fde047" stroke="#e06d9b" stroke-width="1.3"/></svg>' },
      { id: 'ct_pillow', svg: '<svg viewBox="0 0 40 40"><rect x="9" y="13" width="22" height="15" rx="6" fill="#fbcfe8" stroke="#db2777" stroke-width="1.3"/><circle cx="20" cy="20.5" r="2.2" fill="#db2777"/></svg>' },
      { id: 'ct_star', svg: '<svg viewBox="0 0 40 40"><polygon points="20,8 23,16 32,16 25,21 27,30 20,25 13,30 15,21 8,16 17,16" fill="#ffd6e7" stroke="#e06d9b" stroke-width="1.3"/></svg>' }
    );
  }
  if (MARINE_DAY_CATEGORY && MARINE_DAY_CATEGORY.stickers.length < 12) {
    MARINE_DAY_CATEGORY.stickers.push(
      { id: 'mr_octopus', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="17" r="8" fill="#f472b6"/><path d="M13 24 Q11 29 14 31 M18 25 V31 M22 25 V31 M27 24 Q29 29 26 31" stroke="#f472b6" stroke-width="2.2" stroke-linecap="round"/></svg>' },
      { id: 'mr_coral', svg: '<svg viewBox="0 0 40 40"><path d="M20 31 V16 M20 23 L13 17 M20 20 L27 14 M15 19 L14 13" fill="none" stroke="#fb7185" stroke-width="3" stroke-linecap="round"/></svg>' },
      { id: 'mr_pearl', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="9.5" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.6"/><circle cx="17" cy="17" r="2.6" fill="#ffffff"/></svg>' },
      { id: 'mr_boat', svg: '<svg viewBox="0 0 40 40"><polygon points="20,10 20,23 11,23" fill="#ffffff"/><polygon points="21,12 29,23 21,23" fill="#38bdf8"/><polygon points="9,25 31,25 27,30 13,30" fill="#0e7490"/></svg>' },
      { id: 'mr_compass', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10.5" fill="#ecfeff" stroke="#0e7490" stroke-width="1.6"/><polygon points="20,12 23,20 20,28 17,20" fill="#0284c7"/></svg>' },
      { id: 'mr_turtle', svg: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="21" rx="9" ry="7" fill="#34d399" stroke="#047857" stroke-width="1.4"/><circle cx="30" cy="20" r="3" fill="#6ee7b7"/></svg>' }
    );
  }
  if (POSTAL_DAY_CATEGORY && POSTAL_DAY_CATEGORY.stickers.length < 12) {
    POSTAL_DAY_CATEGORY.stickers.push(
      { id: 'ps_parcel_new', svg: '<svg viewBox="0 0 40 40"><rect x="9" y="11" width="22" height="18" rx="3" fill="#d9a875" stroke="#855d3b" stroke-width="1.5"/><line x1="20" y1="11" x2="20" y2="29" stroke="#fef3c7" stroke-width="3"/></svg>' },
      { id: 'ps_mailbox_new', svg: '<svg viewBox="0 0 40 40"><path d="M11 19 A9 9 0 0 1 29 19 V27 H11 Z" fill="#3f6699"/><rect x="18" y="27" width="4" height="6" fill="#64748b"/></svg>' },
      { id: 'ps_pigeon_new', svg: '<svg viewBox="0 0 40 40"><path d="M11 23 C12 16, 21 15, 25 19 L31 16 L28 23 C25 27, 14 27, 11 23 Z" fill="#e2e8f0" stroke="#475569" stroke-width="1.3"/></svg>' },
      { id: 'ps_postmark_new', svg: '<svg viewBox="0 0 40 40"><circle cx="17" cy="20" r="8" fill="none" stroke="#3f6699" stroke-width="1.8"/><path d="M24 16 Q28 14 32 16 M24 20 Q28 18 32 20 M24 24 Q28 22 32 24" fill="none" stroke="#3f6699" stroke-width="1.6" stroke-linecap="round"/></svg>' },
      { id: 'ps_barcode_new', svg: '<svg viewBox="0 0 40 40"><rect x="9" y="11" width="22" height="18" rx="3" fill="#ffffff" stroke="#3f6699" stroke-width="1.4"/><path d="M13 15 V25 M16 15 V25 M19 15 V25 M23 15 V25 M26 15 V25" stroke="#1e293b" stroke-width="1.6"/></svg>' },
      { id: 'ps_van_new', svg: '<svg viewBox="0 0 40 40"><rect x="8" y="14" width="17" height="12" rx="2.5" fill="#3f6699"/><path d="M25 17 H30 L32 21 V26 H25 Z" fill="#6ea4e8"/><circle cx="14" cy="27" r="3" fill="#1e293b"/><circle cx="28" cy="27" r="3" fill="#1e293b"/></svg>' }
    );
  }

  // Регистрируем все новые стикеры в DAY_STICKER_MAP и ALL_DAY_STICKERS
  [...EXTRA_SITUATION_CATEGORIES, CYBERPUNK_DAY_CATEGORY, ROYAL_DAY_CATEGORY, CATS_DAY_CATEGORY, MARINE_DAY_CATEGORY, POSTAL_DAY_CATEGORY].forEach((cat) => {
    cat.stickers.forEach((st) => {
      if (!ALL_DAY_STICKERS.some((x) => x.id === st.id)) ALL_DAY_STICKERS.push(st);
      DAY_STICKER_MAP.set(st.id, st.svg);
    });
  });

  // Новые ауры/рамки для Киберпанка
  GIFT_ITEMS.push(
    { id: 'cyber_neon_grid', icon: '⚡', nameRu: 'Неоновая сетка', nameEn: 'Neon Grid', descRu: 'Киберпанк • Циановое неоновое поле', descEn: 'Cyberpunk • Cyan neon field', pack: 'cyberpunk' },
    { id: 'cyber_glitch_ring', icon: '👾', nameRu: 'Глитч-контур', nameEn: 'Glitch Ring', descRu: 'Киберпанк • RGB-смещение по контуру', descEn: 'Cyberpunk • RGB contour glitch', pack: 'cyberpunk' }
  );

  // Реальная отрисовка всех новых аур/рамок (Royal, Cats, Marine, Cyberpunk)
  const _prevDrawAuraBack = drawCreatureAuraBack;
  drawCreatureAuraBack = function (c, r) {
    _prevDrawAuraBack(c, r);
    const aura = c.aura || 'none';
    const effPack = getEffectivePack(c);
    const isSq = ['brutal', 'postal', 'biohazard', 'royal', 'cyberpunk'].includes(effPack);
    ctx.save();
    if (aura === 'cyber_neon_grid') {
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.85)';
      ctx.lineWidth = 2.6;
      strokeCreatureContour(r + 4, isSq);
      ctx.strokeStyle = 'rgba(255, 42, 133, 0.65)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([6, 4]);
      strokeCreatureContour(r + 9, isSq);
      ctx.setLineDash([]);
    } else if (aura === 'cyber_glitch_ring') {
      const shift = Math.sin((c.phase || 0) * 14) * 3.2;
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.82)';
      ctx.lineWidth = 2.4;
      ctx.save(); ctx.translate(shift, -1); strokeCreatureContour(r + 4, isSq); ctx.restore();
      ctx.strokeStyle = 'rgba(255, 42, 133, 0.82)';
      ctx.lineWidth = 2.4;
      ctx.save(); ctx.translate(-shift, 1); strokeCreatureContour(r + 4, isSq); ctx.restore();
    } else if (aura === 'royal_gold_aura') {
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.9)';
      ctx.lineWidth = 3;
      strokeCreatureContour(r + 4, isSq);
      for (let i = 0; i < 6; i++) {
        const ang = (c.phase || 0) * 0.7 + (i * Math.PI) / 3;
        const pt = getContourPoint(ang, r + 10, isSq);
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(pt.x, pt.y, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    } else if (aura === 'obsidian_edge') {
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.lineWidth = 5;
      strokeCreatureContour(r + 3, isSq);
      ctx.strokeStyle = 'rgba(234, 179, 8, 0.75)';
      ctx.lineWidth = 1.4;
      strokeCreatureContour(r + 6, isSq);
    } else if (aura === 'cat_yarn_aura' || aura === 'cat_paw_halo') {
      ctx.strokeStyle = 'rgba(244, 154, 194, 0.78)';
      ctx.lineWidth = 2.6;
      strokeCreatureContour(r + 4, isSq);
      for (let i = 0; i < 4; i++) {
        const ang = (c.phase || 0) * 0.9 + (i * Math.PI) / 2;
        const pt = getContourPoint(ang, r + 9, isSq);
        ctx.fillStyle = '#ff8ec4';
        ctx.beginPath(); ctx.arc(pt.x, pt.y, 3.2, 0, Math.PI * 2); ctx.fill();
      }
    } else if (aura === 'marine_foam' || aura === 'pearl_shine') {
      ctx.strokeStyle = aura === 'marine_foam' ? 'rgba(56, 189, 248, 0.8)' : 'rgba(224, 242, 254, 0.9)';
      ctx.lineWidth = 2.6;
      strokeCreatureContour(r + 4, isSq);
      for (let i = 0; i < 5; i++) {
        const ang = (c.phase || 0) * 0.8 + (i * Math.PI * 2) / 5;
        const pt = getContourPoint(ang, r + 9, isSq);
        ctx.fillStyle = '#bae6fd';
        ctx.beginPath(); ctx.arc(pt.x, pt.y, 2.8, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  };

  // Новые анимации для Киберпанка и обогащение остальных паков
  const CYBERPUNK_BEHAVIORS = ['cyb_glitch', 'cyb_scanline', 'cyb_overclock', 'cyb_holo_pulse', 'cyb_drone_orbit', 'cyb_matrix_rain'];
  POSTAL_BEHAVIORS.push('ps_wax_drop', 'ps_parcel_bounce');
  BIOHAZARD_BEHAVIORS.push('bh_bio_surge', 'bh_alarm_blink');

  const CYBERPUNK_SPECIAL_IMPS = [
    { type: 'cyb_runner', label: 'Нетраннер', tint: '#00f0ff', stickerId: 'cyb_visor' },
    { type: 'cyb_glitch_imp', label: 'Глитч-бесёнок', tint: '#ff2a85', stickerId: 'cyb_skull' },
    { type: 'cyb_drone_imp', label: 'Кибер-дрон', tint: '#a855f7', stickerId: 'cyb_drone' }
  ];

  function isCyberpunkActive() {
    return !!(state.shop && state.shop.cyberpunkClaimed && state.shop.cyberpunkActive);
  }

  const _prevIsGiftUnlocked2 = isGiftItemUnlockedByPack;
  isGiftItemUnlockedByPack = function (item) {
    if (item && item.pack === 'cyberpunk') return !!(state.shop && state.shop.cyberpunkClaimed);
    return _prevIsGiftUnlocked2(item);
  };

  const _prevGetStylePack2 = getActiveStylePack;
  getActiveStylePack = function () {
    if (isCyberpunkActive()) return 'cyberpunk';
    return _prevGetStylePack2();
  };

  const _prevGetCats2 = getAvailableDayCategories;
  getAvailableDayCategories = function () {
    const list = [..._prevGetCats2(), ...EXTRA_SITUATION_CATEGORIES];
    if (isCyberpunkActive()) list.unshift(CYBERPUNK_DAY_CATEGORY);
    return list;
  };

  const _prevPickNextBehavior = pickNextBehavior;
  pickNextBehavior = function (c) {
    if (c.behavior === 'float' && isCyberpunkActive() && Math.random() < 0.55) {
      setBehavior(c, CYBERPUNK_BEHAVIORS[Math.floor(Math.random() * CYBERPUNK_BEHAVIORS.length)], 4.0);
      return;
    }
    return _prevPickNextBehavior(c);
  };

  const _prevMakeRandomImp = makeRandomImpData;
  makeRandomImpData = function () {
    if (isCyberpunkActive() && Math.random() < 0.65) {
      const spec = CYBERPUNK_SPECIAL_IMPS[Math.floor(Math.random() * CYBERPUNK_SPECIAL_IMPS.length)];
      return {
        id: `imp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        stickerId: spec.stickerId,
        hornStyle: 'straight',
        tint: spec.tint,
        packVariant: spec.type,
        packLabel: spec.label,
        sourcePack: 'cyberpunk',
        createdAt: Date.now()
      };
    }
    return _prevMakeRandomImp();
  };

  // Анимации Киберпанка в цикле симуляции
  const _prevUpdateSimCyb = updateSimulation;
  updateSimulation = function (dt) {
    _prevUpdateSimCyb(dt);
    for (const c of creatures) {
      if (c.isDragging) continue;
      if (c.behavior === 'cyb_glitch') {
        c.x += (Math.random() - 0.5) * 2.6;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnSparkle(c.x + (Math.random() - 0.5) * 32, c.y + (Math.random() - 0.5) * 32, 2, Math.random() < 0.5 ? '#00f0ff' : '#ff2a85');
          c.auxTimer = 0.28;
        }
      } else if (c.behavior === 'cyb_overclock' || c.behavior === 'cyb_holo_pulse') {
        c.hopOffset = -Math.abs(Math.sin(c.actionElapsed * 9)) * 4.5;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnNote(c.x + (Math.random() - 0.5) * 24, c.y - 24, Math.random() < 0.5 ? '⚡' : '01', '#00f0ff');
          c.auxTimer = 0.55;
        }
      } else if (c.behavior === 'cyb_matrix_rain' || c.behavior === 'cyb_scanline') {
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnNote(c.x + (Math.random() - 0.5) * 28, c.y - 26, Math.random() < 0.5 ? '1' : '0', '#ff2a85');
          c.auxTimer = 0.35;
        }
      } else if (c.behavior === 'cyb_drone_orbit') {
        c.spinAngle = Math.sin(c.actionElapsed * 5) * 0.16;
      }
    }
  };

  // Квадратные мысли Киберпанка (в стиле Royal Black и Tiny Brutal)
  const _prevDrawDayCyb = drawDayThought;
  drawDayThought = function (c) {
    const effPack = getEffectivePack(c);
    if (effPack === 'cyberpunk') {
      const bobY = Math.sin(c.phase) * 3.5;
      const drawX = c.x;
      const drawY = c.y + bobY + c.hopOffset;
      const r = c.radius;
      ctx.save();
      ctx.translate(drawX, drawY);
      ctx.rotate(c.spinAngle);
      drawCreatureAuraBack(c, r);

      const g = ctx.createRadialGradient(0, 0, r * 0.4, 0, 0, r + 20);
      g.addColorStop(0, 'rgba(0, 240, 255, 0.36)');
      g.addColorStop(0.6, 'rgba(255, 42, 133, 0.18)');
      g.addColorStop(1, 'rgba(0, 240, 255, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, r + 20, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0e091c';
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(-r, -r, r * 2, r * 2, 13);
      ctx.fill();
      ctx.stroke();

      // Неоновая нижняя полоса-акцент
      ctx.strokeStyle = '#ff2a85';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-r + 10, -r + 5);
      ctx.lineTo(r - 10, -r + 5);
      ctx.stroke();

      // Кибер-визор (строгие неоновые глазки)
      ctx.fillStyle = '#070410';
      ctx.strokeStyle = '#ff2a85';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-16, 10, 32, 7.5, 3.5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#00f0ff';
      ctx.beginPath();
      ctx.roundRect(-12, 12.4, 10, 2.6, 1.2);
      ctx.roundRect(2, 12.4, 10, 2.6, 1.2);
      ctx.fill();

      ctx.restore();
      if (c.domEl) {
        c.domEl.style.transform = `translate3d(${drawX.toFixed(1)}px, ${(drawY - 5).toFixed(1)}px, 0) rotate(${c.spinAngle.toFixed(3)}rad) scale(${c.squashX.toFixed(3)}, ${c.squashY.toFixed(3)})`;
      }
      return;
    }
    _prevDrawDayCyb(c);
  };

  // Квадратные шалости Киберпанка в ночном режиме
  const _prevDrawNightCyb = drawNightImp;
  drawNightImp = function (c) {
    const effPack = getEffectivePack(c);
    if (effPack === 'cyberpunk') {
      const bobY = Math.sin(c.phase) * 3.5;
      const drawX = c.x;
      const drawY = c.y + bobY + c.hopOffset;
      const r = c.radius;
      ctx.save();
      ctx.translate(drawX, drawY);
      ctx.rotate(c.spinAngle);
      drawCreatureAuraBack(c, r);

      // Кибер-рожки
      ctx.fillStyle = '#ff2a85';
      ctx.beginPath();
      ctx.moveTo(-14, -r + 4); ctx.lineTo(-20, -r - 12); ctx.lineTo(-8, -r + 2); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(14, -r + 4); ctx.lineTo(20, -r - 12); ctx.lineTo(8, -r + 2); ctx.closePath(); ctx.fill();

      ctx.fillStyle = '#090514';
      ctx.strokeStyle = '#ff2a85';
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.roundRect(-r, -r, r * 2, r * 2, 13);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#00f0ff';
      ctx.beginPath();
      ctx.roundRect(-12, 12, 10, 2.8, 1.2);
      ctx.roundRect(2, 12, 10, 2.8, 1.2);
      ctx.fill();

      ctx.restore();
      if (c.domEl) {
        c.domEl.style.transform = `translate3d(${drawX.toFixed(1)}px, ${(drawY - 5).toFixed(1)}px, 0) rotate(${c.spinAngle.toFixed(3)}rad) scale(${c.squashX.toFixed(3)}, ${c.squashY.toFixed(3)})`;
      }
      return;
    }
    _prevDrawNightCyb(c);
  };

  // Переключение пака Cyberpunk, магазин, настройки и темы
  function toggleCyberpunkPack(enable) {
    state.shop.cyberpunkClaimed = true;
    state.shop.cyberpunkActive = enable;
    if (enable) {
      state.day.theme = 'cyberpunk_day';
      state.night.theme = 'cyberpunk_night';
    } else {
      if (getCurrentWorldTheme() === 'cyberpunk_day') setCurrentWorldTheme('morning');
      if (getCurrentWorldTheme() === 'cyberpunk_night') setCurrentWorldTheme('midnight');
      resetPackAnimations(CYBERPUNK_BEHAVIORS);
    }
    saveState();
    applyVisualTheme();
    renderThemeCardsInSettings();
    renderShopUI();
    renderOwnedPacksInSettings();
    if (enable) creatures.forEach((c) => pickNextBehavior(c));
  }

  document.getElementById('claimCyberpunkPackBtn')?.addEventListener('click', () => {
    toggleCyberpunkPack(true);
    playAsmrSound('spawn');
    showToast('Cyberpunk Pack активирован ⚡');
  });
  document.getElementById('cyberpunkActiveToggleRow')?.addEventListener('click', () => {
    const nextVal = !(state.shop && state.shop.cyberpunkActive);
    toggleCyberpunkPack(nextVal);
    playAsmrSound('tap');
    showToast(nextVal ? 'Режим Cyberpunk включён ⚡' : 'Режим Cyberpunk выключен');
  });

  const _prevRenderShopCyb = renderShopUI;
  renderShopUI = function () {
    _prevRenderShopCyb();
    const claimed = !!(state.shop && state.shop.cyberpunkClaimed);
    const active = !!(state.shop && state.shop.cyberpunkActive);
    const cb = document.getElementById('cyberpunkClaimBox');
    const ab = document.getElementById('cyberpunkActiveBox');
    const pill = document.getElementById('cyberpunkActiveTogglePill');
    if (cb) cb.style.display = claimed ? 'none' : 'block';
    if (ab) ab.style.display = claimed ? 'flex' : 'none';
    if (pill) pill.classList.toggle('on', active);
  };

  const _prevRenderOwnedCyb = renderOwnedPacksInSettings;
  renderOwnedPacksInSettings = function () {
    _prevRenderOwnedCyb();
    if (!(state.shop && state.shop.cyberpunkClaimed)) return;
    const sec = document.getElementById('ownedPacksSection');
    const list = document.getElementById('ownedPacksList');
    if (!sec || !list) return;
    sec.style.display = 'block';
    const isOn = !!(state.shop && state.shop.cyberpunkActive);
    const row = document.createElement('div');
    row.className = 'toggle-row';
    row.innerHTML = `<span style="font-size:13.5px;font-weight:600;">⚡ Cyberpunk • Neon Grid</span><div class="toggle-pill ${isOn ? 'on' : ''}"></div>`;
    row.addEventListener('click', () => {
      toggleCyberpunkPack(!isOn);
      playAsmrSound('tap');
    });
    list.prepend(row);
  };

  const _prevRenderThemesCyb = renderThemeCardsInSettings;
  renderThemeCardsInSettings = function () {
    _prevRenderThemesCyb();
    if (!(state.shop && state.shop.cyberpunkClaimed)) return;
    const selector = document.getElementById('themeSelector');
    if (!selector) return;
    const isNight = state.mode === 'night';
    const themeId = isNight ? 'cyberpunk_night' : 'cyberpunk_day';
    const currentTheme = getCurrentWorldTheme();
    const card = document.createElement('div');
    card.className = 'theme-card' + (themeId === currentTheme ? ' active' : '');
    card.innerHTML = `<div class="theme-dot" style="background: radial-gradient(${isNight ? '#ff2a85, #070510' : '#00f0ff, #181028'});"></div><div class="theme-name">⚡ Cyberpunk</div>`;
    card.addEventListener('click', () => {
      setCurrentWorldTheme(themeId);
      saveState();
      applyVisualTheme();
      renderThemeCardsInSettings();
      playAsmrSound('tap');
    });
    selector.appendChild(card);
  };

  const _prevApplyThemeCyb = applyVisualTheme;
  applyVisualTheme = function () {
    _prevApplyThemeCyb();
    const theme = getCurrentWorldTheme();
    if (theme === 'cyberpunk_day' || theme === 'cyberpunk_night') {
      const edge = theme === 'cyberpunk_night' ? '#030208' : '#0c0717';
      document.documentElement.style.backgroundColor = edge;
      document.body.style.backgroundColor = edge;
      const metaTheme = document.getElementById('metaThemeColor');
      if (metaTheme) metaTheme.setAttribute('content', edge);
    }
  };

  
  // --- Фикс видимости лампочек тегов и напоминаний поверх ВСЕХ паков (включая Cyberpunk и Royal Black) ---
  function drawUniversalBadgesOverlay() {
    if (state.mode !== 'day' || !Array.isArray(creatures)) return;
    const sp = getActiveDaySpace();
    if (!sp || !Array.isArray(sp.thoughts)) return;

    for (const c of creatures) {
      const th = findThoughtById(sp.thoughts, c.id);
      const tagId = (th && th.tagId) ? th.tagId : (c.tagId || 'none');
      const rDate = (th && th.remindDate) ? th.remindDate : (c.remindDate || '');
      const rTime = (th && th.remindTime) ? th.remindTime : (c.remindTime || '');

      const todayKey = getLocalDateKey();
      const hasTag = tagId && tagId !== 'none';
      const isDueDateToday = rDate ? (rDate === todayKey) : !!rTime;
      const hasRem = !!(rDate || rTime) && isDueDateToday;
      if (!hasTag && !hasRem) continue;

      const bobY = Math.sin(c.phase || 0) * 3.5;
      const drawX = c.x;
      const drawY = c.y + bobY + (c.hopOffset || 0);
      const r = c.radius || 34;

      // 1. Яркая лампочка тега в левом верхнем углу мысли
      if (hasTag) {
        const tag = getTagObj(tagId);
        if (tag && tag.color) {
          const bx = drawX - r * 0.78;
          const by = drawY - r * 0.78;
          const pulse = 0.88 + 0.16 * Math.sin((c.phase || 0) * 3.5);
          ctx.save();
          const g = ctx.createRadialGradient(bx, by, 2, bx, by, 16 * pulse);
          g.addColorStop(0, tag.color);
          g.addColorStop(0.55, tag.color + '88');
          g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(bx, by, 16 * pulse, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = tag.color;
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(bx, by, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }

      // 2. Чёткая плашка напоминания ⏰ снизу под мыслью
      if (hasRem) {
        const dFmt = rDate ? rDate.split('-').reverse().slice(0, 2).join('.') : '';
        const remText = rTime ? `⏰ ${rTime}` : `⏰ ${dFmt}`;
        ctx.save();
        ctx.font = '700 10.5px -apple-system, BlinkMacSystemFont, sans-serif';
        const tw = ctx.measureText(remText).width;
        const bw = Math.max(48, tw + 14);
        const bh = 20;
        const bx = drawX - bw * 0.5;
        const by = drawY + r + 6;

        ctx.fillStyle = 'rgba(15, 20, 34, 0.88)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(remText, drawX, by + bh * 0.5 + 0.5);
        ctx.restore();
      }
    }
  }

  const _prevRenderSceneBadges = renderScene;
  renderScene = function () {
    _prevRenderSceneBadges();
    drawUniversalBadgesOverlay();
  };

  // Проверка наступивших напоминаний каждые 15 секунд
  function checkDueThoughtReminders() {
    const now = new Date();
    const todayKey = getLocalDateKey(now.getTime());
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    let triggered = false;
    (state.day.spaces || []).forEach((sp) => {
      const flat = collectAllThoughtsFlat(sp.thoughts || []);
      flat.forEach((th) => {
        if (!th.remindTime && !th.remindDate) return;
        const targetDate = th.remindDate || todayKey;
        const targetTime = th.remindTime || '09:00';
        const stamp = `${targetDate} ${targetTime}`;
        if (targetDate === todayKey && hhmm >= targetTime && th.lastNotifiedStamp !== stamp) {
          th.lastNotifiedStamp = stamp;
          triggered = true;
          playAsmrSound('spawn');
          showToast(`⏰ Напоминание: ${th.title || 'Мысль'}`);
        }
      });
    });
    if (triggered) saveState();
  }
  setInterval(checkDueThoughtReminders, 15000);

  
  // --- Обогащение v1.2: Royal Black + Cyberpunk (стикеры, анимации, шалости, +1 день и +1 ночь фон) ---

  // 1. Новые уникальные стикеры для Royal Black (+10 шт -> 22 итого)
  const ROYAL_EXTRA_STICKERS = [
    { id: 'ry_throne', svg: '<svg viewBox="0 0 40 40"><rect x="12" y="10" width="16" height="14" rx="3" fill="#7f1d1d" stroke="#eab308" stroke-width="1.8"/><rect x="9" y="22" width="22" height="5" rx="2" fill="#eab308"/><rect x="11" y="27" width="3.5" height="6" rx="1" fill="#ca8a04"/><rect x="25.5" y="27" width="3.5" height="6" rx="1" fill="#ca8a04"/><circle cx="20" cy="16" r="2.6" fill="#fef08a"/></svg>' },
    { id: 'ry_eagle', svg: '<svg viewBox="0 0 40 40"><path d="M7 16 Q13 11 18 17 L20 11 L22 17 Q27 11 33 16 Q29 24 23 23 L20 30 L17 23 Q11 24 7 16 Z" fill="#eab308" stroke="#fef08a" stroke-width="1.2" stroke-linejoin="round"/></svg>' },
    { id: 'ry_ruby', svg: '<svg viewBox="0 0 40 40"><polygon points="14,9 26,9 32,17 20,32 8,17" fill="#dc2626" stroke="#facc15" stroke-width="1.8" stroke-linejoin="round"/><polyline points="8,17 32,17" fill="none" stroke="#fca5a5" stroke-width="1.2"/></svg>' },
    { id: 'ry_queen', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="10" r="2.2" fill="#fef08a"/><polygon points="12,26 11,14 16,19 20,12 24,19 29,14 28,26" fill="#eab308" stroke="#fef08a" stroke-width="1.2"/><rect x="11" y="26" width="18" height="4.5" rx="2" fill="#ca8a04"/></svg>' },
    { id: 'ry_mask', svg: '<svg viewBox="0 0 40 40"><path d="M8 18 Q20 12 32 18 Q30 28 20 25 Q10 28 8 18 Z" fill="#18181b" stroke="#eab308" stroke-width="1.8"/><ellipse cx="15" cy="19.5" rx="3" ry="1.8" fill="#facc15"/><ellipse cx="25" cy="19.5" rx="3" ry="1.8" fill="#facc15"/></svg>' },
    { id: 'ry_ingot', svg: '<svg viewBox="0 0 40 40"><polygon points="11,15 29,15 33,27 7,27" fill="#eab308" stroke="#fef08a" stroke-width="1.5" stroke-linejoin="round"/><line x1="14" y1="19" x2="26" y2="19" stroke="#fef9c3" stroke-width="1.6" stroke-linecap="round"/></svg>' },
    { id: 'ry_coat', svg: '<svg viewBox="0 0 40 40"><line x1="10" y1="10" x2="30" y2="30" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round"/><line x1="30" y1="10" x2="10" y2="30" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round"/><path d="M20 10 L28 14 V22 C28 27, 24 30, 20 32 C16 30, 12 27, 12 22 V14 Z" fill="#090b10" stroke="#eab308" stroke-width="1.8"/></svg>' },
    { id: 'ry_compass_gold', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="#11131a" stroke="#eab308" stroke-width="1.8"/><polygon points="20,11 23,20 20,29 17,20" fill="#facc15"/><circle cx="20" cy="20" r="2" fill="#090b10"/></svg>' },
    { id: 'ry_hourglass_gold', svg: '<svg viewBox="0 0 40 40"><path d="M12 9 H28 L20 20 L28 31 H12 L20 20 Z" fill="#18181b" stroke="#eab308" stroke-width="1.8" stroke-linejoin="round"/><polygon points="16,28 24,28 20,23" fill="#facc15"/></svg>' },
    { id: 'ry_wings', svg: '<svg viewBox="0 0 40 40"><path d="M19 22 C13 22, 8 17, 7 11 C12 13, 16 15, 19 18 Z" fill="#facc15"/><path d="M21 22 C27 22, 32 17, 33 11 C28 13, 24 15, 21 18 Z" fill="#facc15"/><circle cx="20" cy="20" r="3.5" fill="#18181b" stroke="#eab308" stroke-width="1.6"/></svg>' }
  ];
  ROYAL_EXTRA_STICKERS.forEach((st) => {
    if (!ROYAL_DAY_CATEGORY.stickers.some((x) => x.id === st.id)) ROYAL_DAY_CATEGORY.stickers.push(st);
    if (!ALL_DAY_STICKERS.some((x) => x.id === st.id)) ALL_DAY_STICKERS.push(st);
    DAY_STICKER_MAP.set(st.id, st.svg);
  });

  // 2. Новые уникальные стикеры для Cyberpunk (+10 шт -> 22 итого)
  const CYBERPUNK_EXTRA_STICKERS = [
    { id: 'cyb_hand', svg: '<svg viewBox="0 0 40 40"><rect x="13" y="18" width="14" height="12" rx="3" fill="#160c2e" stroke="#00f0ff" stroke-width="1.6"/><line x1="15" y1="10" x2="15" y2="18" stroke="#ff2a85" stroke-width="2.4" stroke-linecap="round"/><line x1="20" y1="8" x2="20" y2="18" stroke="#00f0ff" stroke-width="2.4" stroke-linecap="round"/><line x1="25" y1="10" x2="25" y2="18" stroke="#ff2a85" stroke-width="2.4" stroke-linecap="round"/></svg>' },
    { id: 'cyb_eye', svg: '<svg viewBox="0 0 40 40"><path d="M7 20 Q20 10 33 20 Q20 30 7 20 Z" fill="#0c0717" stroke="#00f0ff" stroke-width="1.8"/><circle cx="20" cy="20" r="5" fill="#ff2a85"/><circle cx="20" cy="20" r="2" fill="#00f0ff"/></svg>' },
    { id: 'cyb_bike', svg: '<svg viewBox="0 0 40 40"><circle cx="12" cy="26" r="4.5" fill="none" stroke="#00f0ff" stroke-width="2"/><circle cx="28" cy="26" r="4.5" fill="none" stroke="#00f0ff" stroke-width="2"/><path d="M12 26 L18 17 H26 L28 26" fill="none" stroke="#ff2a85" stroke-width="2.4" stroke-linejoin="round"/></svg>' },
    { id: 'cyb_disk', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="#160c2e" stroke="#00f0ff" stroke-width="1.8"/><circle cx="20" cy="20" r="4" fill="#ff2a85"/><line x1="20" y1="9" x2="20" y2="16" stroke="#00f0ff" stroke-width="1.6"/></svg>' },
    { id: 'cyb_cube', svg: '<svg viewBox="0 0 40 40"><polygon points="20,8 31,14 31,26 20,32 9,26 9,14" fill="#0f0a1e" stroke="#00f0ff" stroke-width="1.7" stroke-linejoin="round"/><polyline points="9,14 20,20 31,14" fill="none" stroke="#ff2a85" stroke-width="1.6"/><line x1="20" y1="20" x2="20" y2="32" stroke="#ff2a85" stroke-width="1.6"/></svg>' },
    { id: 'cyb_tower', svg: '<svg viewBox="0 0 40 40"><polygon points="20,10 13,31 27,31" fill="none" stroke="#00f0ff" stroke-width="1.8" stroke-linejoin="round"/><circle cx="20" cy="10" r="2.6" fill="#ff2a85"/><path d="M13 13 A9 9 0 0 1 27 13" fill="none" stroke="#ff2a85" stroke-width="1.5" stroke-linecap="round"/></svg>' },
    { id: 'cyb_mask', svg: '<svg viewBox="0 0 40 40"><polygon points="10,14 30,14 27,29 20,32 13,29" fill="#160c2e" stroke="#ff2a85" stroke-width="1.7" stroke-linejoin="round"/><rect x="13" y="18" width="14" height="4" rx="1.5" fill="#00f0ff"/></svg>' },
    { id: 'cyb_crystal', svg: '<svg viewBox="0 0 40 40"><polygon points="20,7 29,18 20,33 11,18" fill="#0f0a1e" stroke="#00f0ff" stroke-width="1.8" stroke-linejoin="round"/><polygon points="20,12 24,18 20,27 16,18" fill="#ff2a85"/></svg>' },
    { id: 'cyb_terminal', svg: '<svg viewBox="0 0 40 40"><rect x="8" y="10" width="24" height="20" rx="3" fill="#070410" stroke="#00ff9d" stroke-width="1.7"/><polyline points="13,17 17,20 13,23" fill="none" stroke="#00ff9d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="20" y1="23" x2="26" y2="23" stroke="#ff2a85" stroke-width="2" stroke-linecap="round"/></svg>' },
    { id: 'cyb_dragon', svg: '<svg viewBox="0 0 40 40"><path d="M10 27 Q14 14 20 18 Q26 22 30 11" fill="none" stroke="#ff2a85" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="11" r="3" fill="#00f0ff"/><circle cx="10" cy="27" r="2.2" fill="#00ff9d"/></svg>' }
  ];
  CYBERPUNK_EXTRA_STICKERS.forEach((st) => {
    if (!CYBERPUNK_DAY_CATEGORY.stickers.some((x) => x.id === st.id)) CYBERPUNK_DAY_CATEGORY.stickers.push(st);
    if (!ALL_DAY_STICKERS.some((x) => x.id === st.id)) ALL_DAY_STICKERS.push(st);
    DAY_STICKER_MAP.set(st.id, st.svg);
  });

  // 3. Больше анимаций для Royal Black (8 шт) и Cyberpunk (+6 шт -> 12 шт)
  const ROYAL_BEHAVIORS = [
    'ry_throne_aura', 'ry_gold_rain', 'ry_crown_float', 'ry_scepter_wave',
    'ry_royal_salute', 'ry_obsidian_pulse', 'ry_diamond_spin', 'ry_velvet_bow'
  ];
  CYBERPUNK_BEHAVIORS.push(
    'cyb_laser_sweep', 'cyb_emp_burst', 'cyb_cyber_dash',
    'cyb_neon_wave', 'cyb_hack_stream', 'cyb_hologram_clone'
  );

  // 4. Больше вариантов ночных шалостей для Royal Black (6 шт) и Cyberpunk (7 шт)
  const ROYAL_SPECIAL_IMPS = [
    { type: 'royal_guard', label: 'Королевский страж', tint: '#eab308', stickerId: 'ry_crest' },
    { type: 'royal_jester', label: 'Золотой шут', tint: '#facc15', stickerId: 'ry_mask' },
    { type: 'royal_prince', label: 'Тёмный принц', tint: '#fde047', stickerId: 'ry_crown' },
    { type: 'royal_knight', label: 'Обсидиановый рыцарь', tint: '#d97706', stickerId: 'ry_coat' },
    { type: 'royal_treasurer', label: 'Хранитель казны', tint: '#f59e0b', stickerId: 'ry_ingot' },
    { type: 'royal_shadow_lord', label: 'Лорд теней', tint: '#fbbf24', stickerId: 'ry_ruby' }
  ];
  CYBERPUNK_SPECIAL_IMPS.push(
    { type: 'cyb_samurai', label: 'Неон-самурай', tint: '#00f0ff', stickerId: 'cyb_katana' },
    { type: 'cyb_virus', label: 'Вирус-призрак', tint: '#00ff9d', stickerId: 'cyb_terminal' },
    { type: 'cyb_hacker', label: 'Хакер-бот', tint: '#ff2a85', stickerId: 'cyb_chip' },
    { type: 'cyb_phantom', label: 'Кибер-фантом', tint: '#c084fc', stickerId: 'cyb_mask' }
  );

  function isRoyalActive() {
    return !!(state.shop && state.shop.royalClaimed && state.shop.royalActive);
  }

  const _prevPickNextBehaviorV12 = pickNextBehavior;
  pickNextBehavior = function (c) {
    if (c.behavior === 'float' && isRoyalActive() && Math.random() < 0.6) {
      setBehavior(c, ROYAL_BEHAVIORS[Math.floor(Math.random() * ROYAL_BEHAVIORS.length)], 4.2);
      return;
    }
    return _prevPickNextBehaviorV12(c);
  };

  const _prevMakeRandomImpV12 = makeRandomImpData;
  makeRandomImpData = function () {
    if (isRoyalActive() && Math.random() < 0.72) {
      const spec = ROYAL_SPECIAL_IMPS[Math.floor(Math.random() * ROYAL_SPECIAL_IMPS.length)];
      return {
        id: `imp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        stickerId: spec.stickerId,
        hornStyle: 'straight',
        tint: spec.tint,
        packVariant: spec.type,
        packLabel: spec.label,
        sourcePack: 'royal',
        createdAt: Date.now()
      };
    }
    return _prevMakeRandomImpV12();
  };

  // Симуляция новых анимаций Royal Black & Cyberpunk
  const _prevUpdateSimV12 = updateSimulation;
  updateSimulation = function (dt) {
    _prevUpdateSimV12(dt);
    for (const c of creatures) {
      if (c.isDragging) continue;
      // Royal Black animations
      if (c.behavior === 'ry_gold_rain' || c.behavior === 'ry_royal_salute') {
        c.hopOffset = -Math.abs(Math.sin(c.actionElapsed * 5.5)) * 4;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnSparkle(c.x + (Math.random() - 0.5) * 44, c.y - 28, 3, Math.random() < 0.5 ? '#facc15' : '#fef08a');
          spawnNote(c.x + (Math.random() - 0.5) * 26, c.y - 24, c.behavior === 'ry_royal_salute' ? '👑' : '✦', '#facc15');
          c.auxTimer = 0.45;
        }
      } else if (c.behavior === 'ry_throne_aura' || c.behavior === 'ry_crown_float') {
        c.hopOffset = -4 + Math.sin(c.actionElapsed * 3.5) * 3.5;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnSparkle(c.x, c.y - 26, 2, '#fde047');
          c.auxTimer = 0.55;
        }
      } else if (c.behavior === 'ry_scepter_wave' || c.behavior === 'ry_velvet_bow') {
        c.spinAngle = Math.sin(c.actionElapsed * 4.5) * 0.2;
      } else if (c.behavior === 'ry_obsidian_pulse') {
        const p = Math.sin(c.actionElapsed * 7);
        c.squashX = 1 + p * 0.1;
        c.squashY = 1 - p * 0.1;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          ripples.push({ x: c.x, y: c.y, r: 16, alpha: 0.72 });
          c.auxTimer = 1.1;
        }
      } else if (c.behavior === 'ry_diamond_spin') {
        c.spinAngle += dt * 4.6;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnSparkle(c.x, c.y, 2, '#fef08a');
          c.auxTimer = 0.28;
        }
      }
      // New Cyberpunk animations
      else if (c.behavior === 'cyb_laser_sweep') {
        c.spinAngle = Math.sin(c.actionElapsed * 6) * 0.12;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnSparkle(c.x + Math.cos(c.actionElapsed * 8) * 28, c.y + Math.sin(c.actionElapsed * 8) * 18, 2, '#00f0ff');
          c.auxTimer = 0.22;
        }
      } else if (c.behavior === 'cyb_emp_burst') {
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          ripples.push({ x: c.x, y: c.y, r: 14, alpha: 0.85 });
          spawnSparkle(c.x, c.y, 4, '#00ff9d');
          c.auxTimer = 0.95;
        }
      } else if (c.behavior === 'cyb_cyber_dash') {
        c.x += c.facing * 2.1;
        if (c.x > width - 68) c.facing = -1;
        if (c.x < 68) c.facing = 1;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnSparkle(c.x - c.facing * 24, c.y, 2, '#ff2a85');
          c.auxTimer = 0.18;
        }
      } else if (c.behavior === 'cyb_neon_wave') {
        c.hopOffset = Math.sin(c.actionElapsed * 8) * 5;
        c.spinAngle = Math.cos(c.actionElapsed * 8) * 0.14;
      } else if (c.behavior === 'cyb_hack_stream') {
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          const toks = ['0xFF', '101', 'SYS', '⚡'];
          spawnNote(c.x + (Math.random() - 0.5) * 30, c.y - 26, toks[Math.floor(Math.random() * toks.length)], '#00ff9d');
          c.auxTimer = 0.42;
        }
      } else if (c.behavior === 'cyb_hologram_clone') {
        c.x += Math.sin(c.actionElapsed * 22) * 0.9;
      }
    }
  };

  // Визуальные эффекты поверх существ для новых анимаций (корона Royal, лазер Cyberpunk)
  const _prevDrawUniversalV12 = drawUniversalBadgesOverlay;
  drawUniversalBadgesOverlay = function () {
    _prevDrawUniversalV12();
    for (const c of creatures) {
      const bobY = Math.sin(c.phase || 0) * 3.5;
      const drawX = c.x;
      const drawY = c.y + bobY + (c.hopOffset || 0);
      const r = c.radius || 34;

      if (c.behavior === 'ry_crown_float' || c.behavior === 'ry_throne_aura') {
        ctx.save();
        ctx.translate(drawX, drawY - r - 12 + Math.sin((c.phase || 0) * 3) * 2.5);
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-11, 5); ctx.lineTo(-9, -6); ctx.lineTo(-3, -1);
        ctx.lineTo(0, -9); ctx.lineTo(3, -1); ctx.lineTo(9, -6); ctx.lineTo(11, 5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      } else if (c.behavior === 'cyb_laser_sweep') {
        const sweepY = drawY - r + ((c.actionElapsed * 70) % (r * 2));
        ctx.save();
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.85)';
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 8;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(drawX - r - 4, sweepY);
        ctx.lineTo(drawX + r + 4, sweepY);
        ctx.stroke();
        ctx.restore();
      } else if (c.behavior === 'cyb_hologram_clone') {
        ctx.save();
        ctx.globalAlpha = 0.28;
        ctx.strokeStyle = '#ff2a85';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(drawX - r + 7, drawY - r - 4, r * 2, r * 2, 13);
        ctx.stroke();
        ctx.restore();
      }
    }
  };

  // 5. +1 фон для дня и +1 фон для ночи в Royal Black и Cyberpunk
  const _prevRenderThemesV12 = renderThemeCardsInSettings;
  renderThemeCardsInSettings = function () {
    _prevRenderThemesV12();
    const selector = document.getElementById('themeSelector');
    if (!selector) return;
    const isNight = state.mode === 'night';
    const currentTheme = getCurrentWorldTheme();

    const extraThemes = [];
    if (state.shop && state.shop.royalClaimed) {
      extraThemes.push(isNight
        ? { id: 'royal_velvet_night', name: '👑 Императорский бархат', bg: 'radial-gradient(#4a152b, #0a0306)' }
        : { id: 'royal_marble_day', name: '👑 Золотой мрамор', bg: 'radial-gradient(#fbf7ee, #c9a24e)' });
    }
    if (state.shop && state.shop.cyberpunkClaimed) {
      extraThemes.push(isNight
        ? { id: 'cyberpunk_matrix_night', name: '⚡ Цифровая матрица', bg: 'radial-gradient(#00ff9d, #04120c)' }
        : { id: 'cyberpunk_sunset_day', name: '⚡ Неоновый закат', bg: 'radial-gradient(#ff6b35, #2d123b)' });
    }

    extraThemes.forEach((t) => {
      const card = document.createElement('div');
      card.className = 'theme-card' + (t.id === currentTheme ? ' active' : '');
      card.innerHTML = `<div class="theme-dot" style="background: ${t.bg};"></div><div class="theme-name">${t.name}</div>`;
      card.addEventListener('click', () => {
        setCurrentWorldTheme(t.id);
        saveState();
        applyVisualTheme();
        renderThemeCardsInSettings();
        playAsmrSound('tap');
      });
      selector.appendChild(card);
    });
  };

  const _prevApplyThemeV12 = applyVisualTheme;
  applyVisualTheme = function () {
    _prevApplyThemeV12();
    const theme = getCurrentWorldTheme();
    const customEdges = {
      royal_marble_day: '#dacaa8',
      royal_velvet_night: '#0a0306',
      cyberpunk_sunset_day: '#160924',
      cyberpunk_matrix_night: '#010704'
    };
    if (customEdges[theme]) {
      const edge = customEdges[theme];
      document.documentElement.style.backgroundColor = edge;
      document.body.style.backgroundColor = edge;
      const metaTheme = document.getElementById('metaThemeColor');
      if (metaTheme) metaTheme.setAttribute('content', edge);
    }
  };


  // ====================================================================
  // v1.3 — Расширение паков: Cyberpunk / Royal Black / Biohazard
  // ====================================================================
  const PX_PACKS = ['cyberpunk', 'royal', 'biohazard'];
  const pxR = (x, y) => x + Math.random() * (y - x);
  const pxPick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const pxClamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const pxHash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  function pxActivePack() { try { const p = getActiveStylePack(); return PX_PACKS.indexOf(p) >= 0 ? p : null; } catch (e) { return null; } }
  function pxThemePack() {
    let th = ''; try { th = String(getCurrentWorldTheme() || ''); } catch (e) {}
    if (th.indexOf('cyberpunk') === 0) return 'cyberpunk';
    if (th.indexOf('royal') === 0) return 'royal';
    if (th.indexOf('biohazard') === 0) return 'biohazard';
    return null;
  }

  // ---------- 1. Стикеры и смайлики ----------
  const pxSv = (s) => '<svg viewBox="0 0 40 40">' + s + '</svg>';
  const pxC = (cx, cy, r, f, s, w) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>';
  const pxRc = (x, y, w, h, rx, f, s, sw) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
  const pxP = (d, f, s, sw) => '<path d="' + d + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 1.6) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>';
  const pxPg = (pts, f, s, sw) => '<polygon points="' + pts + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 1.5) + '" stroke-linejoin="round"' : '') + '/>';
  const pxL = (x1, y1, x2, y2, s, sw) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + s + '" stroke-width="' + (sw || 1.6) + '" stroke-linecap="round"/>';
  const pxSmile = (col, y) => pxP('M14 ' + y + ' Q20 ' + (y + 5) + ' 26 ' + y, 'none', col, 2);

  const PX_NEW_STICKERS = {
    cyberpunk: [
      ['cyb2_neon_cat', pxP('M10 31 V13 L16 19 H24 L30 13 V31 Z', '#160c2e', '#ff2a85', 2) + pxC(16, 25, 1.7, '#00f0ff') + pxC(24, 25, 1.7, '#00f0ff') + pxP('M18 28 Q20 30 22 28', 'none', '#00f0ff', 1.4)],
      ['cyb2_hologram', pxPg('14,32 26,32 23,25 17,25', '#160c2e', '#00f0ff', 1.6) + pxPg('20,25 9,8 31,8', 'rgba(0,240,255,0.25)', '#00f0ff', 1.2) + pxC(20, 16, 3, '#ff2a85')],
      ['cyb2_battery', pxRc(9, 14, 20, 13, 3, '#160c2e', '#00f0ff', 1.8) + pxRc(29, 18, 3, 5, 1, '#00f0ff') + pxPg('20,15 15,21 19,21 18,26 24,19 20,19', '#00ff9d')],
      ['cyb2_ramen', pxP('M8 20 H32 C32 28 27 33 20 33 C13 33 8 28 8 20 Z', '#160c2e', '#ff6b35', 1.8) + pxP('M12 20 Q15 15 18 20 Q21 15 24 20 Q27 15 29 20', 'none', '#fde047', 1.6) + pxL(24, 6, 30, 19, '#00f0ff', 1.6) + pxL(28, 6, 33, 18, '#ff2a85', 1.6)],
      ['cyb2_vending', pxRc(10, 7, 20, 26, 3, '#160c2e', '#00f0ff', 1.8) + pxRc(13, 10, 14, 12, 1.5, '#0c0717', '#ff2a85', 1.2) + pxRc(14, 26, 12, 4, 1, '#00ff9d')],
      ['cyb2_firewall', pxRc(7, 9, 26, 22, 2, '#160c2e', '#ff6b35', 1.6) + pxL(7, 16, 33, 16, '#ff6b35', 1.2) + pxL(7, 23, 33, 23, '#ff6b35', 1.2) + pxL(17, 9, 17, 16, '#ff6b35', 1.2) + pxL(25, 16, 25, 23, '#ff6b35', 1.2) + pxP('M20 31 C15 27 18 23 20 19 C22 23 25 27 20 31 Z', '#ffd166')],
      ['cyb2_glitch_heart', pxP('M18 31 C9 25 7 17 12 13 C15 11 18 13 19 15 C20 13 23 11 26 13 C31 17 27 25 18 31 Z', '#00f0ff') + pxP('M22 31 C13 25 11 17 16 13 C19 11 22 13 23 15 C24 13 27 11 30 13 C35 17 31 25 22 31 Z', 'rgba(255,42,133,0.8)')],
      ['cyb2_terminal', pxRc(6, 9, 28, 22, 3, '#0c0717', '#00ff9d', 1.8) + pxP('M11 16 L16 20 L11 24', 'none', '#00ff9d', 2) + pxL(19, 25, 27, 25, '#00ff9d', 2)],
      ['cyb2_face_robot', pxRc(8, 9, 24, 23, 5, '#1f1640', '#00f0ff', 1.8) + pxRc(12, 16, 6, 4, 1, '#00ff9d') + pxRc(22, 16, 6, 4, 1, '#00ff9d') + pxRc(13, 25, 14, 4, 1, '#0c0717', '#00f0ff', 1) + pxL(17, 25, 17, 29, '#00f0ff', 1) + pxL(23, 25, 23, 29, '#00f0ff', 1) + pxL(20, 9, 20, 4, '#ff2a85', 1.8) + pxC(20, 4, 1.8, '#ff2a85')],
      ['cyb2_face_visor', pxC(20, 20, 12, '#2a1847', '#e879f9', 1.6) + pxRc(9, 15, 22, 7, 3.5, '#ff2a85', '#00f0ff', 1.4) + pxSmile('#00f0ff', 27)],
      ['cyb2_face_glitch', pxC(18, 20, 11, 'rgba(0,240,255,0.7)') + pxC(22, 20, 11, 'rgba(255,42,133,0.7)') + pxC(16, 17, 1.8, '#0c0717') + pxC(24, 17, 1.8, '#0c0717') + pxSmile('#0c0717', 24)],
      ['cyb2_face_cyclops', pxC(20, 20, 12, '#160c2e', '#00f0ff', 1.6) + pxC(20, 18, 6, '#0c0717', '#ff2a85', 1.6) + pxC(20, 18, 2.6, '#ff2a85') + pxP('M14 27 Q20 31 26 27', 'none', '#00f0ff', 1.8)],
      ['cyb2_face_pixel', pxRc(8, 8, 24, 24, 2, '#00f0ff') + pxRc(13, 14, 4, 4, 0, '#0c0717') + pxRc(23, 14, 4, 4, 0, '#0c0717') + pxRc(12, 23, 4, 3, 0, '#0c0717') + pxRc(16, 26, 8, 3, 0, '#0c0717') + pxRc(24, 23, 4, 3, 0, '#0c0717')],
      ['cyb2_face_wink', pxC(20, 20, 12, '#ff2a85', '#00f0ff', 1.6) + pxC(15, 17, 2, '#0c0717') + pxP('M22 17 H28', 'none', '#0c0717', 2) + pxP('M13 25 Q20 32 27 25', 'none', '#0c0717', 2)]
    ],
    royal: [
      ['ry2_candelabra', pxL(20, 32, 20, 18, '#eab308', 2.4) + pxP('M10 16 Q10 24 20 24 Q30 24 30 16', 'none', '#eab308', 2.2) + pxRc(8, 10, 4, 7, 1, '#fef3c7') + pxRc(18, 8, 4, 9, 1, '#fef3c7') + pxRc(28, 10, 4, 7, 1, '#fef3c7') + pxP('M10 6 C8 9 12 9 10 6 M20 3 C17 7 23 7 20 3 M30 6 C28 9 32 9 30 6', '#facc15') + pxRc(14, 31, 12, 3, 1, '#eab308')],
      ['ry2_chess_king', pxP('M13 32 H27 L25 20 H15 Z', '#18181b', '#eab308', 1.8) + pxC(20, 16, 4.5, '#18181b', '#eab308', 1.8) + pxL(20, 6, 20, 11, '#facc15', 2) + pxL(17.5, 8, 22.5, 8, '#facc15', 2) + pxRc(11, 31, 18, 3, 1, '#eab308')],
      ['ry2_castle', pxRc(9, 16, 22, 16, 1, '#18181b', '#eab308', 1.8) + pxPg('9,16 9,10 13,10 13,13 17,13 17,10 23,10 23,13 27,13 27,10 31,10 31,16', '#18181b', '#eab308', 1.6) + pxP('M16 32 V25 A4 4 0 0 1 24 25 V32', '#eab308')],
      ['ry2_harp', pxP('M12 32 Q9 12 20 8 Q31 10 28 20 L12 32', '#18181b', '#eab308', 2) + pxL(15, 26, 22, 12, '#fef08a', 1.1) + pxL(18, 28, 24, 13, '#fef08a', 1.1) + pxL(21, 29, 26, 15, '#fef08a', 1.1)],
      ['ry2_monocle', pxC(18, 17, 8.5, 'rgba(250,204,21,0.15)', '#eab308', 2.4) + pxP('M24 23 Q30 27 27 34', 'none', '#facc15', 1.6) + pxP('M13 14 Q15 11 19 11', 'none', '#fef9c3', 1.4)],
      ['ry2_wax_scroll', pxRc(10, 8, 20, 24, 3, '#fef3c7', '#b45309', 1.5) + pxL(14, 14, 26, 14, '#78350f', 1.4) + pxL(14, 19, 26, 19, '#78350f', 1.4) + pxC(25, 27, 4.5, '#b91c1c', '#fca5a5', 1.1) + pxPg('25,24.6 25.9,26.5 28,26.8 26.4,28.2 26.8,30.2 25,29.2 23.2,30.2 23.6,28.2 22,26.8 24.1,26.5', '#facc15')],
      ['ry2_pearls', pxP('M8 14 Q20 38 32 14', 'none', '#fef08a', 1) + [[9,17],[11.5,22],[15,26],[20,28],[25,26],[28.5,22],[31,17]].map(p => pxC(p[0], p[1], 2.6, '#fff', '#d4d4d8', 0.8)).join('')],
      ['ry2_gem_goblet', pxP('M11 9 H29 L26 20 A6 6 0 0 1 14 20 Z', '#18181b', '#eab308', 2) + pxL(20, 26, 20, 31, '#eab308', 2.4) + pxRc(13, 31, 14, 3, 1, '#eab308') + pxPg('20,12 23,16 20,20 17,16', '#dc2626', '#fef08a', 1)],
      ['ry2_face_king', pxC(20, 23, 11, '#fde68a', '#b45309', 1.5) + pxPg('10,15 11,6 16,11 20,5 24,11 29,6 30,15', '#eab308', '#fef08a', 1.4) + pxC(16, 22, 1.5, '#3b1d0a') + pxC(24, 22, 1.5, '#3b1d0a') + pxSmile('#3b1d0a', 27)],
      ['ry2_face_monocle', pxC(20, 20, 12, '#18181b', '#eab308', 1.8) + pxC(15, 18, 1.8, '#facc15') + pxC(25, 18, 4.2, 'none', '#facc15', 1.6) + pxC(25, 18, 1.8, '#facc15') + pxP('M29 21 Q32 26 30 32', 'none', '#facc15', 1.2) + pxP('M14 26 Q20 30 26 26', 'none', '#facc15', 1.8)],
      ['ry2_face_mask', pxC(20, 21, 12, '#fde68a', '#b45309', 1.4) + pxP('M8 17 Q20 10 32 17 Q30 24 22 21 Q20 20 18 21 Q10 24 8 17 Z', '#18181b', '#eab308', 1.8) + pxC(14.5, 18, 1.6, '#facc15') + pxC(25.5, 18, 1.6, '#facc15') + pxP('M14 27 Q20 32 26 27', 'none', '#7f1d1d', 2)],
      ['ry2_face_queen', pxC(20, 23, 11, '#fde68a', '#b45309', 1.5) + pxP('M11 15 Q20 3 29 15 Z', '#eab308', '#fef08a', 1.4) + pxC(20, 10, 1.8, '#dc2626') + pxC(16, 22, 1.5, '#3b1d0a') + pxC(24, 22, 1.5, '#3b1d0a') + pxP('M15 27 Q20 31 25 27', 'none', '#be123c', 2.2)],
      ['ry2_face_golden', pxC(20, 20, 12, '#eab308', '#fef08a', 1.6) + pxRc(9, 15, 10, 6, 2, '#0c0a09') + pxRc(21, 15, 10, 6, 2, '#0c0a09') + pxL(19, 17, 21, 17, '#0c0a09', 1.6) + pxP('M13 26 Q20 32 27 26', 'none', '#78350f', 2)],
      ['ry2_face_count', pxC(20, 21, 11, '#e7e5e4', '#a8a29e', 1.3) + pxPg('6,34 13,17 17,26 20,19 23,26 27,17 34,34', '#18181b', '#eab308', 1.4) + pxC(16, 20, 1.6, '#991b1b') + pxC(24, 20, 1.6, '#991b1b') + pxP('M16 26 Q20 28 24 26', 'none', '#18181b', 1.8) + pxPg('17.5,26.5 18.6,29.5 19.6,26.8', '#fff')]
    ],
    biohazard: [
      ['bh2_virus', pxC(20, 20, 8, '#365314', '#a3e635', 1.8) + [0,1,2,3,4,5,6,7].map(i => { const an = i * Math.PI / 4; return pxL(20 + Math.cos(an) * 8, 20 + Math.sin(an) * 8, 20 + Math.cos(an) * 13, 20 + Math.sin(an) * 13, '#a3e635', 2) + pxC(20 + Math.cos(an) * 13.5, 20 + Math.sin(an) * 13.5, 1.8, '#bef264'); }).join('') + pxC(17, 18, 1.6, '#d9f99d') + pxC(23, 22, 1.2, '#d9f99d')],
      ['bh2_test_tube', pxP('M15 8 V28 A5 5 0 0 0 25 28 V8', '#1c2419', '#a3e635', 1.8) + pxP('M15 21 H25 V28 A5 5 0 0 1 15 28 Z', '#84cc16') + pxL(13, 8, 27, 8, '#a3e635', 2) + pxC(19, 24, 1.3, '#d9f99d') + pxC(22, 21, 1, '#d9f99d')],
      ['bh2_petri', '<ellipse cx="20" cy="24" rx="14" ry="6" fill="#1c2419" stroke="#a3e635" stroke-width="1.6"/><ellipse cx="20" cy="21" rx="14" ry="6" fill="rgba(163,230,53,0.2)" stroke="#a3e635" stroke-width="1.6"/>' + pxC(15, 21, 2.4, '#84cc16') + pxC(22, 19, 3, '#bef264') + pxC(25, 23, 1.8, '#65a30d')],
      ['bh2_slime', pxP('M9 20 C9 10 31 10 31 20 C31 24 28 25 27 24 C26 29 23 29 23 24 C22 26 18 26 17 24 C16 30 12 30 12 25 C10 25 9 23 9 20 Z', '#84cc16', '#bef264', 1.4) + pxC(16, 17, 2.2, '#f7fee7') + pxC(24, 17, 2.2, '#f7fee7') + pxC(16.5, 17.5, 1, '#1a2e05') + pxC(24.5, 17.5, 1, '#1a2e05')],
      ['bh2_hazmat', pxC(20, 20, 12, '#eab308', '#713f12', 1.6) + pxC(20, 20, 8, '#0f1310', '#a3e635', 1.6) + pxP('M15 17 Q20 14 25 17', 'none', '#bef264', 1.2) + pxRc(16, 31, 8, 4, 1, '#475569')],
      ['bh2_toxic_skull', pxC(20, 17, 10, '#d9f99d', '#4d7c0f', 1.5) + pxRc(14, 24, 12, 8, 2, '#d9f99d', '#4d7c0f', 1.3) + pxC(16, 17, 3, '#1a2e05') + pxC(24, 17, 3, '#1a2e05') + pxPg('20,20 18.5,23 21.5,23', '#1a2e05') + pxL(17, 27, 17, 31, '#4d7c0f', 1) + pxL(20, 27, 20, 31, '#4d7c0f', 1) + pxL(23, 27, 23, 31, '#4d7c0f', 1)],
      ['bh2_vial_cross', pxRc(14, 9, 12, 22, 4, '#1c2419', '#a3e635', 1.8) + pxRc(17, 6, 6, 4, 1, '#475569') + pxRc(19, 15, 2, 10, 0, '#ef4444') + pxRc(16, 19, 8, 2, 0, '#ef4444')],
      ['bh2_drum_leak', pxRc(10, 9, 20, 22, 3, '#3f3f46', '#eab308', 1.6) + pxL(10, 15, 30, 15, '#eab308', 1.6) + pxL(10, 25, 30, 25, '#eab308', 1.6) + pxP('M26 31 C24 34 28 36 26 31', '#a3e635', '#a3e635', 1.4) + pxC(20, 20, 3, '#a3e635')],
      ['bh2_face_mask', pxC(20, 20, 12, '#d9f99d', '#4d7c0f', 1.4) + pxC(15, 16, 1.7, '#1a2e05') + pxC(25, 16, 1.7, '#1a2e05') + pxP('M9 21 H31 L28 31 Q20 34 12 31 Z', '#e2e8f0', '#64748b', 1.4) + pxL(14, 25, 26, 25, '#94a3b8', 1)],
      ['bh2_face_gas', pxC(20, 19, 11, '#3f3f46', '#84cc16', 1.5) + pxC(15.5, 17, 3.6, '#a3e635', '#1c2419', 1.2) + pxC(24.5, 17, 3.6, '#a3e635', '#1c2419', 1.2) + pxRc(16, 24, 8, 9, 3, '#27272a', '#84cc16', 1.3) + pxL(18, 27, 22, 27, '#84cc16', 1) + pxL(18, 30, 22, 30, '#84cc16', 1)],
      ['bh2_face_sick', pxC(20, 20, 12, '#a3e635', '#4d7c0f', 1.5) + pxL(12, 16, 17, 18, '#1a2e05', 1.8) + pxL(28, 16, 23, 18, '#1a2e05', 1.8) + pxP('M13 28 Q16 24 20 28 Q24 32 27 28', 'none', '#1a2e05', 2) + pxC(30, 22, 2, '#38bdf8')],
      ['bh2_face_zombie', pxC(20, 20, 12, '#84cc16', '#365314', 1.5) + pxC(15, 17, 3.2, '#f7fee7', '#365314', 1) + pxC(25, 17, 2.2, '#f7fee7', '#365314', 1) + pxC(15.5, 17, 1, '#1a2e05') + pxC(25, 17, 0.8, '#1a2e05') + pxRc(13, 25, 14, 5, 1.5, '#1a2e05') + pxL(17, 25, 17, 30, '#d9f99d', 1.2) + pxL(23, 25, 23, 30, '#d9f99d', 1.2) + pxP('M27 9 L30 14', 'none', '#365314', 1.6)],
      ['bh2_face_dizzy', pxC(20, 20, 12, '#bef264', '#4d7c0f', 1.5) + pxP('M12 17 a3 3 0 1 1 3 3 a1.5 1.5 0 1 1 -1.5 -1.5', 'none', '#1a2e05', 1.3) + pxP('M25 17 a3 3 0 1 1 3 3 a1.5 1.5 0 1 1 -1.5 -1.5', 'none', '#1a2e05', 1.3) + pxP('M14 28 Q17 25 20 28 Q23 31 26 28', 'none', '#1a2e05', 2)],
      ['bh2_face_mutant', pxC(20, 21, 12, '#a3e635', '#4d7c0f', 1.5) + pxC(13, 18, 3, '#f7fee7', '#365314', 1) + pxC(27, 18, 3, '#f7fee7', '#365314', 1) + pxC(20, 12, 3.4, '#f7fee7', '#365314', 1) + pxC(13, 18, 1.2, '#7e22ce') + pxC(27, 18, 1.2, '#7e22ce') + pxC(20, 12, 1.4, '#7e22ce') + pxP('M13 27 Q20 33 27 27', 'none', '#1a2e05', 2)]
    ]
  };
  (function pxRegisterStickers() {
    const cats = { cyberpunk: CYBERPUNK_DAY_CATEGORY, royal: ROYAL_DAY_CATEGORY, biohazard: BIOHAZARD_DAY_CATEGORY };
    Object.keys(PX_NEW_STICKERS).forEach((pk) => {
      PX_NEW_STICKERS[pk].forEach((pair) => {
        const st = { id: pair[0], svg: pxSv(pair[1]) };
        if (cats[pk] && !cats[pk].stickers.some((x) => x.id === st.id)) cats[pk].stickers.push(st);
        if (!ALL_DAY_STICKERS.some((x) => x.id === st.id)) ALL_DAY_STICKERS.push(st);
        DAY_STICKER_MAP.set(st.id, st.svg);
      });
    });
    CYBERPUNK_SPECIAL_IMPS.push(
      { type: 'cyb2_ramen_chef', label: 'Неон-рамён шеф', tint: '#ff6b35', stickerId: 'cyb2_ramen' },
      { type: 'cyb2_netrunner', label: 'Нетраннер', tint: '#00ff9d', stickerId: 'cyb2_face_robot' },
      { type: 'cyb2_holo_idol', label: 'Голо-айдол', tint: '#e879f9', stickerId: 'cyb2_hologram' });
    ROYAL_SPECIAL_IMPS.push(
      { type: 'ry2_chess_king', label: 'Шахматный король', tint: '#eab308', stickerId: 'ry2_chess_king' },
      { type: 'ry2_count', label: 'Граф полуночи', tint: '#fbbf24', stickerId: 'ry2_face_count' },
      { type: 'ry2_harpist', label: 'Придворный арфист', tint: '#facc15', stickerId: 'ry2_harp' });
    BIOHAZARD_SPECIAL_IMPS.push(
      { type: 'bh2_hazmat', label: 'Дезактиватор', tint: '#eab308', stickerId: 'bh2_hazmat' },
      { type: 'bh2_mutant', label: 'Мутант-003', tint: '#a3e635', stickerId: 'bh2_face_mutant' },
      { type: 'bh2_virologist', label: 'Вирусолог', tint: '#84cc16', stickerId: 'bh2_virus' });
  })();

  // ---------- 2. ASMR-звуки ----------
  let pxMaster = null, pxNoiseBuf = null, pxAudioRef = null;
  function pxAudio() {
    if (!state.soundEnabled) return null;
    try {
      if (!audioCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; audioCtx = new AC(); }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      if (pxAudioRef !== audioCtx) {
        pxAudioRef = audioCtx;
        const comp = audioCtx.createDynamicsCompressor();
        comp.threshold.value = -18; comp.ratio.value = 6;
        pxMaster = audioCtx.createGain(); pxMaster.gain.value = 0.9;
        pxMaster.connect(comp); comp.connect(audioCtx.destination);
        const len = Math.floor(audioCtx.sampleRate * 1.5);
        pxNoiseBuf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
        const d = pxNoiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      }
      return audioCtx;
    } catch (e) { return null; }
  }
  function pxTone(type, f0, f1, dur, vol, delay, opt) {
    const ac = audioCtx; const t0 = ac.currentTime + (delay || 0);
    const o = ac.createOscillator(); const g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t0);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + ((opt && opt.atk) || 0.008));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    let node = o;
    if (opt && opt.lp) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = opt.lp; o.connect(f); node = f; }
    node.connect(g); g.connect(pxMaster);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function pxNoise(dur, vol, ftype, f0, f1, q, delay) {
    const ac = audioCtx; const t0 = ac.currentTime + (delay || 0);
    const s = ac.createBufferSource(); s.buffer = pxNoiseBuf;
    const f = ac.createBiquadFilter(); f.type = ftype; f.Q.value = q || 0.7;
    f.frequency.setValueAtTime(f0, t0);
    if (f1 && f1 !== f0) f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.01, dur / 3));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(f); f.connect(g); g.connect(pxMaster);
    s.start(t0, Math.random() * 0.8, dur + 0.05);
  }
  const PX_SND = {
    cyb_tap() { pxTone('square', 880, 1320, 0.06, 0.03); pxNoise(0.03, 0.03, 'highpass', 4000, 4000); },
    cyb_chirp() { pxTone('sine', 1200, 2400, 0.09, 0.035); pxTone('sine', 1800, 900, 0.1, 0.02, 0.07); },
    cyb_laser() { pxTone('sawtooth', 2000, 180, 0.2, 0.03, 0, { lp: 3500 }); },
    cyb_glitch() { for (let i = 0; i < 4; i++) pxTone('square', pxR(200, 2400), 0, 0.03, 0.022, i * 0.035); pxNoise(0.12, 0.02, 'bandpass', pxR(1500, 5000), 0, 3); },
    cyb_arp() { [523, 659, 784, 1047].forEach((f, i) => pxTone('triangle', f, f, 0.1, 0.035, i * 0.055)); },
    cyb_hum() { pxTone('sawtooth', 55, 68, 0.5, 0.04, 0, { lp: 260, atk: 0.12 }); pxTone('sine', 110, 136, 0.5, 0.02, 0, { atk: 0.12 }); },
    cyb_crush() { pxTone('square', 1200, 140, 0.32, 0.03, 0, { lp: 2500 }); pxNoise(0.25, 0.02, 'lowpass', 3000, 300); },
    cyb_ok() { pxTone('sine', 660, 660, 0.09, 0.04); pxTone('sine', 990, 990, 0.16, 0.04, 0.09); },
    cyb_modem() { for (let i = 0; i < 5; i++) pxTone('square', pxPick([1200, 1800, 2100, 2400]), 0, 0.03, 0.018, i * 0.03); },
    ry_chime() { const b = pxPick([880, 988, 1175, 1319, 1568]); [1, 2.76, 5.4].forEach((m, i) => pxTone('sine', b * m, b * m, 0.9 - i * 0.2, 0.035 / (i + 1))); },
    ry_pluck() { const f = pxPick([392, 523, 659, 784]); pxTone('triangle', f, f, 0.5, 0.05, 0, { atk: 0.004 }); pxTone('sine', f * 2, f * 2, 0.3, 0.02); },
    ry_harp() { [523, 659, 784, 988, 1175, 1319].forEach((f, i) => pxTone('triangle', f, f, 0.45, 0.04, i * 0.06, { atk: 0.004 })); },
    ry_coin() { pxTone('square', 2400, 2400, 0.05, 0.012); pxTone('sine', 3200, 3200, 0.22, 0.03, 0.04); pxNoise(0.05, 0.02, 'highpass', 6000, 6000); pxTone('sine', 3800, 3800, 0.3, 0.02, 0.1); },
    ry_swell() { pxTone('triangle', 196, 196, 0.6, 0.04, 0, { lp: 700, atk: 0.18 }); pxTone('triangle', 197.6, 197.6, 0.6, 0.04, 0, { lp: 700, atk: 0.18 }); },
    ry_shimmer() { pxTone('sine', 1568, 784, 0.4, 0.03); pxTone('sine', 2093, 1046, 0.45, 0.02, 0.05); pxNoise(0.35, 0.012, 'highpass', 5000, 3000); },
    ry_sword() { pxNoise(0.26, 0.05, 'bandpass', 1800, 7000, 2.5); pxTone('sine', 3200, 3200, 0.35, 0.02, 0.12); },
    ry_fanfare() { [[262, 0], [330, 0.14], [392, 0.28], [523, 0.42]].forEach((p, i) => pxTone('sawtooth', p[0], p[0], i === 3 ? 0.5 : 0.16, 0.035, p[1], { lp: 1400, atk: 0.02 })); },
    ry_bell_low() { pxTone('sine', 261, 261, 1.1, 0.05); pxTone('sine', 626, 626, 0.8, 0.02); pxTone('sine', 523, 523, 0.9, 0.02); },
    ry_gold_hit() { [1568, 2093, 2637].forEach((f, i) => pxTone('sine', f, f * 1.01, 0.5, 0.025, i * 0.04)); },
    bh_squelch() { pxTone('sine', 300, 110, 0.14, 0.05); pxNoise(0.12, 0.04, 'lowpass', 900, 200, 0.8); },
    bh_pop() { pxTone('sine', pxR(500, 900), pxR(1200, 1800), 0.05, 0.045); },
    bh_bubbles() { for (let i = 0; i < 4; i++) pxTone('sine', pxR(350, 800), pxR(900, 1500), 0.06, 0.04, i * pxR(0.05, 0.09)); },
    bh_cauldron() { pxNoise(0.45, 0.035, 'lowpass', 260, 180, 0.9); pxTone('sine', 70, 85, 0.45, 0.04, 0, { atk: 0.1 }); for (let i = 0; i < 3; i++) pxTone('sine', pxR(300, 600), pxR(700, 1100), 0.05, 0.03, 0.08 + i * 0.12); },
    bh_hiss() { pxNoise(0.5, 0.045, 'highpass', 2500, 6000, 0.8); pxTone('sine', 400, 100, 0.4, 0.025); },
    bh_geiger() { pxNoise(0.008, 0.07, 'highpass', 1800, 1800); if (Math.random() < 0.5) pxNoise(0.008, 0.06, 'highpass', 2200, 2200, 0.7, 0.05 + Math.random() * 0.05); },
    bh_geiger_burst() { for (let i = 0; i < 6; i++) pxNoise(0.008, 0.05, 'highpass', 1800, 1800, 0.7, i * pxR(0.08, 0.35)); },
    bh_alarm() { pxTone('square', 880, 880, 0.09, 0.02, 0, { lp: 2000 }); pxTone('square', 660, 660, 0.09, 0.02, 0.11, { lp: 2000 }); },
    bh_splat() { pxNoise(0.16, 0.07, 'lowpass', 1000, 200, 0.8); pxTone('sine', 220, 60, 0.2, 0.06); },
    bh_sizzle() { pxNoise(0.38, 0.035, 'highpass', 3500, 5500, 0.9); for (let i = 0; i < 5; i++) pxNoise(0.01, 0.04, 'highpass', 3000, 3000, 0.7, Math.random() * 0.35); }
  };
  const PX_VAR = {
    cyberpunk: { tap: ['cyb_tap', 'cyb_chirp', 'cyb_laser', 'cyb_glitch'], spawn: ['cyb_arp', 'cyb_ok'], purr: ['cyb_hum'], dissolve: ['cyb_crush', 'cyb_glitch'] },
    royal: { tap: ['ry_chime', 'ry_pluck', 'ry_coin', 'ry_bell_low'], spawn: ['ry_harp', 'ry_gold_hit'], purr: ['ry_swell'], dissolve: ['ry_shimmer'] },
    biohazard: { tap: ['bh_squelch', 'bh_pop', 'bh_geiger', 'bh_sizzle'], spawn: ['bh_bubbles', 'bh_splat'], purr: ['bh_cauldron'], dissolve: ['bh_hiss'] }
  };
  const PX_AMB = { cyberpunk: ['cyb_modem', 'cyb_chirp'], royal: ['ry_chime', 'ry_shimmer'], biohazard: ['bh_geiger_burst', 'bh_bubbles', 'bh_cauldron'] };
  function pxSound(name) { try { if (pxAudio() && PX_SND[name]) PX_SND[name](); } catch (e) {} }
  const _pxPrevAsmr = playAsmrSound;
  playAsmrSound = function (kind) {
    const pack = pxActivePack();
    if (pack && state.soundEnabled) {
      const v = PX_VAR[pack]; pxSound(pxPick(v[kind] || v.tap)); return;
    }
    return _pxPrevAsmr(kind);
  };
  (function pxAmbientTick() {
    setTimeout(pxAmbientTick, pxR(6000, 13000));
    try {
      if (document.hidden || !state.soundEnabled || !audioCtx || audioCtx.state !== 'running') return;
      const pk = pxThemePack(); if (pk) pxSound(pxPick(PX_AMB[pk]));
    } catch (e) {}
  })();

  // ---------- 3. Анимации касания ----------
  const pxFx = [];
  function pxTouch(pack, x, y, strong) {
    if (pxFx.length > 14) pxFx.shift();
    const n = strong ? 1 : 0;
    const f = { pack, x, y, t: 0, strong: !!strong, life: strong ? (pack === 'royal' ? 1.15 : pack === 'biohazard' ? 1.25 : 0.95) : 0.55, d: {} };
    if (pack === 'cyberpunk') {
      f.d.slices = Array.from({ length: strong ? 8 : 3 }, () => ({ dx: pxR(-70, 70), dy: pxR(-26, 26), w: pxR(14, 40), h: pxR(1.5, 4), c: Math.random() < 0.5 ? '#00f0ff' : '#ff2a85' }));
      if (strong) { for (let i = 0; i < 6; i++) spawnNote(x + pxR(-26, 26), y + pxR(-20, 10), Math.random() < 0.5 ? '0' : '1', Math.random() < 0.5 ? '#00f0ff' : '#00ff9d'); spawnSparkle(x, y, 6, '#ff2a85'); }
    } else if (pack === 'royal') {
      const N = strong ? 10 : 4;
      f.d.shards = Array.from({ length: N }, (_, i) => ({ a: (i / N) * Math.PI * 2 + pxR(-0.2, 0.2), sp: pxR(60, 110), s: pxR(3, 6.5), rot: pxR(0, 6) }));
      f.d.coins = strong ? Array.from({ length: 7 }, () => ({ vx: pxR(-55, 55), vy: pxR(-150, -70), rot: pxR(0, 6), s: pxR(4, 6.5) })) : [];
      if (strong) spawnSparkle(x, y, 10, '#facc15');
    } else {
      f.d.blobs = Array.from({ length: strong ? 12 : 4 }, () => ({ a: pxR(0, Math.PI * 2), sp: pxR(50, 140), s: pxR(2.5, 6), c: pxPick(['#a3e635', '#84cc16', '#bef264', '#65a30d']) }));
      f.d.bubbles = Array.from({ length: strong ? 5 : 2 }, () => ({ ox: pxR(-22, 22), sp: pxR(30, 70), r: pxR(2.5, 6) }));
      if (strong) spawnSmokePuff(x, y, 6, 'rgba(132, 204, 22, 0.6)');
    }
    pxFx.push(f);
    if (strong) setTimeout(() => pxSound(pack === 'cyberpunk' ? 'cyb_modem' : pack === 'royal' ? 'ry_gold_hit' : 'bh_splat'), 40);
  }
  function pxStar(s) {
    ctx.beginPath();
    ctx.moveTo(0, -s); ctx.quadraticCurveTo(0, 0, s, 0); ctx.quadraticCurveTo(0, 0, 0, s);
    ctx.quadraticCurveTo(0, 0, -s, 0); ctx.quadraticCurveTo(0, 0, 0, -s); ctx.fill();
  }
  function pxDrawFx(f) {
    const e = Math.min(1, f.t / f.life), inv = 1 - e, ease = 1 - Math.pow(1 - e, 3);
    ctx.save(); ctx.translate(f.x, f.y);
    if (f.pack === 'cyberpunk') {
      const R = f.strong ? 18 + ease * 86 : 10 + ease * 46;
      ctx.globalAlpha = inv; ctx.lineWidth = f.strong ? 3 : 2;
      ctx.strokeStyle = '#00f0ff'; ctx.beginPath(); ctx.arc(-3, 0, R, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ff2a85'; ctx.beginPath(); ctx.arc(3, 0, R, 0, Math.PI * 2); ctx.stroke();
      f.d.slices.forEach((s) => { ctx.fillStyle = s.c; ctx.fillRect(s.dx * ease - s.w / 2, s.dy, s.w, s.h); });
      if (f.strong) {
        const k = 38 - 16 * ease, L = 9;
        ctx.strokeStyle = '#00ff9d'; ctx.lineWidth = 2; ctx.beginPath();
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach((q) => { ctx.moveTo(q[0] * k, q[1] * (k - L)); ctx.lineTo(q[0] * k, q[1] * k); ctx.lineTo(q[0] * (k - L), q[1] * k); });
        ctx.stroke();
      } else {
        ctx.fillStyle = '#00ff9d'; const d = 6 + ease * 14;
        ctx.fillRect(-d, -1, 6, 2); ctx.fillRect(d - 6, -1, 6, 2); ctx.fillRect(-1, -d, 2, 6); ctx.fillRect(-1, d - 6, 2, 6);
      }
    } else if (f.pack === 'royal') {
      ctx.globalAlpha = inv; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1 + 4 * inv;
      ctx.beginPath(); ctx.arc(0, 0, 14 + ease * (f.strong ? 70 : 40), 0, Math.PI * 2); ctx.stroke();
      const e2 = pxClamp((e - 0.18) / 0.82, 0, 1);
      ctx.globalAlpha = 1 - e2; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 8 + (1 - Math.pow(1 - e2, 3)) * (f.strong ? 52 : 28), 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = inv;
      f.d.shards.forEach((s) => {
        ctx.save(); ctx.translate(Math.cos(s.a) * s.sp * ease, Math.sin(s.a) * s.sp * ease); ctx.rotate(s.rot + e * 5);
        ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#fef9c3'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, -s.s * 1.5); ctx.lineTo(s.s, 0); ctx.lineTo(0, s.s * 1.5); ctx.lineTo(-s.s, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      });
      if (e < 0.5) { ctx.globalAlpha = 1; ctx.fillStyle = '#fffbe0'; pxStar(26 * Math.sin((e / 0.5) * Math.PI)); }
      f.d.coins.forEach((c) => {
        const tt = f.t; ctx.globalAlpha = inv; ctx.fillStyle = '#eab308'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(c.vx * tt, c.vy * tt + 130 * tt * tt, c.s * Math.abs(Math.cos(c.rot + tt * 9)) + 0.6, c.s, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
    } else {
      ctx.globalAlpha = 0.45 * inv; ctx.fillStyle = 'rgba(132, 204, 22, 0.6)';
      ctx.beginPath(); ctx.ellipse(0, 14, 30 * ease + 4, 10 * ease + 2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = inv; ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 1 + 3 * inv;
      ctx.beginPath(); ctx.arc(0, 0, 10 + ease * (f.strong ? 60 : 34), 0, Math.PI * 2); ctx.stroke();
      if (f.strong) {
        ctx.save(); ctx.rotate(e * 3); ctx.strokeStyle = '#bef264'; ctx.lineWidth = 2;
        for (let k = 0; k < 3; k++) { const an = k * Math.PI * 2 / 3; ctx.beginPath(); ctx.arc(Math.cos(an) * 10 * (0.6 + ease), Math.sin(an) * 10 * (0.6 + ease), 6 * (1 - e * 0.4), 0, Math.PI * 2); ctx.stroke(); }
        ctx.restore();
      }
      f.d.blobs.forEach((b) => {
        const tt = f.t; ctx.fillStyle = b.c; ctx.beginPath();
        ctx.arc(Math.cos(b.a) * b.sp * tt, Math.sin(b.a) * b.sp * tt + 110 * tt * tt, b.s * (1 - e * 0.6), 0, Math.PI * 2); ctx.fill();
      });
      ctx.strokeStyle = '#d9f99d'; ctx.lineWidth = 1.2;
      f.d.bubbles.forEach((b) => { ctx.beginPath(); ctx.arc(b.ox, -b.sp * f.t - 6, b.r, 0, Math.PI * 2); ctx.stroke(); });
    }
    ctx.restore();
  }
  const _pxPrevTrig = triggerPackClickEffect;
  triggerPackClickEffect = function (c) {
    if (!c) return;
    const pack = getEffectivePack(c);
    if (PX_PACKS.indexOf(pack) >= 0) { pxTouch(pack, c.x, c.y, true); return; }
    return _pxPrevTrig(c);
  };
  canvas.addEventListener('pointerdown', (e) => {
    try {
      const pack = pxActivePack(); if (!pack || isEdgeSwiping) return;
      const rect = canvas.getBoundingClientRect(); const px = e.clientX - rect.left, py = e.clientY - rect.top;
      if (floatingGiftBox && Math.hypot(floatingGiftBox.x - px, floatingGiftBox.y - py) < 42) return;
      for (const c of creatures) if (Math.hypot(c.x - px, c.y - py) < 48) return;
      pxTouch(pack, px, py, false);
    } catch (err) {}
  });

  // ---------- 4. Новые анимации (по 6 на пак) ----------
  const PX_BEH = {};
  function pxState(c) { if (!c.px || c.px.beh !== c.behavior) c.px = { beh: c.behavior, ox: c.x, oy: c.y }; return c.px; }
  const pxTick = (P, dt, every, fn) => { P.a = (P.a || 0) - dt; if (P.a <= 0) { P.a = every; fn(); } };
  const pxHex = (cx, cy, s) => { ctx.beginPath(); for (let k = 0; k < 6; k++) { const q = k * Math.PI / 3 + Math.PI / 6; const hx = cx + Math.cos(q) * s, hy = cy + Math.sin(q) * s; if (k) ctx.lineTo(hx, hy); else ctx.moveTo(hx, hy); } ctx.closePath(); };

  PX_BEH.cyb_neon_rain = { dur: 4.6, snd: 'cyb_hum',
    sim(c, dt, P) { c.spinAngle = Math.sin(c.actionElapsed * 2) * 0.05; pxTick(P, dt, 0.28, () => ripples.push({ x: c.x + pxR(-26, 26), y: c.y + c.radius + 8, r: 4, alpha: 0.55 })); },
    draw(c, x, y, r, t) {
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 16; i++) {
        const sx = x - 52 + pxHash(i + 3) * 104, ph = (t * 1.5 + pxHash(i * 7)) % 1, sy = y - r - 56 + ph * (r * 2 + 86);
        ctx.strokeStyle = i % 3 === 0 ? '#ff2a85' : '#00f0ff'; ctx.globalAlpha = 0.25 + 0.55 * (1 - Math.abs(ph - 0.5) * 2);
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - 2.5, sy + 11); ctx.stroke();
      }
      ctx.globalAlpha = 0.5; ctx.strokeStyle = '#00f0ff'; ctx.beginPath(); ctx.ellipse(x, y + r + 8, 30 + Math.sin(t * 4) * 3, 6, 0, 0, Math.PI * 2); ctx.stroke();
    } };
  PX_BEH.cyb_glitch_jump = { dur: 4.4, snd: 'cyb_glitch', init(c, P) { P.g = []; P.a = 0.4; },
    sim(c, dt, P) {
      P.g = P.g || [];
      pxTick(P, dt, pxR(0.55, 0.95), () => {
        P.g.push({ x: c.x, y: c.y, al: 0.7 }); spawnSparkle(c.x, c.y, 4, '#00f0ff');
        c.x = pxClamp(c.x + pxR(-120, 120), 70, width - 70); c.y = pxClamp(c.y + pxR(-80, 80), 130, height - 130);
        spawnSparkle(c.x, c.y, 4, '#ff2a85'); pxSound('cyb_glitch'); c.squashX = 1.2; c.squashY = 0.85;
      });
      P.g.forEach((g) => { g.al -= dt * 1.1; }); P.g = P.g.filter((g) => g.al > 0);
    },
    draw(c, x, y, r, t, P) {
      (P.g || []).forEach((g) => {
        ctx.globalAlpha = Math.max(0, g.al); ctx.lineWidth = 2;
        ctx.strokeStyle = '#00f0ff'; ctx.beginPath(); ctx.roundRect(g.x - r - 3, g.y - r, r * 2, r * 2, 13); ctx.stroke();
        ctx.strokeStyle = '#ff2a85'; ctx.beginPath(); ctx.roundRect(g.x - r + 3, g.y - r + 2, r * 2, r * 2, 13); ctx.stroke();
      });
    } };
  PX_BEH.cyb_hoverboard = { dur: 5,
    sim(c, dt, P) {
      c.x += c.facing * 1.9; c.y += Math.sin(c.actionElapsed * 5) * 0.35; c.spinAngle = c.facing * 0.07;
      if (c.x > width - 68) c.facing = -1; if (c.x < 68) c.facing = 1;
      pxTick(P, dt, 0.14, () => spawnSparkle(c.x - c.facing * 22, c.y + c.radius + 8, 1, '#ff2a85'));
    },
    draw(c, x, y, r) {
      const f = c.facing || 1, by = y + r + 4;
      const g = ctx.createRadialGradient(x, by + 4, 2, x, by + 4, 34); g.addColorStop(0, 'rgba(255,42,133,0.55)'); g.addColorStop(1, 'rgba(255,42,133,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, by + 5, 34, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#160c2e'; ctx.strokeStyle = '#00f0ff'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(x - 27, by - 3, 54, 7, 3.5); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ff2a85'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - 18, by + 0.5); ctx.lineTo(x + 18, by + 0.5); ctx.stroke();
      ctx.strokeStyle = '#00f0ff';
      for (let i = 0; i < 3; i++) { ctx.globalAlpha = 0.6 - i * 0.15; ctx.beginPath(); ctx.moveTo(x - f * (32 + i * 8), y - 6 + i * 8); ctx.lineTo(x - f * (46 + i * 12), y - 6 + i * 8); ctx.stroke(); }
    } };
  PX_BEH.cyb_firewall = { dur: 4.4, snd: 'cyb_laser',
    sim(c, dt, P) { const s = Math.sin(c.actionElapsed * 6); c.squashX = 1 + s * 0.04; c.squashY = 1 - s * 0.04; pxTick(P, dt, 0.8, () => ripples.push({ x: c.x, y: c.y, r: 18, alpha: 0.7 })); },
    draw(c, x, y, r, t) {
      ctx.lineWidth = 1.8;
      for (let i = 0; i < 8; i++) {
        const a = t * 0.9 + i * Math.PI / 4;
        ctx.globalAlpha = 0.45 + 0.4 * Math.sin(t * 5 + i); ctx.strokeStyle = i % 2 ? '#ff2a85' : '#00f0ff';
        pxHex(x + Math.cos(a) * (r + 16), y + Math.sin(a) * (r + 16), 7); ctx.stroke();
      }
      ctx.globalAlpha = 0.9; ctx.strokeStyle = '#00f0ff'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, r + 26, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      if (Math.sin(t * 8) > -0.3) { ctx.fillStyle = '#ff2a85'; ctx.font = '700 9px monospace'; ctx.textAlign = 'center'; ctx.fillText('FIREWALL', x, y - r - 34); }
    } };
  PX_BEH.cyb_download = { dur: 4.4, init(c, P) { P.done = false; },
    sim(c, dt, P) {
      P.p = Math.min(1, c.actionElapsed / 3.2); c.x += Math.sin(c.actionElapsed * 60) * 0.25;
      pxTick(P, dt, 0.3, () => spawnNote(c.x + pxR(-20, 20), c.y - 26, Math.random() < 0.5 ? '0' : '1', '#00ff9d'));
      if (P.p >= 1 && !P.done) { P.done = true; spawnSparkle(c.x, c.y - 20, 10, '#00ff9d'); pxSound('cyb_ok'); }
    },
    draw(c, x, y, r, t, P) {
      const p = P.p || 0, bx = x - 26, by = y - r - 30;
      ctx.fillStyle = '#0c0717'; ctx.strokeStyle = '#00f0ff'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(bx, by, 52, 9, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = p >= 1 ? '#00ff9d' : '#ff2a85'; ctx.fillRect(bx + 2, by + 2, 48 * p, 5);
      ctx.fillStyle = '#00f0ff'; ctx.font = '700 9px monospace'; ctx.textAlign = 'center'; ctx.fillText(p >= 1 ? 'DONE' : Math.floor(p * 100) + '%', x, by - 3);
    } };
  PX_BEH.cyb_synth_dance = { dur: 4.6, snd: 'cyb_arp',
    sim(c, dt, P) {
      c.hopOffset = -Math.abs(Math.sin(c.actionElapsed * 9)) * 5; c.spinAngle = Math.sin(c.actionElapsed * 9) * 0.14;
      pxTick(P, dt, 0.5, () => spawnNote(c.x + pxR(-20, 20), c.y - 26, pxPick(['♪', '♫', '♬']), pxPick(['#ff2a85', '#00f0ff', '#e879f9'])));
    },
    draw(c, x, y, r, t) {
      for (let i = 0; i < 9; i++) { const h = 6 + Math.abs(Math.sin(t * 9 + i * 0.9)) * 18; ctx.fillStyle = 'hsl(' + (180 + i * 17) + ',100%,60%)'; ctx.fillRect(x - 27 + i * 7, y + r + 16 - h, 5, h); }
    } };

  PX_BEH.ry_coin_flip = { dur: 4.4, init(c, P) { P.k = 0; },
    sim(c) { const s = c.actionElapsed * 3.1, k = Math.floor(s / Math.PI), P = pxState(c); if (k !== P.k) { P.k = k; pxSound('ry_coin'); spawnSparkle(c.x + (c.facing || 1) * 18, c.y - 8, 3, '#facc15'); } },
    draw(c, x, y, r, t) {
      const h = Math.abs(Math.sin(t * 3.1)) * 54, cx = x + (c.facing || 1) * r * 0.6, cy = y - r * 0.4 - h, rx = Math.max(1.2, Math.abs(Math.cos(t * 10)) * 8);
      ctx.fillStyle = '#eab308'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(cx, cy, rx, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (rx > 4) { ctx.fillStyle = '#78350f'; ctx.font = '700 9px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('♛', cx, cy + 0.5); }
    } };
  PX_BEH.ry_waltz = { dur: 4.8, snd: 'ry_harp',
    sim(c, dt, P) {
      const t = c.actionElapsed * 1.8, tx = pxClamp(P.ox + Math.cos(t) * 42, 70, width - 70), ty = pxClamp(P.oy + Math.sin(t) * 20, 130, height - 130);
      c.x += (tx - c.x) * 0.12; c.y += (ty - c.y) * 0.12; c.spinAngle = Math.sin(t * 2) * 0.2;
      pxTick(P, dt, 0.22, () => spawnSparkle(c.x, c.y + c.radius * 0.6, 1, pxPick(['#facc15', '#fef08a'])));
    },
    draw(c, x, y, r, t, P) {
      ctx.globalAlpha = 0.28; ctx.setLineDash([4, 6]); ctx.strokeStyle = '#eab308'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(P.ox, P.oy, 42, 20, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      ctx.globalAlpha = 0.9; ctx.fillStyle = '#fde047'; ctx.font = '700 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('♪', x + Math.cos(t * 3) * 28, y - r - 8 - Math.abs(Math.sin(t * 3)) * 8);
    } };
  PX_BEH.ry_knighting = { dur: 4.2,
    sim(c) { const P = pxState(c), s = Math.sin(c.actionElapsed * 3); if (s > 0.92 && !P.hit) { P.hit = true; pxSound('ry_sword'); spawnSparkle(c.x + (c.facing || 1) * 30, c.y - 18, 6, '#fef08a'); } if (s < 0.5) P.hit = false; c.spinAngle = s * 0.06; },
    draw(c, x, y, r, t) {
      const f = c.facing || 1; ctx.translate(x + f * r * 0.85, y + 2); ctx.scale(f, 1); ctx.rotate(0.35 + Math.sin(t * 3) * 0.9);
      ctx.fillStyle = '#e5e7eb'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-2.5, -4); ctx.lineTo(0, -38); ctx.lineTo(2.5, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#eab308'; ctx.fillRect(-8, -6, 16, 3.5); ctx.fillStyle = '#3f2a14'; ctx.fillRect(-1.8, -3, 3.6, 9); ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(0, 8, 2.6, 0, Math.PI * 2); ctx.fill();
      if (Math.sin(t * 3) > 0.8) { ctx.fillStyle = '#fffbe0'; ctx.translate(0, -38); pxStar(9); }
    } };
  PX_BEH.ry_fanfare = { dur: 4.2, snd: 'ry_fanfare',
    sim(c, dt, P) { c.hopOffset = -Math.abs(Math.sin(c.actionElapsed * 5)) * 3; pxTick(P, dt, 0.4, () => spawnNote(c.x + (c.facing || 1) * (c.radius + 26), c.y - 16, pxPick(['♪', '♫']), '#facc15')); },
    draw(c, x, y, r, t) {
      const f = c.facing || 1; ctx.strokeStyle = '#eab308'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + f * r * 0.55, y - 2); ctx.lineTo(x + f * (r + 20), y - 10); ctx.stroke();
      ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.moveTo(x + f * (r + 18), y - 10); ctx.lineTo(x + f * (r + 30), y - 22); ctx.lineTo(x + f * (r + 30), y + 2); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.6; const a0 = f > 0 ? -0.8 : Math.PI - 0.8;
      for (let i = 0; i < 3; i++) { const e = (t * 1.4 + i / 3) % 1; ctx.globalAlpha = 1 - e; ctx.beginPath(); ctx.arc(x + f * (r + 30), y - 10, 6 + e * 22, a0, a0 + 1.6); ctx.stroke(); }
    } };
  PX_BEH.ry_candelabra = { dur: 4.8, snd: 'ry_chime',
    sim(c, dt, P) { c.hopOffset = -4 + Math.sin(c.actionElapsed * 3) * 3; pxTick(P, dt, 0.5, () => spawnSparkle(c.x + pxR(-30, 30), c.y - 30, 1, '#fde047')); },
    draw(c, x, y, r, t) {
      for (let i = 0; i < 3; i++) {
        const a = t * 1.2 + i * Math.PI * 2 / 3, cx = x + Math.cos(a) * (r + 18), cy = y + Math.sin(a) * (r * 0.6 + 8), fl = Math.sin(t * 14 + i * 2) * 1.2;
        const g = ctx.createRadialGradient(cx, cy - 6, 1, cx, cy - 6, 15); g.addColorStop(0, 'rgba(253,224,71,0.55)'); g.addColorStop(1, 'rgba(253,224,71,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 6, 15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(cx - 2.5, cy - 2, 5, 11);
        ctx.fillStyle = '#fb923c'; ctx.beginPath(); ctx.ellipse(cx, cy - 6, 2.6, 4.5 + fl, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.ellipse(cx, cy - 5.5, 1.3, 2.6, 0, 0, Math.PI * 2); ctx.fill();
      }
    } };
  PX_BEH.ry_throne_sit = { dur: 5, snd: 'ry_swell',
    sim(c, dt, P) { c.vx *= 0.8; c.vy *= 0.8; c.hopOffset = -2; c.squashY = 1 + Math.sin(c.actionElapsed * 2) * 0.02; pxTick(P, dt, 1.1, () => spawnSparkle(c.x, c.y - c.radius - 10, 2, '#facc15')); },
    draw(c, x, y, r) {
      ctx.fillStyle = '#5a1426'; ctx.strokeStyle = '#eab308'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(x - r - 12, y - 4, 9, r + 14, 3); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(x + r + 3, y - 4, 9, r + 14, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#eab308'; ctx.beginPath(); ctx.roundRect(x - r - 16, y + r + 8, 2 * r + 32, 7, 3); ctx.fill();
      ctx.fillStyle = '#facc15';
      [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(x + s * (r + 8), y - r - 14); ctx.lineTo(x + s * (r + 12), y - r + 2); ctx.lineTo(x + s * (r + 4), y - r + 2); ctx.closePath(); ctx.fill(); });
    } };

  PX_BEH.bh_spore_cloud = { dur: 4.6, snd: 'bh_hiss',
    sim(c, dt, P) {
      const p = Math.sin(c.actionElapsed * 4); c.squashX = 1 + p * 0.05; c.squashY = 1 - p * 0.05;
      pxTick(P, dt, 0.2, () => { spawnSmokePuff(c.x + pxR(-16, 16), c.y - 4, 2, 'rgba(132, 204, 22, 0.45)'); if (Math.random() < 0.5) spawnSparkle(c.x + pxR(-30, 30), c.y + pxR(-30, 20), 1, '#bef264'); });
    },
    draw(c, x, y, r, t) {
      for (let i = 0; i < 7; i++) {
        const a = t * 0.8 + i * Math.PI * 2 / 7, rr = r + 14 + Math.sin(t * 2 + i) * 4, cx = x + Math.cos(a) * rr, cy = y + Math.sin(a) * rr * 0.8;
        const g = ctx.createRadialGradient(cx, cy, 1, cx, cy, 11); g.addColorStop(0, 'rgba(190,242,100,0.55)'); g.addColorStop(1, 'rgba(132,204,22,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
      }
    } };
  PX_BEH.bh_decontam = { dur: 4.4, snd: 'bh_hiss',
    sim(c, dt, P) { c.spinAngle = Math.sin(c.actionElapsed * 3) * 0.05; pxTick(P, dt, 0.16, () => spawnBubble(c.x + pxR(-18, 18), c.y + c.radius, false)); },
    draw(c, x, y, r, t) {
      ctx.fillStyle = '#64748b'; ctx.beginPath(); ctx.roundRect(x - 14, y - r - 28, 28, 8, 3); ctx.fill(); ctx.fillRect(x - 2, y - r - 36, 4, 9);
      ctx.strokeStyle = '#bae6fd'; ctx.lineWidth = 1.6;
      for (let i = 0; i < 9; i++) { const ph = (t * 2.2 + pxHash(i)) % 1, lx = x + (-18 + i * 4.5) * (1 + ph * 0.8), ly = y - r - 18 + ph * (r * 2 + 36); ctx.globalAlpha = 0.85 * (1 - ph * 0.5); ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx, ly + 8); ctx.stroke(); }
      ctx.globalAlpha = 0.7; ctx.fillStyle = '#f0f9ff'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(x - 24 + i * 12, y + r + 6 - Math.abs(Math.sin(t * 3 + i)) * 3, 4 + (i % 2) * 2, 0, Math.PI * 2); ctx.fill(); }
    } };
  PX_BEH.bh_mutate = { dur: 4.4, snd: 'bh_squelch',
    sim(c, dt, P) { const s = Math.sin(c.actionElapsed * 7); c.squashX = 1 + s * 0.12; c.squashY = 1 - s * 0.1; pxTick(P, dt, 0.35, () => spawnSparkle(c.x + pxR(-26, 26), c.y + pxR(-26, 26), 1, pxPick(['#a3e635', '#c084fc']))); },
    draw(c, x, y, r, t) {
      const m = 0.5 + 0.5 * Math.sin(t * 4), gl = ctx.createRadialGradient(x, y, r * 0.5, x, y, r + 16);
      gl.addColorStop(0, 'rgba(163,230,53,0)'); gl.addColorStop(1, 'rgba(' + Math.round(163 + 29 * m) + ',' + Math.round(230 - 98 * m) + ',' + Math.round(53 + 199 * m) + ',0.4)');
      ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y, r + 16, 0, Math.PI * 2); ctx.fill();
      [[-10, -r * 0.35], [11, -r * 0.5], [0, -r * 0.65]].forEach((e, i) => {
        ctx.fillStyle = '#f7fee7'; ctx.strokeStyle = '#4d7c0f'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x + e[0], y + e[1], 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1a2e05'; ctx.beginPath(); ctx.arc(x + e[0] + Math.sin(t * 3 + i) * 1.5, y + e[1], 1.9, 0, Math.PI * 2); ctx.fill();
      });
      ctx.strokeStyle = '#84cc16'; ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) { const bx = x - 14 + i * 14; ctx.beginPath(); ctx.moveTo(bx, y - r + 2); ctx.quadraticCurveTo(bx + Math.sin(t * 5 + i) * 8, y - r - 10, bx + Math.sin(t * 4 + i) * 5, y - r - 18); ctx.stroke(); }
    } };
  PX_BEH.bh_geiger_crackle = { dur: 4.4, init(c, P) { P.n = 0.3; },
    sim(c, dt, P) { if (Math.random() < dt * 9) { pxSound('bh_geiger'); P.n = Math.min(1, 0.35 + Math.random() * 0.65); spawnSparkle(c.x + pxR(-28, 28), c.y + pxR(-28, 28), 1, '#bef264'); } P.n = (P.n || 0.3) + (0.3 - (P.n || 0.3)) * dt * 3; c.x += pxR(-0.4, 0.4); },
    draw(c, x, y, r, t, P) {
      const gx = x + r + 16, gy = y - r + 6;
      ctx.fillStyle = '#0f1310'; ctx.strokeStyle = '#eab308'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(gx, gy, 13, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      const a = Math.PI + (P.n || 0.3) * Math.PI; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(a) * 11, gy + Math.sin(a) * 11); ctx.stroke();
      ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 1.4; ctx.setLineDash([3, 5]);
      for (let k = 0; k < 2; k++) { const e = (t * 0.8 + k * 0.5) % 1; ctx.globalAlpha = 1 - e; ctx.beginPath(); ctx.arc(x, y, r + 6 + e * 24, 0, Math.PI * 2); ctx.stroke(); }
      ctx.setLineDash([]);
    } };
  PX_BEH.bh_siren_spin = { dur: 4.4, snd: 'bh_alarm',
    sim(c, dt, P) { c.x += Math.sin(c.actionElapsed * 30) * 0.2; pxTick(P, dt, 0.9, () => pxSound('bh_alarm')); },
    draw(c, x, y, r, t) {
      const a = t * 6, bx = x, by = y - r - 8;
      [[a, 'rgba(239,68,68,'], [a + Math.PI, 'rgba(234,179,8,']].forEach((p) => {
        const g = ctx.createRadialGradient(bx, by, 2, bx, by, 86); g.addColorStop(0, p[1] + '0.5)'); g.addColorStop(1, p[1] + '0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(bx, by); ctx.arc(bx, by, 86, p[0] - 0.3, p[0] + 0.3); ctx.closePath(); ctx.fill();
      });
      ctx.fillStyle = Math.sin(a) > 0 ? '#ef4444' : '#eab308'; ctx.beginPath(); ctx.arc(bx, by, 7, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#27272a'; ctx.fillRect(bx - 9, by, 18, 4);
    } };
  PX_BEH.bh_acid_melt = { dur: 4.4, snd: 'bh_sizzle',
    sim(c, dt, P) { const p = Math.min(1, c.actionElapsed / (c.actionElapsed + c.behaviorTimer + 0.01)), s = Math.sin(p * Math.PI); c.squashY = 1 - 0.2 * s; c.squashX = 1 + 0.16 * s; pxTick(P, dt, 0.28, () => spawnBubble(c.x + pxR(-14, 14), c.y + c.radius * 0.6, false)); },
    draw(c, x, y, r, t) {
      const p = Math.min(1, t / (t + Math.max(0.01, c.behaviorTimer))), s = Math.sin(p * Math.PI);
      ctx.fillStyle = 'rgba(132,204,22,0.6)'; ctx.strokeStyle = '#bef264'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, y + r + 6, 12 + 34 * s, 4 + 6 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#a3e635';
      for (let i = 0; i < 3; i++) { const ph = (t * 1.1 + i / 3) % 1; ctx.beginPath(); ctx.ellipse(x - 14 + i * 14, y + r * 0.6 + ph * (r * 0.5 + 8), 2.2, 3.4 + ph * 3, 0, 0, Math.PI * 2); ctx.fill(); }
    } };

  Object.keys(PX_BEH).forEach((k) => {
    const arr = k.indexOf('cyb_') === 0 ? CYBERPUNK_BEHAVIORS : k.indexOf('ry_') === 0 ? ROYAL_BEHAVIORS : BIOHAZARD_BEHAVIORS;
    if (arr.indexOf(k) < 0) arr.push(k);
  });
  const _pxPrevSetBeh = setBehavior;
  setBehavior = function (c, type, customDuration) {
    _pxPrevSetBeh(c, type, customDuration);
    const def = PX_BEH[type];
    if (def && c.behavior === type) {
      c.behaviorTimer = def.dur * pxR(0.92, 1.18); c.auxTimer = 0.1; c.px = { beh: type, ox: c.x, oy: c.y };
      if (def.init) def.init(c, c.px);
      if (def.snd) pxSound(def.snd);
    }
  };
  const _pxPrevUpdate = updateSimulation;
  updateSimulation = function (dt) {
    _pxPrevUpdate(dt);
    try {
      for (const c of creatures) { if (c.isDragging) continue; const def = PX_BEH[c.behavior]; if (def && def.sim) def.sim(c, dt, pxState(c)); }
      for (let i = pxFx.length - 1; i >= 0; i--) { pxFx[i].t += dt; if (pxFx[i].t >= pxFx[i].life) pxFx.splice(i, 1); }
    } catch (e) {}
  };
  const _pxPrevRender = renderScene;
  renderScene = function () {
    _pxPrevRender();
    for (const c of creatures) {
      const def = PX_BEH[c.behavior]; if (!def || !def.draw) continue;
      ctx.save();
      try { def.draw(c, c.x, c.y + Math.sin(c.phase) * 3.5 + (c.hopOffset || 0), c.radius || 34, c.actionElapsed, pxState(c)); } catch (e) {}
      ctx.restore();
    }
    for (const f of pxFx) { ctx.save(); try { pxDrawFx(f); } catch (e) {} ctx.restore(); }
  };

  // ---------- 5. Рамки (ауры) ----------
  GIFT_ITEMS.push(
    { id: 'cyb2_circuit', icon: '🔌', nameRu: 'Схемная плата', nameEn: 'Circuit Board', descRu: 'Киберпанк • Бегущий импульс по дорожкам', descEn: 'Cyberpunk • Pulse on circuit traces', pack: 'cyberpunk' },
    { id: 'cyb2_hexshield', icon: '⬡', nameRu: 'Гекс-щит', nameEn: 'Hex Shield', descRu: 'Киберпанк • Вращающиеся соты', descEn: 'Cyberpunk • Rotating hex cells', pack: 'cyberpunk' },
    { id: 'cyb2_hud', icon: '🎯', nameRu: 'HUD-прицел', nameEn: 'HUD Lock', descRu: 'Киберпанк • Захват цели', descEn: 'Cyberpunk • Target lock', pack: 'cyberpunk' },
    { id: 'cyb2_rain', icon: '🌧️', nameRu: 'Неоновый дождь', nameEn: 'Neon Rain', descRu: 'Киберпанк • Дождь над контуром', descEn: 'Cyberpunk • Rain over the frame', pack: 'cyberpunk' },
    { id: 'ry2_laurel', icon: '🌿', nameRu: 'Золотой лавр', nameEn: 'Golden Laurel', descRu: 'Royal Black • Лавровый венок', descEn: 'Royal Black • Laurel wreath', pack: 'royal' },
    { id: 'ry2_rope', icon: '🎗️', nameRu: 'Бархатный канат', nameEn: 'Velvet Rope', descRu: 'Royal Black • VIP-ограждение', descEn: 'Royal Black • VIP rope', pack: 'royal' },
    { id: 'ry2_diamonds', icon: '💎', nameRu: 'Орбита бриллиантов', nameEn: 'Diamond Orbit', descRu: 'Royal Black • Кружат бриллианты', descEn: 'Royal Black • Orbiting diamonds', pack: 'royal' },
    { id: 'ry2_filigree', icon: '✨', nameRu: 'Золотая филигрань', nameEn: 'Gold Filigree', descRu: 'Royal Black • Двойная золотая нить', descEn: 'Royal Black • Double gold thread', pack: 'royal' },
    { id: 'bh2_trefoil', icon: '☣️', nameRu: 'Кольцо Biohazard', nameEn: 'Biohazard Ring', descRu: 'Biohazard • Вращающиеся знаки', descEn: 'Biohazard • Rotating symbols', pack: 'biohazard' },
    { id: 'bh2_drip', icon: '🧪', nameRu: 'Кислотные капли', nameEn: 'Acid Drips', descRu: 'Biohazard • Капли стекают вниз', descEn: 'Biohazard • Dripping acid', pack: 'biohazard' },
    { id: 'bh2_tape', icon: '🚧', nameRu: 'Оградительная лента', nameEn: 'Caution Tape', descRu: 'Biohazard • Две ленты навстречу', descEn: 'Biohazard • Two counter-rotating tapes', pack: 'biohazard' },
    { id: 'bh2_radpulse', icon: '☢️', nameRu: 'Радиоимпульс', nameEn: 'Radiation Pulse', descRu: 'Biohazard • Расходящиеся волны', descEn: 'Biohazard • Expanding waves', pack: 'biohazard' }
  );
  const PX_AURA = {
    cyb2_circuit(c, r, sq, t) {
      ctx.lineWidth = 1.8; ctx.strokeStyle = 'rgba(0,240,255,0.8)'; ctx.setLineDash([10, 4, 2, 4]); ctx.lineDashOffset = -t * 14; strokeCreatureContour(r + 5, sq); ctx.setLineDash([]);
      for (let i = 0; i < 8; i++) { const p = getContourPoint(i * Math.PI / 4, r + 5, sq); ctx.fillStyle = i % 2 ? '#ff2a85' : '#00f0ff'; ctx.fillRect(p.x - 2.5, p.y - 2.5, 5, 5); }
      const p = getContourPoint(t * 1.1, r + 5, sq); ctx.shadowColor = '#00ff9d'; ctx.shadowBlur = 10; ctx.fillStyle = '#00ff9d'; ctx.beginPath(); ctx.arc(p.x, p.y, 3.6, 0, Math.PI * 2); ctx.fill();
    },
    cyb2_hexshield(c, r, sq, t) {
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 10; i++) { const p = getContourPoint(t * 0.5 + i * Math.PI / 5, r + 13, sq); ctx.strokeStyle = i % 2 ? 'rgba(255,42,133,0.85)' : 'rgba(0,240,255,0.9)'; ctx.globalAlpha = 0.45 + 0.5 * Math.abs(Math.sin(t * 2 + i)); pxHex(p.x, p.y, 5.5); ctx.stroke(); }
      ctx.globalAlpha = 1; ctx.strokeStyle = 'rgba(0,240,255,0.35)'; ctx.lineWidth = 1.2; strokeCreatureContour(r + 7, sq);
    },
    cyb2_hud(c, r, sq, t) {
      const k = r + 9 + Math.sin(t * 3) * 2, L = 11;
      ctx.strokeStyle = '#00f0ff'; ctx.lineWidth = 2.4; ctx.beginPath();
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach((q) => { ctx.moveTo(q[0] * k, q[1] * (k - L)); ctx.lineTo(q[0] * k, q[1] * k); ctx.lineTo(q[0] * (k - L), q[1] * k); }); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,42,133,0.7)'; ctx.lineWidth = 1.2; ctx.beginPath();
      ctx.moveTo(-k - 6, 0); ctx.lineTo(-k + 4, 0); ctx.moveTo(k - 4, 0); ctx.lineTo(k + 6, 0); ctx.moveTo(0, -k - 6); ctx.lineTo(0, -k + 4); ctx.moveTo(0, k - 4); ctx.lineTo(0, k + 6); ctx.stroke();
      if (Math.sin(t * 5) > 0) { ctx.fillStyle = '#ff2a85'; ctx.font = '700 8px monospace'; ctx.textAlign = 'center'; ctx.fillText('LOCK', 0, -k - 8); }
    },
    cyb2_rain(c, r, sq, t) {
      ctx.strokeStyle = 'rgba(0,240,255,0.4)'; ctx.lineWidth = 1.2; strokeCreatureContour(r + 4, sq); ctx.lineWidth = 1.5;
      for (let i = 0; i < 12; i++) { const ph = (t * 0.7 + pxHash(i)) % 1; const x = -r - 4 + pxHash(i + 9) * (r * 2 + 8), y = -r - 22 + ph * (r * 2 + 40); ctx.strokeStyle = i % 3 === 0 ? '#ff2a85' : '#00f0ff'; ctx.globalAlpha = 0.8 * (1 - ph * 0.6); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 2, y + 9); ctx.stroke(); }
    },
    ry2_laurel(c, r, sq, t) {
      for (let s = -1; s <= 1; s += 2) for (let i = 0; i < 8; i++) {
        const an = Math.PI / 2 + s * (0.35 + i * 0.3), x = Math.cos(an) * (r + 8), y = Math.sin(an) * (r + 8) + Math.sin(t * 2 + i) * 0.6;
        ctx.save(); ctx.translate(x, y); ctx.rotate(an + (s > 0 ? Math.PI : 0) + 0.4 * s); ctx.fillStyle = i % 2 ? '#eab308' : '#facc15'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.ellipse(0, 0, 6, 2.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
      }
    },
    ry2_rope(c, r, sq, t) {
      ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 5; strokeCreatureContour(r + 7, sq);
      ctx.strokeStyle = '#eab308'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 5]); ctx.lineDashOffset = -t * 6; strokeCreatureContour(r + 7, sq); ctx.setLineDash([]);
      for (let k = 0; k < 4; k++) { const p = getContourPoint(Math.PI / 4 + k * Math.PI / 2, r + 7, sq); ctx.fillStyle = '#eab308'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fffbe0'; ctx.beginPath(); ctx.arc(p.x - 1.2, p.y - 1.2, 1.2, 0, Math.PI * 2); ctx.fill(); }
    },
    ry2_diamonds(c, r, sq, t) {
      for (let i = 0; i < 5; i++) {
        const p = getContourPoint(t * (0.5 + i * 0.05) + i * Math.PI * 2 / 5, r + 14, sq);
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(t + i); ctx.fillStyle = i % 2 ? '#fef9c3' : '#e0f2fe'; ctx.strokeStyle = '#eab308'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(4, 0); ctx.lineTo(0, 5); ctx.lineTo(-4, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      }
      ctx.fillStyle = '#facc15'; ctx.beginPath(); const cy = -r - 12 + Math.sin(t * 2) * 2;
      ctx.moveTo(-9, cy + 5); ctx.lineTo(-7, cy - 4); ctx.lineTo(-3, cy + 1); ctx.lineTo(0, cy - 6); ctx.lineTo(3, cy + 1); ctx.lineTo(7, cy - 4); ctx.lineTo(9, cy + 5); ctx.closePath(); ctx.fill();
    },
    ry2_filigree(c, r, sq, t) {
      ctx.strokeStyle = 'rgba(250,204,21,0.95)'; ctx.lineWidth = 2.2; strokeCreatureContour(r + 4, sq); ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(254,240,138,0.8)'; strokeCreatureContour(r + 8.5, sq);
      for (let i = 0; i < 14; i++) { const p = getContourPoint(t * 0.4 + i * Math.PI * 2 / 14, r + 6.2, sq); ctx.fillStyle = i % 2 ? '#fef08a' : '#eab308'; ctx.beginPath(); ctx.arc(p.x, p.y, i % 2 ? 1.2 : 2, 0, Math.PI * 2); ctx.fill(); }
    },
    bh2_trefoil(c, r, sq, t) {
      ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 1.6;
      for (let i = 0; i < 6; i++) {
        const p = getContourPoint(t * 0.5 + i * Math.PI / 3, r + 13, sq); ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(t + i);
        for (let k = 0; k < 3; k++) { const an = k * Math.PI * 2 / 3; ctx.beginPath(); ctx.arc(Math.cos(an) * 3, Math.sin(an) * 3, 2.6, 0, Math.PI * 2); ctx.stroke(); } ctx.restore();
      }
    },
    bh2_drip(c, r, sq, t) {
      ctx.strokeStyle = 'rgba(163,230,53,0.8)'; ctx.lineWidth = 2; strokeCreatureContour(r + 3, sq);
      for (let i = 0; i < 5; i++) { const ph = (t * 0.4 + i * 0.23) % 1, x = -r * 0.7 + i * r * 0.35, y = r + 3 + ph * 20; ctx.globalAlpha = 1 - ph; ctx.fillStyle = '#a3e635'; ctx.beginPath(); ctx.ellipse(x, y, 2.2, 3 + ph * 4, 0, 0, Math.PI * 2); ctx.fill(); }
    },
    bh2_tape(c, r, sq, t) {
      ctx.setLineDash([8, 8]); ctx.lineWidth = 6; ctx.strokeStyle = '#eab308'; ctx.lineDashOffset = -t * 10; strokeCreatureContour(r + 4, sq);
      ctx.strokeStyle = '#181c20'; ctx.lineDashOffset = -t * 10 + 8; strokeCreatureContour(r + 4, sq);
      ctx.lineWidth = 3; ctx.strokeStyle = '#eab308'; ctx.lineDashOffset = t * 12; strokeCreatureContour(r + 11, sq);
      ctx.strokeStyle = '#181c20'; ctx.lineDashOffset = t * 12 + 8; strokeCreatureContour(r + 11, sq); ctx.setLineDash([]);
    },
    bh2_radpulse(c, r, sq, t) {
      for (let k = 0; k < 3; k++) { const e = (t * 0.45 + k / 3) % 1; ctx.globalAlpha = (1 - e) * 0.9; ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 2.4 * (1 - e) + 0.6; strokeCreatureContour(r + 3 + e * 20, sq); }
      ctx.globalAlpha = 1; ctx.fillStyle = '#d9f99d';
      for (let i = 0; i < 3; i++) { const p = getContourPoint(t * 1.3 + i * Math.PI * 2 / 3, r + 9, sq); ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2); ctx.fill(); }
    }
  };
  const _pxPrevAura = drawCreatureAuraBack;
  drawCreatureAuraBack = function (c, r) {
    _pxPrevAura(c, r);
    const fn = PX_AURA[c.aura]; if (!fn) return;
    const sq = ['brutal', 'postal', 'biohazard', 'royal', 'cyberpunk'].indexOf(getEffectivePack(c)) >= 0;
    ctx.save(); try { fn(c, r, sq, c.phase || 0); } catch (e) {} ctx.restore();
  };

  // ---------- 6. Анимированные фоны ----------
  const pxBg = document.createElement('canvas');
  pxBg.id = 'packBgCanvas';
  pxBg.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;z-index:0;pointer-events:none;display:none;';
  (document.body ? Promise.resolve() : new Promise((r) => document.addEventListener('DOMContentLoaded', r))).then(() => document.body.insertBefore(pxBg, document.body.firstChild));
  const bgx = pxBg.getContext('2d');
  const PXBG_KATA = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿ01234567890ﾀﾁﾂﾃﾄ';
  function pxBgCyber(g, w, h, t, theme, night) {
    const hy = h * 0.62;
    const sky = g.createLinearGradient(0, 0, 0, hy); sky.addColorStop(0, 'rgba(10,5,30,0)'); sky.addColorStop(1, 'rgba(255,42,133,0.22)'); g.fillStyle = sky; g.fillRect(0, 0, w, hy);
    if (theme.indexOf('matrix') < 0) {
      const sr = Math.min(w, h) * 0.2, sx = w / 2, sy = hy - sr * 0.4;
      g.save(); g.beginPath(); for (let i = 0; i < 9; i++) { const y0 = sy - sr + i * sr * 0.22, th = 1 + i * 0.9; g.rect(sx - sr, y0, sr * 2, Math.max(1, sr * 0.22 - th)); } g.clip();
      const sg = g.createLinearGradient(0, sy - sr, 0, sy + sr); sg.addColorStop(0, '#ffd166'); sg.addColorStop(1, '#ff2a85'); g.globalAlpha = 0.85; g.fillStyle = sg; g.beginPath(); g.arc(sx, sy, sr, 0, Math.PI * 2); g.fill(); g.restore();
    }
    g.fillStyle = '#0b0618';
    for (let i = 0, x = 0; x < w; i++) {
      const bw = 26 + pxHash(i) * 40, bh = 40 + pxHash(i + 50) * (h * 0.22);
      g.fillStyle = '#0b0618'; g.fillRect(x, hy - bh, bw, bh);
      g.fillStyle = 'rgba(0,240,255,0.5)'; g.fillRect(x, hy - bh, bw, 1.5);
      for (let wy = hy - bh + 8; wy < hy - 6; wy += 10) for (let wx = x + 4; wx < x + bw - 5; wx += 8) {
        const hs = pxHash(wx * 3.1 + wy * 1.7 + Math.floor(t * 0.5 + pxHash(wx) * 4)); if (hs > 0.72) { g.fillStyle = hs > 0.9 ? 'rgba(255,42,133,0.8)' : hs > 0.82 ? 'rgba(0,240,255,0.8)' : 'rgba(253,224,71,0.7)'; g.fillRect(wx, wy, 3, 4); }
      }
      if (i % 5 === 2 && Math.sin(t * 3 + i) > -0.4) { g.fillStyle = 'rgba(255,42,133,0.85)'; g.fillRect(x + 4, hy - bh + 14, bw - 8, 3); }
      x += bw + 2;
    }
    g.fillStyle = 'rgba(8,3,20,0.85)'; g.fillRect(0, hy, w, h - hy);
    g.lineWidth = 1;
    for (let k = 0; k < 14; k++) { const z = ((k + t * 0.6) % 14) / 14, y = hy + (h - hy) * z * z; g.strokeStyle = 'rgba(0,240,255,' + (0.1 + 0.4 * z) + ')'; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.strokeStyle = 'rgba(255,42,133,0.3)';
    for (let j = -12; j <= 12; j++) { g.beginPath(); g.moveTo(w / 2 + j * w * 0.012, hy); g.lineTo(w / 2 + j * w * 0.16, h); g.stroke(); }
    if (theme.indexOf('matrix') >= 0 || night) {
      g.font = '14px monospace'; g.textAlign = 'center';
      const cols = Math.floor(w / 20);
      for (let i = 0; i < cols; i++) {
        const sp = 40 + pxHash(i) * 90, head = (t * sp + pxHash(i + 4) * h * 2) % (h + 200) - 100;
        for (let k = 0; k < 11; k++) { const ch = PXBG_KATA.charAt(Math.floor(pxHash(i * 31 + k + Math.floor(t * 3 + k)) * PXBG_KATA.length)); g.fillStyle = k === 0 ? 'rgba(220,255,240,0.9)' : 'rgba(0,255,157,' + (0.5 - k * 0.045) + ')'; g.fillText(ch, i * 20 + 10, head - k * 16); }
      }
    } else {
      g.strokeStyle = 'rgba(0,240,255,0.3)'; g.lineWidth = 1;
      for (let i = 0; i < 50; i++) { const x = pxHash(i) * w, y = ((t * 520 + pxHash(i + 8) * h) % (h + 30)) - 15; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + 14); g.stroke(); }
    }
    if ((t % 6) < 0.16) { g.fillStyle = 'rgba(255,42,133,0.18)'; g.fillRect(pxHash(Math.floor(t)) * 40, pxHash(Math.floor(t) + 1) * h, w, 6); g.fillStyle = 'rgba(0,240,255,0.18)'; g.fillRect(-pxHash(Math.floor(t) + 2) * 40, pxHash(Math.floor(t) + 3) * h, w, 4); }
  }
  function pxBgRoyal(g, w, h, t, theme, night) {
    const light = theme.indexOf('marble') >= 0;
    if (light) { g.strokeStyle = 'rgba(180,123,9,0.16)'; g.lineWidth = 1.2; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(pxHash(i) * w, 0); g.bezierCurveTo(pxHash(i + 1) * w, h * 0.3, pxHash(i + 2) * w, h * 0.6, pxHash(i + 3) * w, h); g.stroke(); } }
    for (let i = 0; i < 5; i++) { const sw = Math.sin(t * 0.4 + i) * 0.05, ax = w / 2 + (i - 2) * w * 0.18; const gr = g.createLinearGradient(w / 2, 0, ax, h * 0.8); gr.addColorStop(0, 'rgba(250,204,21,' + (light ? 0.16 : 0.12) + ')'); gr.addColorStop(1, 'rgba(250,204,21,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(w / 2 - 6, 8); g.lineTo(w / 2 + 6, 8); g.lineTo(ax + w * (0.07 + sw), h * 0.8); g.lineTo(ax - w * (0.07 - sw), h * 0.8); g.closePath(); g.fill(); }
    const cw = w * 0.17;
    for (let side = 0; side < 2; side++) for (let x = 0; x < cw; x += 5) {
      const rel = x / cw, fold = 0.5 + 0.5 * Math.sin(x * 0.45 + t * 0.6 + side * 2), px = side ? w - x - 5 : x;
      g.fillStyle = 'rgba(' + Math.round(70 + fold * 50) + ',' + Math.round(10 + fold * 12) + ',' + Math.round(24 + fold * 16) + ',' + ((light ? 0.55 : 0.9) * Math.pow(1 - rel, 0.8)) + ')';
      g.fillRect(px, 0, 5, h * (0.86 + Math.sin(x * 0.3 + t) * 0.01));
    }
    g.fillStyle = 'rgba(234,179,8,0.85)'; g.fillRect(0, 0, w, 6);
    for (let x = 0; x < w; x += 22) { g.beginPath(); g.arc(x + 11, 6, 11, 0, Math.PI); g.fill(); }
    const cx = w / 2, sy = 10 + Math.sin(t * 1.2) * 2;
    g.strokeStyle = 'rgba(234,179,8,0.7)'; g.lineWidth = 2; g.beginPath(); g.arc(cx, 36, 22, 0, Math.PI); g.stroke();
    for (let i = 0; i < 5; i++) { const a = Math.PI * (i / 4), lx = cx + Math.cos(a) * 22, ly = 36 + Math.sin(a) * 22; const fl = 0.6 + 0.4 * Math.sin(t * 9 + i * 2); const gg = g.createRadialGradient(lx, ly - 4, 0, lx, ly - 4, 12); gg.addColorStop(0, 'rgba(253,224,71,' + fl * 0.6 + ')'); gg.addColorStop(1, 'rgba(253,224,71,0)'); g.fillStyle = gg; g.beginPath(); g.arc(lx, ly - 4, 12, 0, Math.PI * 2); g.fill(); }
    for (let i = 0; i < 40; i++) { const x = pxHash(i) * w, y = h - ((t * (6 + pxHash(i + 3) * 14) + pxHash(i + 9) * h) % h); g.fillStyle = 'rgba(253,224,71,' + (0.15 + 0.5 * Math.abs(Math.sin(t * 2 + i))) + ')'; g.beginPath(); g.arc(x + Math.sin(t + i) * 6, y, 0.8 + pxHash(i + 5) * 1.6, 0, Math.PI * 2); g.fill(); }
    if (!light) { const v = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.45)'); g.fillStyle = v; g.fillRect(0, 0, w, h); }
  }
  function pxBgBio(g, w, h, t, theme, night) {
    g.strokeStyle = 'rgba(163,230,53,0.05)'; g.lineWidth = 1; for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    for (let i = 0; i < 6; i++) { const x = (pxHash(i) + Math.sin(t * 0.1 + i) * 0.08) * w, y = h - ((t * 8 + pxHash(i + 7) * h) % (h * 1.2)) + h * 0.1, rr = 90 + pxHash(i + 2) * 90; const fg = g.createRadialGradient(x, y, 0, x, y, rr); fg.addColorStop(0, 'rgba(132,204,22,0.16)'); fg.addColorStop(1, 'rgba(132,204,22,0)'); g.fillStyle = fg; g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.fill(); }
    g.save(); g.translate(w / 2, h * 0.55); g.rotate(t * 0.08); g.strokeStyle = 'rgba(163,230,53,0.08)'; g.lineWidth = 6; const R = Math.min(w, h) * 0.3;
    for (let k = 0; k < 3; k++) { const an = k * Math.PI * 2 / 3 - Math.PI / 2; g.beginPath(); g.arc(Math.cos(an) * R * 0.5, Math.sin(an) * R * 0.5, R * 0.42, 0, Math.PI * 2); g.stroke(); }
    g.beginPath(); g.arc(0, 0, R * 0.98, 0, Math.PI * 2); g.stroke(); g.restore();
    for (let i = 0; i < 7; i++) { const x = pxHash(i + 20) * w, ph = (t * 0.12 + pxHash(i + 30)) % 1, len = ph * h * 0.3; g.strokeStyle = 'rgba(132,204,22,0.4)'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, len); g.stroke(); g.fillStyle = 'rgba(163,230,53,0.55)'; g.beginPath(); g.arc(x, len + 3, 5, 0, Math.PI * 2); g.fill(); }
    g.strokeStyle = 'rgba(190,242,100,0.3)'; g.lineWidth = 1.2;
    for (let i = 0; i < 24; i++) { const x = pxHash(i + 40) * w + Math.sin(t + i) * 8, y = h - ((t * (20 + pxHash(i) * 40) + pxHash(i + 60) * h) % (h + 20)), rr = 2 + pxHash(i + 5) * 6; g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.stroke(); }
    const off = (t * 20) % 32;
    [[0, 1], [h - 9, 1]].forEach((b) => { g.save(); g.beginPath(); g.rect(0, b[0], w, 9); g.clip(); g.fillStyle = 'rgba(234,179,8,0.38)'; for (let x = -32 + off; x < w + 32; x += 32) { g.beginPath(); g.moveTo(x, b[0] + 9); g.lineTo(x + 12, b[0] + 9); g.lineTo(x + 21, b[0]); g.lineTo(x + 9, b[0]); g.closePath(); g.fill(); } g.restore(); });
    const fl = 0.07 + 0.04 * Math.sin(t * 13) * Math.sin(t * 3.1), vg = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.4, w / 2, h / 2, Math.max(w, h) * 0.75); vg.addColorStop(0, 'rgba(163,230,53,0)'); vg.addColorStop(1, 'rgba(163,230,53,' + fl + ')'); g.fillStyle = vg; g.fillRect(0, 0, w, h);
    const al = Math.max(0, Math.sin(t * 1.3)) * 0.12; if (al > 0.01) { const eg = g.createLinearGradient(0, 0, w * 0.18, 0); eg.addColorStop(0, 'rgba(239,68,68,' + al + ')'); eg.addColorStop(1, 'rgba(239,68,68,0)'); g.fillStyle = eg; g.fillRect(0, 0, w * 0.18, h); }
  }
  let pxBgLast = 0, pxBgT = 0, pxBgW = 0, pxBgH = 0;
  const pxReduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function pxBgLoop(now) {
    requestAnimationFrame(pxBgLoop);
    if (document.hidden || now - pxBgLast < (pxReduced ? 120 : 33)) return;
    const dtt = Math.min(0.1, (now - pxBgLast) / 1000); pxBgLast = now; pxBgT += dtt;
    const pk = pxThemePack();
    if (!pk) { if (pxBg.style.display !== 'none') pxBg.style.display = 'none'; return; }
    if (pxBg.style.display === 'none') pxBg.style.display = 'block';
    const d = Math.min(window.devicePixelRatio || 1, 1.5);
    if (pxBgW !== width || pxBgH !== height) { pxBgW = width; pxBgH = height; pxBg.width = Math.floor(width * d); pxBg.height = Math.floor(height * d); }
    bgx.setTransform(d, 0, 0, d, 0, 0); bgx.clearRect(0, 0, width, height);
    let th = ''; try { th = String(getCurrentWorldTheme() || ''); } catch (e) {}
    try { (pk === 'cyberpunk' ? pxBgCyber : pk === 'royal' ? pxBgRoyal : pxBgBio)(bgx, width, height, pxBgT, th, state.mode === 'night'); } catch (e) {}
  }
  requestAnimationFrame(pxBgLoop);

  // ---------- 7. Рамки интерфейса (CSS) ----------
  (function pxInjectCss() {
    const st = document.createElement('style');
    st.textContent =
      '@keyframes pxNeon{0%,100%{box-shadow:0 0 0 1px rgba(255,42,133,.5),0 0 18px rgba(0,240,255,.25)}50%{box-shadow:0 0 0 1px rgba(0,240,255,.6),0 0 30px rgba(255,42,133,.35)}}' +
      '@keyframes pxHaz{from{background-position:0 0}to{background-position:32px 0}}' +
      'body[data-theme^="cyberpunk"] .modal-card{border:1.5px solid #00f0ff;border-radius:10px;animation:pxNeon 3.2s ease-in-out infinite;' +
      'background:linear-gradient(#ff2a85,#ff2a85) top left/26px 3px no-repeat,linear-gradient(#ff2a85,#ff2a85) top left/3px 26px no-repeat,linear-gradient(#ff2a85,#ff2a85) bottom right/26px 3px no-repeat,linear-gradient(#ff2a85,#ff2a85) bottom right/3px 26px no-repeat,var(--modal-bg)}' +
      'body[data-theme^="royal"] .modal-card{border:1.5px solid #eab308;box-shadow:0 0 0 4px rgba(10,6,3,.9),0 0 0 5.5px rgba(234,179,8,.75),0 0 30px rgba(234,179,8,.3);' +
      'background:linear-gradient(#facc15,#facc15) 6px 6px/10px 2px no-repeat,linear-gradient(#facc15,#facc15) 6px 6px/2px 10px no-repeat,linear-gradient(#facc15,#facc15) calc(100% - 6px) calc(100% - 6px)/10px 2px no-repeat,linear-gradient(#facc15,#facc15) calc(100% - 6px) calc(100% - 6px)/2px 10px no-repeat,var(--modal-bg)}' +
      'body[data-theme^="biohazard"] .modal-card{border:1.5px solid #84cc16;box-shadow:0 0 28px rgba(132,204,22,.3);' +
      'background:repeating-linear-gradient(-45deg,#eab308 0 8px,#181c20 8px 16px) top left/32px 6px repeat-x,var(--modal-bg);animation:pxHaz 2.5s linear infinite}' +
      'body[data-theme^="cyberpunk"] .space-pill.active,body[data-theme^="cyberpunk"] .sticker-cell.selected{box-shadow:0 0 14px #00f0ff,inset 0 0 8px rgba(255,42,133,.5)}' +
      'body[data-theme^="royal"] .space-pill.active,body[data-theme^="royal"] .sticker-cell.selected{box-shadow:0 0 14px #facc15,inset 0 0 0 1px #fef08a}' +
      'body[data-theme^="biohazard"] .space-pill.active,body[data-theme^="biohazard"] .sticker-cell.selected{box-shadow:0 0 14px #a3e635,inset 0 0 0 1px #eab308}' +
      '@media (prefers-reduced-motion:reduce){body .modal-card{animation:none!important}}';
    document.head.appendChild(st);
  })();

  if (document.readyState === 'loading') {  
 document.addEventListener('DOMContentLoaded', bootApp);  
 } else {  
 bootApp();  
 }  
})();
