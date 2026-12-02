const desktop = window.jarvisDesktop || null;
const STORAGE_KEY = 'jarvis_stark_hud_config_v1';

function loadConfig() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

const savedCfg = loadConfig();
let selectedModel = savedCfg.model || 'gemini-2.5-flash';
let ttsEnabled = savedCfg.ttsEnabled !== false;
let lang = savedCfg.lang || 'vi-VN';
let voiceURI = savedCfg.voiceURI || 'cloud:gemini-mientay-nu';
let voiceRate = typeof savedCfg.voiceRate === 'number' ? savedCfg.voiceRate : 1.05;
let voicePitch = typeof savedCfg.voicePitch === 'number' ? savedCfg.voicePitch : 0.96;
let useWindowsSapi = Boolean(savedCfg.useWindowsSapi);
let wakeEnabled = savedCfg.wakeEnabled !== false;
let micEnabled = savedCfg.micEnabled !== false;
let wakePhrases = savedCfg.wakePhrases || 'Jarvis, Hey Jarvis, Hello, Start, Computer';
let orbIconType = (!savedCfg.orbIconType || savedCfg.orbIconType === 'gemini') ? 'mrt' : savedCfg.orbIconType;
let orbColor = savedCfg.orbColor || 'cyan';
let orbCustomImage = savedCfg.orbCustomImage || '';
let uiTheme = savedCfg.uiTheme || 'dark';
let activeAudioPlayer = null;
let isExpanded = false;
let isRecording = false;
let isProcessing = false;
const history = [];

// DOM
const orbView = document.getElementById('orb-view');
const floatingOrb = document.getElementById('floating-orb');
const orbIconSlot = document.getElementById('orb-icon-slot');
const panelView = document.getElementById('panel-view');
const panelDragBar = document.getElementById('panel-drag-bar');
const panelStatus = document.getElementById('panel-status');
const floatingModel = document.getElementById('floating-model');
const btnUiTheme = document.getElementById('btn-ui-theme');
const btnOpenHud = document.getElementById('btn-open-hud');
const btnCollapse = document.getElementById('btn-collapse');
const btnMicMaster = document.getElementById('btn-mic-master');
const setMicOff = document.getElementById('set-mic-off');
const btnMemory = document.getElementById('btn-memory');
const memorySheet = document.getElementById('memory-sheet');
const btnCloseMemory = document.getElementById('btn-close-memory');
const memCategory = document.getElementById('mem-category');
const memInput = document.getElementById('mem-input');
const btnAddMemory = document.getElementById('btn-add-memory');
const memCount = document.getElementById('mem-count');
const memoryList = document.getElementById('memory-list');
const btnWinSettings = document.getElementById('btn-win-settings');
const winSettingsSheet = document.getElementById('win-settings-sheet');
const btnCloseWin = document.getElementById('btn-close-win');
const sysCpu = document.getElementById('sys-cpu');
const sysRam = document.getElementById('sys-ram');
const sysBat = document.getElementById('sys-bat');
const lblWinVol = document.getElementById('lbl-win-vol');
const rangeWinVol = document.getElementById('range-win-vol');
const btnWinMute = document.getElementById('btn-win-mute');
const lblWinBri = document.getElementById('lbl-win-bri');
const rangeWinBri = document.getElementById('range-win-bri');
const chkWinAutostart = document.getElementById('chk-win-autostart');
const winSysMsg = document.getElementById('win-sys-msg');
const btnWakeToggle = document.getElementById('btn-wake-toggle');
const btnTtsToggle = document.getElementById('btn-tts-toggle');
const btnVoiceSettings = document.getElementById('btn-voice-settings');
const floatingSettings = document.getElementById('floating-settings');
const btnCloseSheet = document.getElementById('btn-close-sheet');
const btnSaveSheet = document.getElementById('btn-save-sheet');
const btnTestVoice = document.getElementById('btn-test-voice');
const setUiTheme = document.getElementById('set-ui-theme');
const setOrbIcon = document.getElementById('set-orb-icon');
const setOrbColor = document.getElementById('set-orb-color');
const customIconRow = document.getElementById('custom-icon-row');
const setOrbFile = document.getElementById('set-orb-file');
const inputAiIconPrompt = document.getElementById('input-ai-icon-prompt');
const btnGenAiIcon = document.getElementById('btn-gen-ai-icon');
const aiIconPreview = document.getElementById('ai-icon-preview');
const aiIconStatus = document.getElementById('ai-icon-status');
const setLang = document.getElementById('set-lang');
const setVoice = document.getElementById('set-voice');
const setRate = document.getElementById('set-rate');
const setPitch = document.getElementById('set-pitch');
const lblRate = document.getElementById('lbl-rate');
const lblPitch = document.getElementById('lbl-pitch');
const setWakeEnabled = document.getElementById('set-wake-enabled');
const setWakePhrases = document.getElementById('set-wake-phrases');
const setSapi = document.getElementById('set-sapi');
const setApiKey = document.getElementById('set-apikey');
const btnVoice = document.getElementById('btn-voice');
const floatingFeed = document.getElementById('floating-feed');
const floatingForm = document.getElementById('floating-form');
const floatingInput = document.getElementById('floating-input');
const voiceBanner = document.getElementById('voice-banner');
const voiceBannerText = document.getElementById('voice-banner-text');
const miniWave = document.getElementById('mini-wave');

// ============================================================================
// EXPAND / COLLAPSE & DRAGGING
// ============================================================================
async function setExpanded(expanded) {
  isExpanded = expanded;
  if (desktop) {
    await desktop.setExpanded(expanded);
  }
  orbView.classList.toggle('hidden', expanded);
  panelView.classList.toggle('hidden', !expanded);
  if (expanded) {
    floatingInput.focus();
  }
}

function attachDragBehavior(element, { onClick } = {}) {
  let dragging = false;
  let moved = false;
  let lastX = 0;
  let lastY = 0;

  element.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    if (e.target.closest('button, select, input')) return;
    dragging = true;
    moved = false;
    lastX = e.screenX;
    lastY = e.screenY;
    element.setPointerCapture(e.pointerId);
  });

  element.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.screenX - lastX;
    const dy = e.screenY - lastY;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;
    lastX = e.screenX;
    lastY = e.screenY;
    if (desktop && (dx !== 0 || dy !== 0)) {
      desktop.moveBy(dx, dy);
    }
  });

  element.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    try { element.releasePointerCapture(e.pointerId); } catch {}
    if (!moved && onClick) {
      onClick();
    }
  });
}

const ORB_ICONS = {
  mrt: `<svg class="gemini-star" viewBox="0 0 44 44" width="42" height="42" fill="none">
    <defs><linearGradient id="mrtGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#80f8ff"/><stop offset="55%" stop-color="#00d8ff"/><stop offset="100%" stop-color="#3a86ff"/>
    </linearGradient></defs>
    <polygon points="22,3 38,12 38,32 22,41 6,32 6,12" stroke="url(#mrtGrad)" stroke-width="1.8" fill="rgba(0,240,255,0.12)"/>
    <polygon points="22,7 34,14 34,30 22,37 10,30 10,14" stroke="rgba(128,248,255,0.42)" stroke-width="1" stroke-dasharray="4 3"/>
    <text x="22" y="25.5" text-anchor="middle" fill="#ffffff" font-family="Orbitron,Segoe UI,sans-serif" font-weight="800" font-size="11.5" letter-spacing="1">MRT</text>
  </svg>`,
  gemini: `<svg class="gemini-star" viewBox="0 0 28 28" width="28" height="28">
    <defs><linearGradient id="gemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#80f8ff"/><stop offset="50%" stop-color="#4da6ff"/><stop offset="100%" stop-color="#b983ff"/>
    </linearGradient></defs>
    <path fill="url(#gemGrad)" d="M14 2C14.8 9.2 18.8 13.2 26 14C18.8 14.8 14.8 18.8 14 26C13.2 18.8 9.2 14.8 2 14C9.2 13.2 13.2 9.2 14 2Z"/>
  </svg>`,
  arc: `<svg class="gemini-star" viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="#80f8ff" stroke-width="2">
    <circle cx="16" cy="16" r="11" stroke-dasharray="6 3"/>
    <circle cx="16" cy="16" r="6" fill="rgba(0,240,255,0.35)"/>
    <circle cx="16" cy="16" r="2.2" fill="#ffffff"/>
    <path d="M16 2v4M16 26v4M2 16h4M26 16h4"/>
  </svg>`,
  ironman: `<svg class="gemini-star" viewBox="0 0 32 32" width="30" height="30" fill="none">
    <path d="M9 6h14l3 7-2 11-5 4h-6l-5-4-2-11 3-7z" fill="rgba(255,196,0,0.22)" stroke="#ffc400" stroke-width="1.8"/>
    <path d="M10 14h5l-1 2.2h-4zM22 14h-5l1 2.2h4z" fill="#80f8ff"/>
    <path d="M12 22h8" stroke="#ffc400" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,
  brain: `<svg class="gemini-star" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#80f8ff" stroke-width="1.8" stroke-linecap="round">
    <path d="M9.5 3a3.5 3.5 0 0 0-3.3 2.4A3.5 3.5 0 0 0 4 8.7c0 1.2.6 2.3 1.5 2.9-.3.6-.5 1.3-.5 2 0 2 1.5 3.6 3.5 3.9.4 1.5 1.8 2.5 3.5 2.5V3h-2.5Z"/>
    <path d="M14.5 3a3.5 3.5 0 0 1 3.3 2.4A3.5 3.5 0 0 1 20 8.7c0 1.2-.6 2.3-1.5 2.9.3.6.5 1.3.5 2 0 2-1.5 3.6-3.5 3.9-.4 1.5-1.8 2.5-3.5 2.5V3h2.5Z"/>
  </svg>`,
  robot: `<svg class="gemini-star" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#80f8ff" stroke-width="1.8" stroke-linecap="round">
    <rect x="4" y="7" width="16" height="12" rx="3" fill="rgba(0,240,255,0.16)"/>
    <path d="M12 3v4M9 12h.01M15 12h.01M9 16h6"/>
    <circle cx="9.5" cy="12" r="1" fill="#80f8ff"/>
    <circle cx="14.5" cy="12" r="1" fill="#80f8ff"/>
  </svg>`,
  mic: `<svg class="gemini-star" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#80f8ff" stroke-width="2" stroke-linecap="round">
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" fill="rgba(0,240,255,0.22)"/>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>
  </svg>`
};

function renderOrbIcon() {
  if (orbIconType === 'custom' && orbCustomImage) {
    orbIconSlot.innerHTML = `<img class="orb-custom-img" src="${orbCustomImage}" alt="Custom Orb" />`;
  } else {
    orbIconSlot.innerHTML = ORB_ICONS[orbIconType] || ORB_ICONS.mrt;
  }
}

function setOrbState(state) {
  floatingOrb.className = `floating-orb ${state} color-${orbColor}${wakeEnabled && state === 'standby' ? ' wake-armed' : ''}`;
  if (state !== 'listening') {
    floatingOrb.style.setProperty('--amp', '0');
  }
}

const UI_THEME_ORDER = ['dark', 'light', 'liquid'];
const UI_THEME_META = {
  dark: { icon: '🌙', label: 'Tối (Dark)' },
  light: { icon: '☀', label: 'Sáng (Light)' },
  liquid: { icon: '💧', label: 'Kính lỏng (Liquid Glass)' }
};

function applyUiTheme(mode, persist = false) {
  const valid = UI_THEME_ORDER.includes(mode) ? mode : 'dark';
  uiTheme = valid;
  document.body.classList.remove('ui-dark', 'ui-light', 'ui-liquid');
  document.body.classList.add(`ui-${valid}`);
  if (btnUiTheme) {
    btnUiTheme.textContent = UI_THEME_META[valid].icon;
    btnUiTheme.title = `Giao diện: ${UI_THEME_META[valid].label} (bấm để đổi)`;
  }
  if (setUiTheme) setUiTheme.value = valid;
  if (persist) {
    const cur = loadConfig();
    cur.uiTheme = valid;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cur));
    fetch('/api/config/prefs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ uiTheme: valid })
    }).catch(() => {});
  }
}

applyUiTheme(uiTheme, false);

btnUiTheme?.addEventListener('click', () => {
  const next = UI_THEME_ORDER[(UI_THEME_ORDER.indexOf(uiTheme) + 1) % UI_THEME_ORDER.length];
  applyUiTheme(next, true);
  beep(920, 0.06);
  panelStatus.textContent = `Giao diện: ${UI_THEME_META[next].label}`;
});

setUiTheme?.addEventListener('change', () => {
  applyUiTheme(setUiTheme.value, true);
});

renderOrbIcon();

window.addEventListener('storage', (e) => {
  if (e.key !== STORAGE_KEY) return;
  const fresh = loadConfig();
  if (fresh.orbIconType) orbIconType = fresh.orbIconType;
  if (fresh.orbColor) orbColor = fresh.orbColor;
  if (fresh.orbCustomImage) orbCustomImage = fresh.orbCustomImage;
  if (fresh.uiTheme) applyUiTheme(fresh.uiTheme, false);
  renderOrbIcon();
  setOrbState(isRecording ? 'listening' : isProcessing ? 'thinking' : 'standby');
});

let orbClickTimer = null;
attachDragBehavior(orbView, {
  onClick: () => {
    if (orbClickTimer) {
      clearTimeout(orbClickTimer);
      orbClickTimer = null;
      // Double-click -> Open full floating chat panel
      if (isRecording) stopVoiceRecording(false);
      setExpanded(true);
      return;
    }
    orbClickTimer = setTimeout(() => {
      orbClickTimer = null;
      // Single-click -> Listen directly on orb (or open chat panel if Mic is turned OFF)
      if (!micEnabled) {
        setExpanded(true);
      } else {
        startVoiceRecording();
      }
    }, 230);
  }
});

// Right-click on the orb -> Open floating chat panel immediately
orbView.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  if (orbClickTimer) {
    clearTimeout(orbClickTimer);
    orbClickTimer = null;
  }
  if (isRecording) stopVoiceRecording(false);
  setExpanded(true);
});

attachDragBehavior(panelDragBar);

btnCollapse.addEventListener('click', () => {
  if (isRecording) stopVoiceRecording(false);
  setExpanded(false);
});

btnOpenHud.addEventListener('click', () => {
  if (desktop) desktop.openFullHud();
  else window.open('/', '_blank');
});

btnTtsToggle.addEventListener('click', () => {
  ttsEnabled = !ttsEnabled;
  btnTtsToggle.classList.toggle('active', ttsEnabled);
  btnTtsToggle.textContent = ttsEnabled ? '🔊' : '🔇';
  if (!ttsEnabled) stopAllSpeech();
});

// ============================================================================
// SYNC GEMINI MODELS FROM ACCOUNT
// ============================================================================
async function syncModels() {
  try {
    // Load permanently saved model from server config.json first
    try {
      const pr = await fetch('/api/config/prefs');
      const pd = await pr.json();
      if (pd?.ok && pd.prefs?.model) {
        selectedModel = pd.prefs.model;
      }
      if (pd?.ok && pd.prefs?.uiTheme) {
        applyUiTheme(pd.prefs.uiTheme, false);
      }
      if (pd?.ok && pd.prefs?.voiceURI) {
        voiceURI = pd.prefs.voiceURI;
      }
    } catch {}

    const res = await fetch('/api/models', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ apiKey: savedCfg.apiKey || '' })
    });
    const data = await res.json();
    if (!res.ok || !data.ok || !data.models?.length) return;

    floatingModel.innerHTML = '';
    let matched = false;
    for (const m of data.models) {
      const opt = document.createElement('option');
      opt.value = m.id;
      opt.textContent = m.displayName && m.displayName !== m.id ? `${m.displayName} (${m.id})` : m.id;
      if (m.id === selectedModel) {
        opt.selected = true;
        matched = true;
      }
      floatingModel.appendChild(opt);
    }
    if (!matched) {
      const pref = data.models.find((m) => /gemini-2\.5-flash$/i.test(m.id)) || data.models.find((m) => /flash/i.test(m.id)) || data.models[0];
      selectedModel = pref.id;
      floatingModel.value = selectedModel;
    }
  } catch {
    // Keep default model option if offline
  }
}
syncModels();

floatingModel.addEventListener('change', () => {
  selectedModel = floatingModel.value;
  const cur = loadConfig();
  cur.model = selectedModel;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cur));
  fetch('/api/config/prefs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: selectedModel })
  }).catch(() => {});
  panelStatus.textContent = `✓ Đã lưu model: ${selectedModel}`;
});

// ============================================================================
// SOUND EFFECTS & TTS
// ============================================================================
let sfxCtx = null;
function beep(freq, dur = 0.09, delay = 0) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!sfxCtx) sfxCtx = new AC();
    if (sfxCtx.state === 'suspended') sfxCtx.resume();
    const now = sfxCtx.currentTime + delay;
    const osc = sfxCtx.createOscillator();
    const g = sfxCtx.createGain();
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(0.06, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(g);
    g.connect(sfxCtx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  } catch {}
}

let speakRequestId = 0;
let isSpeakingAudio = false;
let lastSpeechEndMs = 0;

function stopAllSpeech() {
  speakRequestId++;
  isSpeakingAudio = false;
  if (activeAudioPlayer) {
    try {
      activeAudioPlayer.pause();
      activeAudioPlayer.src = '';
    } catch {}
    activeAudioPlayer = null;
  }
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

async function speakText(text, forceSpeak = false) {
  if ((!ttsEnabled && !forceSpeak) || !text) {
    setOrbState('standby');
    return;
  }
  const clean = String(text).replace(/[*_`#]/g, '').trim();
  if (!clean) {
    setOrbState('standby');
    return;
  }

  // Strictly use cloned voice only (no English / browser fallback)
  let activeClone = voiceURI && voiceURI.startsWith('cloud:clone:') ? voiceURI : '';
  if (!activeClone && cachedClonedVoices.length > 0) {
    activeClone = `cloud:clone:${cachedClonedVoices[0].id}`;
    voiceURI = activeClone;
  }
  if (!activeClone) {
    panelStatus.textContent = 'Chưa có giọng Clone — vào ⚙ để tạo giọng Clone trước nha anh!';
    setOrbState('standby');
    return;
  }

  stopAllSpeech();
  const myId = ++speakRequestId;
  isSpeakingAudio = true;

  const cloudId = activeClone.slice(6); // "clone:<id>"
  setOrbState('speaking');
  try {
    const curCfg = loadConfig();
    const res = await fetch('/api/tts/speak', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: clean, voice: cloudId, lang: 'vi-VN', rate: voiceRate, pitch: voicePitch, apiKey: curCfg.apiKey || '' })
    });
    if (myId !== speakRequestId) return;
    if (!res.ok) throw new Error('TTS HTTP ' + res.status);
    const blob = await res.blob();
    if (myId !== speakRequestId) return;
    const url = URL.createObjectURL(blob);
    const audioEl = new Audio(url);
    audioEl.playbackRate = Math.max(0.7, Math.min(1.5, voiceRate));
    activeAudioPlayer = audioEl;
    const onFinish = () => {
      URL.revokeObjectURL(url);
      if (activeAudioPlayer === audioEl) activeAudioPlayer = null;
      if (myId === speakRequestId) {
        isSpeakingAudio = false;
        lastSpeechEndMs = Date.now();
        if (!isRecording && !isProcessing) setOrbState('standby');
      }
    };
    audioEl.onended = onFinish;
    audioEl.onerror = onFinish;
    await audioEl.play();
  } catch (err) {
    if (myId === speakRequestId) {
      isSpeakingAudio = false;
      setOrbState('standby');
    }
    console.warn('Cloned TTS error:', err);
  }
}

// ============================================================================
// VOICE & SYSTEM SETTINGS SHEET
// ============================================================================
let cachedClonedVoices = [];

async function loadClonedVoices() {
  try {
    const res = await fetch('/api/voice/clones');
    const data = await res.json();
    if (data.ok && Array.isArray(data.voices)) {
      cachedClonedVoices = data.voices;
      renderCloneList();
    }
  } catch {}
}

function populateFloatingVoices() {
  if (cachedClonedVoices.length === 0) {
    setVoice.innerHTML = `<option value="">Chưa có giọng Clone — hãy ghi âm hoặc chọn file ở khung bên dưới</option>`;
    voiceURI = '';
    return;
  }

  setVoice.innerHTML = cachedClonedVoices
    .map((v) => `<option value="cloud:clone:${escapeHtml(v.id)}">🧬 ${escapeHtml(v.name)} (${escapeHtml(v.summary || v.engine)})</option>`)
    .join('');

  const validValues = cachedClonedVoices.map((v) => `cloud:clone:${v.id}`);
  if (!validValues.includes(voiceURI)) {
    voiceURI = validValues[0];
    const cur = loadConfig();
    cur.voiceURI = voiceURI;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cur));
    fetch('/api/config/prefs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ voiceURI })
    }).catch(() => {});
  }
  setVoice.value = voiceURI;
}

if (window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = populateFloatingVoices;
  populateFloatingVoices();
}

function openSettingsSheet() {
  const cur = loadConfig();
  setOrbIcon.value = orbIconType;
  setOrbColor.value = orbColor;
  setLang.value = lang;
  setRate.value = voiceRate;
  setPitch.value = voicePitch;
  lblRate.textContent = Number(voiceRate).toFixed(2);
  lblPitch.textContent = Number(voicePitch).toFixed(2);
  if (setMicOff) setMicOff.checked = !micEnabled;
  setWakeEnabled.checked = wakeEnabled;
  setWakePhrases.value = wakePhrases;
  if (setSapi) setSapi.checked = useWindowsSapi;
  setApiKey.value = cur.apiKey || '';
  loadClonedVoices().then(() => populateFloatingVoices());
  winSettingsSheet.classList.add('hidden');
  memorySheet.classList.add('hidden');
  floatingSettings.classList.remove('hidden');
}

setOrbIcon.addEventListener('change', () => {
  orbIconType = setOrbIcon.value;
  renderOrbIcon();
});

setOrbColor.addEventListener('change', () => {
  orbColor = setOrbColor.value;
  setOrbState('standby');
});

setOrbFile.addEventListener('change', () => {
  const file = setOrbFile.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const rawDataUrl = String(reader.result || '');
    const applyCustom = (dataUrl) => {
      orbCustomImage = dataUrl;
      orbIconType = 'custom';
      setOrbIcon.value = 'custom';
      renderOrbIcon();
      const cur = loadConfig();
      cur.orbIconType = 'custom';
      cur.orbCustomImage = dataUrl;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cur));
      beep(960, 0.08);
      panelStatus.textContent = '✓ Đã cập nhật ảnh biểu tượng nổi!';
    };

    // Preserve animated GIFs up to 1.5MB
    if (file.type === 'image/gif' && file.size <= 1500000) {
      applyCustom(rawDataUrl);
      return;
    }

    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d');
      const size = Math.min(img.width, img.height);
      const sx = (img.width - size) / 2;
      const sy = (img.height - size) / 2;
      ctx.drawImage(img, sx, sy, size, size, 0, 0, 128, 128);
      applyCustom(c.toDataURL('image/png'));
    };
    img.src = rawDataUrl;
  };
  reader.readAsDataURL(file);
});

async function generateAiOrbIcon() {
  const prompt = inputAiIconPrompt.value.trim();
  if (!prompt) {
    aiIconStatus.textContent = 'Anh Thanh hãy nhập mô tả biểu tượng trước nhé!';
    return;
  }

  btnGenAiIcon.disabled = true;
  btnGenAiIcon.textContent = '⏳ Đang vẽ...';
  aiIconStatus.textContent = 'AI đang thiết kế biểu tượng nổi mới...';
  beep(740, 0.07);

  try {
    const cur = loadConfig();
    const res = await fetch('/api/ai/generate-icon', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt,
        apiKey: cur.apiKey || '',
        model: selectedModel
      })
    });
    const data = await res.json();
    if (!res.ok || !data.ok || !data.imageDataUrl) {
      throw new Error(data.error || 'Không thể tạo biểu tượng AI');
    }

    orbCustomImage = data.imageDataUrl;
    orbIconType = 'custom';
    setOrbIcon.value = 'custom';
    renderOrbIcon();

    aiIconPreview.src = data.imageDataUrl;
    aiIconPreview.classList.remove('hidden');
    aiIconStatus.textContent = `✓ Đã tạo & áp dụng biểu tượng mới (${data.generator})!`;

    cur.orbIconType = 'custom';
    cur.orbCustomImage = data.imageDataUrl;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cur));
    beep(1040, 0.1);
  } catch (err) {
    aiIconStatus.textContent = `✖ Lỗi: ${err.message}`;
    beep(240, 0.12);
  } finally {
    btnGenAiIcon.disabled = false;
    btnGenAiIcon.textContent = '✨ Tạo AI';
  }
}

btnGenAiIcon.addEventListener('click', generateAiOrbIcon);
inputAiIconPrompt.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    generateAiOrbIcon();
  }
});

btnVoiceSettings.addEventListener('click', openSettingsSheet);
btnCloseSheet.addEventListener('click', () => floatingSettings.classList.add('hidden'));

setRate.addEventListener('input', () => {
  lblRate.textContent = Number(setRate.value).toFixed(2);
});
setPitch.addEventListener('input', () => {
  lblPitch.textContent = Number(setPitch.value).toFixed(2);
});

btnTestVoice.addEventListener('click', () => {
  lang = setLang.value;
  voiceURI = setVoice.value;
  voiceRate = parseFloat(setRate.value);
  voicePitch = parseFloat(setPitch.value);
  useWindowsSapi = Boolean(setSapi?.checked);
  const cur = loadConfig();
  cur.voiceURI = voiceURI;
  cur.voiceRate = voiceRate;
  cur.voicePitch = voicePitch;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cur));
  fetch('/api/config/prefs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ voiceURI, voiceRate, voicePitch })
  }).catch(() => {});
  const sample = lang.startsWith('vi')
    ? 'Dạ chào anh Thanh nha! Em là trợ lý MRT SYSTEM nè, anh cần em mở gì hay làm gì cứ nói em làm liền cho anh nghen!'
    : 'Hello Mr. Thanh. I am MRT SYSTEM, ready to assist you.';
  speakText(sample, true);
});

function applyMicMasterUi() {
  if (btnMicMaster) {
    btnMicMaster.textContent = micEnabled ? '🎙' : '🚫';
    btnMicMaster.classList.toggle('active', micEnabled);
    btnMicMaster.classList.toggle('mic-off', !micEnabled);
    btnMicMaster.title = micEnabled
      ? 'Micro ĐANG BẬT (bấm để tắt hoàn toàn việc lắng nghe Micro)'
      : 'Micro ĐANG TẮT HOÀN TOÀN (bấm để bật lại)';
  }
  btnVoice.classList.toggle('mic-disabled', !micEnabled);
  if (setMicOff) setMicOff.checked = !micEnabled;
  if (!micEnabled) {
    if (isRecording) stopVoiceRecording(false);
    releasePersistentMicStream();
  }
}

async function applyWakeConfigToServer() {
  applyMicMasterUi();
  const effectiveWake = micEnabled && wakeEnabled;
  btnWakeToggle.classList.toggle('wake-on', effectiveWake);
  btnWakeToggle.title = !micEnabled
    ? 'Micro đang tắt hoàn toàn — hãy bật nút 🎙 trước'
    : wakeEnabled
    ? `Lệnh bắt đầu ĐANG BẬT: "${wakePhrases}" (nhấn để tắt)`
    : 'Lệnh bắt đầu đang TẮT (nhấn để bật)';
  if (!isRecording && !isProcessing) setOrbState('standby');

  try {
    await fetch('/api/wake/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enabled: effectiveWake, phrases: wakePhrases })
    });
  } catch {}
}

btnMicMaster?.addEventListener('click', async () => {
  micEnabled = !micEnabled;
  const cur = loadConfig();
  cur.micEnabled = micEnabled;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cur));
  beep(micEnabled ? 960 : 380, 0.08);
  await applyWakeConfigToServer();
  panelStatus.textContent = micEnabled
    ? '🎙 Đã BẬT lắng nghe Micro trở lại'
    : '🚫 Đã TẮT hoàn toàn Micro (chỉ dùng bàn phím)';
});

btnWakeToggle.addEventListener('click', async () => {
  if (!micEnabled) {
    panelStatus.textContent = '🚫 Micro đang tắt — bấm nút 🚫 để bật Micro trước nha anh!';
    beep(340, 0.08);
    return;
  }
  wakeEnabled = !wakeEnabled;
  const cur = loadConfig();
  cur.wakeEnabled = wakeEnabled;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cur));
  beep(wakeEnabled ? 960 : 420, 0.08);
  await applyWakeConfigToServer();
  panelStatus.textContent = wakeEnabled
    ? `Lệnh bắt đầu BẬT: "${wakePhrases.split(',')[0].trim()}"`
    : 'Lệnh bắt đầu đã TẮT';
});

btnSaveSheet.addEventListener('click', async () => {
  lang = setLang.value;
  voiceURI = setVoice.value;
  voiceRate = parseFloat(setRate.value);
  voicePitch = parseFloat(setPitch.value);
  if (setMicOff) micEnabled = !setMicOff.checked;
  wakeEnabled = setWakeEnabled.checked;
  wakePhrases = setWakePhrases.value.trim() || 'Jarvis, Hey Jarvis, Hello, Start, Computer';
  useWindowsSapi = Boolean(setSapi?.checked);

  const cur = loadConfig();
  cur.orbIconType = orbIconType;
  cur.orbColor = orbColor;
  cur.orbCustomImage = orbCustomImage;
  cur.lang = lang;
  cur.voiceURI = voiceURI;
  cur.voiceRate = voiceRate;
  cur.voicePitch = voicePitch;
  cur.micEnabled = micEnabled;
  cur.wakeEnabled = wakeEnabled;
  cur.wakePhrases = wakePhrases;
  cur.useWindowsSapi = useWindowsSapi;
  cur.ttsEnabled = ttsEnabled;
  cur.model = selectedModel;
  const newKey = setApiKey.value.trim();
  if (newKey) cur.apiKey = newKey;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cur));

  fetch('/api/config/prefs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ voiceURI, voiceRate, voicePitch })
  }).catch(() => {});

  await applyWakeConfigToServer();

  if (newKey) {
    try {
      await fetch('/api/config/key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey: newKey })
      });
      await syncModels();
    } catch {}
  }

  beep(960, 0.08);
  floatingSettings.classList.add('hidden');
  panelStatus.textContent = wakeEnabled
    ? `Đã lưu • Gọi "${wakePhrases.split(',')[0].trim()}" để ra lệnh`
    : `Đã lưu cài đặt giọng nói (${lang})`;
});

// Connect to Windows Native Offline Wake-Word & End-Word ("OK") SSE Stream
function initWakeEventStream() {
  applyWakeConfigToServer();
  const es = new EventSource('/api/wake/events');
  es.onmessage = (ev) => {
    try {
      const msg = JSON.parse(ev.data);
      if (msg.type === 'ready' && wakeEnabled) {
        panelStatus.textContent = `⚡ Sẵn sàng gọi "${wakePhrases.split(',')[0].trim()}" / "Hello" • Chốt bằng "OK"`;
      } else if (
        msg.type === 'wake' &&
        wakeEnabled &&
        !isRecording &&
        !isProcessing &&
        !isSpeakingAudio &&
        !activeAudioPlayer &&
        Date.now() - lastSpeechEndMs > 1500
      ) {
        panelStatus.textContent = `Dạ Anh Thanh, em đã nghe "${msg.phrase}" — Mời anh ra lệnh...`;
        startVoiceRecording();
      } else if (msg.type === 'end' && isRecording) {
        // User said "OK" / "Okay" / "Done" / "Go" -> immediately execute!
        panelStatus.textContent = `Đã chốt lệnh ("${msg.phrase}") — Đang gửi...`;
        beep(1120, 0.08);
        stopVoiceRecording(true);
      }
    } catch {}
  };
}
initWakeEventStream();

// ============================================================================
// CHAT FEED RENDERING
// ============================================================================
function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function addBubble(role, text, actions = [], screenshot = null) {
  const div = document.createElement('div');
  div.className = `bubble ${role}`;
  const badges = (actions || [])
    .map((a) => `<span class="b-badge">⚡ ${escapeHtml(a?.result?.action || a?.tool || 'OK')}</span>`)
    .join('');

  div.innerHTML = `
    <div class="bubble-text">${escapeHtml(text).replace(/\n/g, '<br>')}</div>
    ${screenshot ? `<img class="bubble-img" src="${screenshot}" alt="Screen Capture" />` : ''}
    ${badges ? `<div class="bubble-badges">${badges}</div>` : ''}
  `;
  floatingFeed.appendChild(div);
  floatingFeed.scrollTop = floatingFeed.scrollHeight;
  return div;
}

async function sendToJarvis({ message = '', audioBase64 = null, audioMimeType = 'audio/webm', forceVision = false }) {
  if (isProcessing) return;
  isProcessing = true;

  let pendingUserBubble = null;
  if (message) {
    addBubble('user', message);
    history.push({ role: 'user', text: message });
  } else if (audioBase64) {
    pendingUserBubble = addBubble('user', '🎙 Đang nhận diện giọng nói...');
  }

  panelStatus.textContent = forceVision ? 'Đang quét & phân tích màn hình...' : 'Đang xử lý lệnh...';
  voiceBanner.classList.remove('hidden');
  voiceBannerText.textContent = 'Đang nhận diện & thực thi...';
  setOrbState('thinking');

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        audioBase64,
        audioMimeType,
        history: history.slice(-8),
        apiKey: savedCfg.apiKey || '',
        model: selectedModel,
        lang,
        forceVision
      })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Gemini request failed');

    if (data.ignored) {
      if (pendingUserBubble) pendingUserBubble.remove();
      panelStatus.textContent = 'Chưa nghe rõ lời nói, anh nói lại nha!';
      setOrbState('standby');
      return;
    }

    if (data.transcript && pendingUserBubble) {
      const txtNode = pendingUserBubble.querySelector('.bubble-text');
      if (txtNode) txtNode.textContent = `🎙 “${data.transcript}”`;
      history.push({ role: 'user', text: data.transcript });
    }

    for (const fx of data.clientEffects || []) {
      if (fx.uiTheme) applyUiTheme(fx.uiTheme, true);
      if (fx.theme) {
        orbColor = fx.theme;
        setOrbState('standby');
      }
    }

    const reply = data.reply || 'Dạ xong rồi nè anh Thanh!';
    addBubble('assistant', reply, data.actions || [], data.screenshot || null);
    history.push({ role: 'assistant', text: reply });
    panelStatus.textContent = data.mode === 'voice-fast-track'
      ? `⚡ Thực thi nhanh • ${data.transcript || ''}`
      : `Sẵn sàng • ${data.model || selectedModel}`;
    beep(920, 0.08);
    speakText(reply);
  } catch (err) {
    addBubble('assistant', `Lỗi: ${err.message}`);
    panelStatus.textContent = 'Lỗi kết nối';
    setOrbState('alert');
    beep(240, 0.14);
    setTimeout(() => {
      if (!isRecording && !isProcessing) setOrbState('standby');
    }, 1800);
  } finally {
    isProcessing = false;
    voiceBanner.classList.add('hidden');
  }
}

// ============================================================================
// NATIVE GEMINI AUDIO RECORDER WITH SILENCE AUTO-STOP (VAD)
// ============================================================================
let mediaRecorder = null;
let audioChunks = [];
let recStream = null;
let recAudioCtx = null;
let recAnalyser = null;
let waveRaf = null;
let okWatcher = null;
let shouldSendOnStop = true;

function startOkTriggerWatcher() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return;
  try {
    const rec = new SR();
    rec.lang = lang;
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (event) => {
      let full = '';
      for (let i = 0; i < event.results.length; i++) {
        full += ' ' + (event.results[i][0]?.transcript || '');
      }
      const trimmed = full.trim().toLowerCase();
      if (/(^|\s)(ok|okay|ô kê|ôkê|xong|thực thi|gửi đi)\.?$/.test(trimmed)) {
        beep(1080, 0.07);
        stopVoiceRecording(true);
      }
    };
    rec.onerror = () => {};
    rec.start();
    okWatcher = rec;
  } catch {}
}

function stopOkTriggerWatcher() {
  if (okWatcher) {
    try {
      okWatcher.onresult = null;
      okWatcher.abort();
    } catch {}
    okWatcher = null;
  }
}

async function ensurePersistentMicStream() {
  if (recStream && recStream.active && recStream.getAudioTracks().some((t) => t.readyState === 'live')) {
    return recStream;
  }
  recStream = await navigator.mediaDevices.getUserMedia({
    audio: {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true
    }
  });
  return recStream;
}

function releasePersistentMicStream() {
  if (recStream) {
    recStream.getTracks().forEach((t) => t.stop());
    recStream = null;
  }
}

async function startVoiceRecording() {
  if (!micEnabled) {
    panelStatus.textContent = '🚫 Micro đang tắt hoàn toàn — bấm nút 🚫 để bật lại nha anh!';
    beep(340, 0.08);
    return;
  }
  if (isRecording) {
    stopVoiceRecording(true);
    return;
  }
  if (isProcessing) return;
  stopAllSpeech();

  try {
    const stream = await ensurePersistentMicStream();
    const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
      ? 'audio/webm;codecs=opus'
      : 'audio/webm';

    mediaRecorder = new MediaRecorder(stream, { mimeType, audioBitsPerSecond: 32000 });
    audioChunks = [];
    shouldSendOnStop = true;

    mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) audioChunks.push(e.data);
    };

    mediaRecorder.onstop = async () => {
      cleanupRecorderResources();
      if (!shouldSendOnStop || audioChunks.length === 0) return;
      const blob = new Blob(audioChunks, { type: mimeType });
      if (blob.size < 900) {
        panelStatus.textContent = 'Chưa nghe rõ tiếng, anh bấm Mic nói lại nha!';
        return;
      }
      const base64 = await blobToBase64(blob);
      await sendToJarvis({ audioBase64: base64, audioMimeType: mimeType });
    };

    // Fast Time-Domain RMS Voice Activity Detector (instant at t=0ms, stops 750ms after speech ends)
    const AC = window.AudioContext || window.webkitAudioContext;
    recAudioCtx = new AC();
    const src = recAudioCtx.createMediaStreamSource(stream);
    recAnalyser = recAudioCtx.createAnalyser();
    recAnalyser.fftSize = 256;
    src.connect(recAnalyser);

    const freqArr = new Uint8Array(recAnalyser.frequencyBinCount);
    const timeArr = new Uint8Array(recAnalyser.fftSize);
    const waveCtx = miniWave.getContext('2d');
    const startedAt = performance.now();
    let spokeDetected = false;
    let lastSoundAt = performance.now();

    const drawWave = () => {
      if (!isRecording || !recAnalyser) return;
      waveRaf = requestAnimationFrame(drawWave);
      recAnalyser.getByteFrequencyData(freqArr);
      recAnalyser.getByteTimeDomainData(timeArr);

      // Compute clean time-domain RMS amplitude (0..1)
      let sqSum = 0;
      for (let i = 0; i < timeArr.length; i++) {
        const v = (timeArr[i] - 128) / 128;
        sqSum += v * v;
      }
      const rms = Math.sqrt(sqSum / timeArr.length);

      const { width, height } = miniWave;
      waveCtx.clearRect(0, 0, width, height);

      const bars = 28;
      const bw = (width - (bars - 1) * 3) / bars;
      for (let i = 0; i < bars; i++) {
        const val = freqArr[i] / 255;
        const bh = Math.max(3, val * (height - 4));
        waveCtx.fillStyle = '#00f0ff';
        waveCtx.fillRect(i * (bw + 3), (height - bh) / 2, bw, bh);
      }

      floatingOrb.style.setProperty('--amp', Math.min(1, rms * 6.5).toFixed(3));
      const now = performance.now();
      const elapsed = now - startedAt;

      if (rms > 0.022) {
        spokeDetected = true;
        lastSoundAt = now;
      }

      // Stop 750ms after user stops speaking (min 650ms, max 9s, or 3.5s if total silence)
      if (
        (spokeDetected && elapsed > 650 && now - lastSoundAt > 750) ||
        (!spokeDetected && elapsed > 3800) ||
        elapsed > 9500
      ) {
        stopVoiceRecording(true);
      }
    };

    isRecording = true;
    btnVoice.classList.add('recording');
    setOrbState('listening');
    voiceBanner.classList.remove('hidden');
    voiceBannerText.textContent = 'Đang nghe... nói xong tự gửi ngay';
    panelStatus.textContent = 'Đang lắng nghe... (ngừng nói 0.7s là tự gửi)';
    beep(680, 0.06, 0);
    beep(980, 0.08, 0.05);

    mediaRecorder.start();
    startOkTriggerWatcher();
    drawWave();
  } catch (err) {
    releasePersistentMicStream();
    addBubble('assistant', `Không thể truy cập micro: ${err.message}`);
    setOrbState('alert');
    cleanupRecorderResources();
  }
}

function stopVoiceRecording(send = true) {
  shouldSendOnStop = send;
  stopOkTriggerWatcher();
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    try { mediaRecorder.stop(); } catch {}
  } else {
    cleanupRecorderResources();
  }
}

function cleanupRecorderResources() {
  isRecording = false;
  stopOkTriggerWatcher();
  btnVoice.classList.remove('recording');
  if (!isProcessing) setOrbState('standby');
  if (waveRaf) cancelAnimationFrame(waveRaf);
  waveRaf = null;
  if (!micEnabled) {
    releasePersistentMicStream();
  }
  if (recAudioCtx) {
    recAudioCtx.close().catch(() => {});
    recAudioCtx = null;
  }
  recAnalyser = null;
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = String(reader.result || '');
      resolve(result.split(',')[1] || '');
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// ============================================================================
// EVENTS & GLOBAL HOTKEY
// ============================================================================
btnVoice.addEventListener('click', startVoiceRecording);

floatingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const txt = floatingInput.value.trim();
  if (!txt) return;
  floatingInput.value = '';
  sendToJarvis({ message: txt });
});

document.querySelectorAll('.q-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    if (chip.dataset.vision === 'true') {
      sendToJarvis({
        message: 'Hãy chụp và phân tích ngắn gọn màn hình Windows hiện tại của tôi.',
        forceVision: true
      });
    } else if (chip.dataset.cmd) {
      sendToJarvis({ message: chip.dataset.cmd });
    }
  });
});

if (desktop?.onTriggerVoice) {
  desktop.onTriggerVoice(() => {
    startVoiceRecording();
  });
}

// ============================================================================
// INTEGRATED WINDOWS SYSTEM SETTINGS PANEL
// ============================================================================
async function refreshWinSettingsStatus() {
  winSysMsg.textContent = 'Đang đồng bộ thông số Windows...';
  try {
    const res = await fetch('/api/windows/settings/status');
    const data = await res.json();
    if (!data.ok) return;

    sysCpu.textContent = `${data.telemetry?.cpu ?? 0}%`;
    sysRam.textContent = `${data.telemetry?.memory?.percent ?? 0}%`;
    sysBat.textContent = data.telemetry?.battery?.hasBattery
      ? `${data.telemetry.battery.percent}%${data.telemetry.battery.charging ? '⚡' : ''}`
      : 'AC';

    rangeWinVol.value = data.volume;
    lblWinVol.textContent = `${data.volume}%`;
    btnWinMute.textContent = data.muted ? 'Đang tắt tiếng' : 'Tắt tiếng';

    if (typeof data.brightness === 'number') {
      rangeWinBri.disabled = false;
      rangeWinBri.value = data.brightness;
      lblWinBri.textContent = `${data.brightness}%`;
    } else {
      lblWinBri.textContent = 'N/A (Màn rời)';
    }

    chkWinAutostart.checked = Boolean(data.autoStart);
    winSysMsg.textContent = '✓ Đã đồng bộ hệ thống Windows.';
  } catch (err) {
    winSysMsg.textContent = `✖ Lỗi: ${err.message}`;
  }
}

btnWinSettings.addEventListener('click', () => {
  floatingSettings.classList.add('hidden');
  memorySheet.classList.add('hidden');
  winSettingsSheet.classList.remove('hidden');
  refreshWinSettingsStatus();
});

btnCloseWin.addEventListener('click', () => {
  winSettingsSheet.classList.add('hidden');
});

let volDebounce = null;
rangeWinVol.addEventListener('input', () => {
  lblWinVol.textContent = `${rangeWinVol.value}%`;
  clearTimeout(volDebounce);
  volDebounce = setTimeout(async () => {
    const val = parseInt(rangeWinVol.value, 10);
    const res = await fetch('/api/windows/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'system', target: 'set_volume', payload: { value: val } })
    });
    const d = await res.json();
    if (d.ok) {
      btnWinMute.textContent = 'Tắt tiếng';
      winSysMsg.textContent = `⚡ Đã đặt âm lượng Windows: ${d.level}%`;
    }
  }, 120);
});

btnWinMute.addEventListener('click', async () => {
  const res = await fetch('/api/windows/action', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'system', target: 'volume_mute' })
  });
  const d = await res.json();
  if (d.ok) {
    btnWinMute.textContent = d.muted ? 'Đang tắt tiếng' : 'Tắt tiếng';
    winSysMsg.textContent = d.muted ? '🔇 Đã tắt tiếng Windows' : '🔊 Đã bật tiếng Windows';
  }
});

let briDebounce = null;
rangeWinBri.addEventListener('input', () => {
  lblWinBri.textContent = `${rangeWinBri.value}%`;
  clearTimeout(briDebounce);
  briDebounce = setTimeout(async () => {
    const val = parseInt(rangeWinBri.value, 10);
    const res = await fetch('/api/windows/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'brightness', payload: { level: val } })
    });
    const d = await res.json();
    winSysMsg.textContent = d.ok ? `🔆 Độ sáng màn hình: ${d.level}%` : `✖ ${d.error}`;
  }, 160);
});

document.querySelectorAll('[data-shut]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const val = btn.dataset.shut;
    const payload = val === 'cancel' ? { action: 'cancel' } : { action: 'schedule', minutes: parseInt(val, 10) };
    const res = await fetch('/api/windows/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'shutdown', payload })
    });
    const d = await res.json();
    beep(d.ok ? 940 : 240, 0.08);
    winSysMsg.textContent = d.ok ? `⏰ ${d.action}` : `✖ ${d.error}`;
  });
});

chkWinAutostart.addEventListener('change', async () => {
  const res = await fetch('/api/windows/settings/autostart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ enabled: chkWinAutostart.checked })
  });
  const d = await res.json();
  beep(d.ok ? 960 : 240, 0.08);
  winSysMsg.textContent = d.ok
    ? (d.autoStart ? '🚀 Đã bật tự khởi động MRT SYSTEM cùng Windows!' : 'Đã tắt tự khởi động cùng Windows.')
    : `✖ ${d.error}`;
});

document.querySelectorAll('[data-mspage]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    beep(880, 0.06);
    const res = await fetch('/api/windows/settings/open-page', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page: btn.dataset.mspage })
    });
    const d = await res.json();
    winSysMsg.textContent = d.ok ? `⚡ Đã mở Windows Settings (${btn.textContent.trim()})` : `✖ ${d.error}`;
  });
});

document.querySelectorAll('[data-winact]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    beep(880, 0.06);
    const res = await fetch('/api/windows/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'system', target: btn.dataset.winact })
    });
    const d = await res.json();
    winSysMsg.textContent = d.ok ? `⚡ ${d.action}` : `✖ ${d.error}`;
  });
});

document.querySelectorAll('[data-winapp]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    beep(880, 0.06);
    const res = await fetch('/api/windows/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'open_app', target: btn.dataset.winapp })
    });
    const d = await res.json();
    winSysMsg.textContent = d.ok ? `⚡ ${d.action}` : `✖ ${d.error}`;
  });
});

// ============================================================================
// HABIT TRAINING & LONG-TERM MEMORY PANEL
// ============================================================================
const CAT_LABELS = {
  habit: 'Thói quen',
  routine: 'Kịch bản',
  preference: 'Sở thích',
  fact: 'Thông tin'
};

function renderMemoryList(items = []) {
  memCount.textContent = String(items.length);
  if (items.length === 0) {
    memoryList.innerHTML = `<div style="font-size:0.74rem; color:var(--muted); padding:8px 4px;">Chưa có thói quen nào được lưu. Sếp có thể bấm mẫu nhanh bên trên hoặc nói: "Nhớ giúp em..."</div>`;
    return;
  }
  memoryList.innerHTML = items
    .map(
      (m) => `
      <div class="mem-item">
        <div><span class="mem-cat">${escapeHtml(CAT_LABELS[m.category] || m.category)}</span>${escapeHtml(m.content)}</div>
        <button type="button" class="mem-del" data-del-id="${escapeHtml(m.id)}" title="Xóa khỏi bộ nhớ">🗑</button>
      </div>`
    )
    .join('');

  memoryList.querySelectorAll('.mem-del').forEach((delBtn) => {
    delBtn.addEventListener('click', async () => {
      const id = delBtn.dataset.delId;
      const res = await fetch(`/api/memory/${encodeURIComponent(id)}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.ok) {
        beep(520, 0.06);
        renderMemoryList(data.memories || []);
      }
    });
  });
}

async function loadMemories() {
  try {
    const res = await fetch('/api/memory');
    const data = await res.json();
    if (data.ok) renderMemoryList(data.memories || []);
  } catch {}
}

async function saveNewMemory(content, category) {
  const clean = String(content || '').trim();
  if (!clean) return;
  const res = await fetch('/api/memory', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content: clean, category })
  });
  const data = await res.json();
  if (data.ok) {
    beep(980, 0.08);
    renderMemoryList(data.memories || []);
    panelStatus.textContent = '🧠 Đã ghi nhớ thói quen mới của Anh Thanh!';
  }
}

btnMemory.addEventListener('click', () => {
  floatingSettings.classList.add('hidden');
  winSettingsSheet.classList.add('hidden');
  memorySheet.classList.remove('hidden');
  loadMemories();
});

btnCloseMemory.addEventListener('click', () => {
  memorySheet.classList.add('hidden');
});

btnAddMemory.addEventListener('click', async () => {
  const txt = memInput.value.trim();
  if (!txt) return;
  memInput.value = '';
  await saveNewMemory(txt, memCategory.value);
});

memInput.addEventListener('keydown', async (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    const txt = memInput.value.trim();
    if (!txt) return;
    memInput.value = '';
    await saveNewMemory(txt, memCategory.value);
  }
});

document.querySelectorAll('[data-preset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    saveNewMemory(btn.dataset.preset, btn.dataset.cat || 'habit');
  });
});

// ============================================================================
// OFFLINE VOICE CLONING UI (Record 6s PCM WAV or Upload Audio -> VieNeu-TTS)
// ============================================================================
const cloneNameInput = document.getElementById('clone-name');
const cloneRefTextInput = document.getElementById('clone-ref-text');
const btnCloneRecord = document.getElementById('btn-clone-record');
const cloneFileInput = document.getElementById('clone-file');
const cloneStatus = document.getElementById('clone-status');
const btnRunClone = document.getElementById('btn-run-clone');
const cloneListEl = document.getElementById('clone-list');

let pendingCloneBase64 = '';
let pendingCloneMime = 'audio/wav';
let isCloneRecording = false;
let cloneRecStream = null;
let cloneRecCtx = null;
let cloneRecProc = null;
let cloneRecSamples = [];
let cloneRecSampleRate = 24000;
let cloneRecTimer = null;

function encodeMonoWav(floatChunks, sampleRate) {
  let totalLen = 0;
  for (const c of floatChunks) totalLen += c.length;
  const buf = new ArrayBuffer(44 + totalLen * 2);
  const view = new DataView(buf);
  const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + totalLen * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, totalLen * 2, true);
  let offset = 44;
  for (const chunk of floatChunks) {
    for (let i = 0; i < chunk.length; i++) {
      const s = Math.max(-1, Math.min(1, chunk[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }
  }
  return new Blob([buf], { type: 'audio/wav' });
}

function renderCloneList() {
  if (!cloneListEl) return;
  if (cachedClonedVoices.length === 0) {
    cloneListEl.innerHTML = '';
    return;
  }
  cloneListEl.innerHTML = cachedClonedVoices
    .map(
      (v) => `
      <div class="mem-item">
        <div><span class="mem-cat">🧬 OFFLINE</span>${escapeHtml(v.name)} <small style="color:var(--muted);">(${escapeHtml(v.summary || v.engine)})</small></div>
        <button type="button" class="mem-del" data-del-clone="${escapeHtml(v.id)}" title="Xóa giọng clone">🗑</button>
      </div>`
    )
    .join('');

  cloneListEl.querySelectorAll('[data-del-clone]').forEach((b) => {
    b.addEventListener('click', async () => {
      const id = b.dataset.delClone;
      const res = await fetch(`/api/voice/clones/${encodeURIComponent(id)}`, { method: 'DELETE' });
      const d = await res.json();
      if (d.ok) {
        cachedClonedVoices = d.voices || [];
        if (voiceURI === `cloud:clone:${id}`) voiceURI = '';
        renderCloneList();
        populateFloatingVoices();
      }
    });
  });
}

async function finishCloneRecording() {
  clearTimeout(cloneRecTimer);
  isCloneRecording = false;
  if (cloneRecProc) { try { cloneRecProc.disconnect(); } catch {} cloneRecProc = null; }
  if (cloneRecStream) { cloneRecStream.getTracks().forEach((t) => t.stop()); cloneRecStream = null; }
  if (cloneRecCtx) { cloneRecCtx.close().catch(() => {}); cloneRecCtx = null; }
  btnCloneRecord.textContent = '🎙 Ghi âm mẫu (6s WAV)';

  if (cloneRecSamples.length === 0) return;
  const wavBlob = encodeMonoWav(cloneRecSamples, cloneRecSampleRate);
  cloneRecSamples = [];
  pendingCloneBase64 = await blobToBase64(wavBlob);
  pendingCloneMime = 'audio/wav';
  cloneStatus.textContent = `✓ Đã ghi xong mẫu WAV (${Math.round(wavBlob.size / 1024)} KB). Bấm "Clone Offline"!`;
  beep(960, 0.08);
}

btnCloneRecord?.addEventListener('click', async () => {
  if (isCloneRecording) {
    await finishCloneRecording();
    return;
  }
  try {
    cloneRecStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const AC = window.AudioContext || window.webkitAudioContext;
    cloneRecCtx = new AC();
    cloneRecSampleRate = cloneRecCtx.sampleRate || 44100;
    const src = cloneRecCtx.createMediaStreamSource(cloneRecStream);
    cloneRecProc = cloneRecCtx.createScriptProcessor(4096, 1, 1);
    cloneRecSamples = [];
    cloneRecProc.onaudioprocess = (ev) => {
      if (!isCloneRecording) return;
      cloneRecSamples.push(new Float32Array(ev.inputBuffer.getChannelData(0)));
    };
    src.connect(cloneRecProc);
    cloneRecProc.connect(cloneRecCtx.destination);

    isCloneRecording = true;
    btnCloneRecord.textContent = '⏹ Đang ghi WAV... (6s)';
    cloneStatus.textContent = '🎙 Hãy đọc rõ câu mẫu phía trên trong 6 giây...';
    beep(680, 0.07);

    cloneRecTimer = setTimeout(() => {
      if (isCloneRecording) finishCloneRecording();
    }, 6000);
  } catch (err) {
    cloneStatus.textContent = `✖ Lỗi micro: ${err.message}`;
  }
});

cloneFileInput?.addEventListener('change', async () => {
  const file = cloneFileInput.files?.[0];
  if (!file) return;
  if (file.size > 10 * 1024 * 1024) {
    cloneStatus.textContent = '✖ File âm thanh tối đa 10MB nhé anh Thanh!';
    return;
  }
  pendingCloneBase64 = await blobToBase64(file);
  pendingCloneMime = file.type || (file.name.toLowerCase().endsWith('.wav') ? 'audio/wav' : 'audio/mpeg');
  cloneStatus.textContent = `✓ Đã nạp file "${file.name}". Bấm "Clone Offline"!`;
  beep(880, 0.06);
});

btnRunClone?.addEventListener('click', async () => {
  if (!pendingCloneBase64) {
    cloneStatus.textContent = 'Anh hãy bấm Ghi âm mẫu (6s WAV) hoặc Chọn file WAV/MP3 trước nhé!';
    return;
  }
  const name = cloneNameInput.value.trim() || 'Giọng Anh Thanh';
  const refText = cloneRefTextInput?.value.trim() || '';
  btnRunClone.disabled = true;
  btnRunClone.textContent = '⏳ Đang lưu...';
  cloneStatus.textContent = 'Đang tạo hồ sơ giọng Clone Offline trên máy...';
  beep(760, 0.07);

  try {
    const cur = loadConfig();
    const res = await fetch('/api/voice/clone', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        refText,
        mode: 'offline',
        audioBase64: pendingCloneBase64,
        audioMimeType: pendingCloneMime,
        apiKey: cur.apiKey || ''
      })
    });
    const data = await res.json();
    if (!res.ok || !data.ok || !data.voice) {
      throw new Error(data.error || 'Clone giọng thất bại');
    }

    await loadClonedVoices();
    voiceURI = `cloud:clone:${data.voice.id}`;
    populateFloatingVoices();
    setVoice.value = voiceURI;

    cur.voiceURI = voiceURI;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cur));
    fetch('/api/config/prefs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ voiceURI })
    }).catch(() => {});

    cloneStatus.textContent = `✓ Đã tạo giọng Offline "${data.voice.name}"! Bấm "Nghe thử giọng" ngay (lần đầu tải model ~10-20s)!`;
    pendingCloneBase64 = '';
    cloneNameInput.value = '';
    beep(1080, 0.1);
  } catch (err) {
    cloneStatus.textContent = `✖ ${err.message}`;
    beep(240, 0.12);
  } finally {
    btnRunClone.disabled = false;
    btnRunClone.textContent = '🧬 Clone Offline';
  }
});

loadClonedVoices().then(() => populateFloatingVoices());
