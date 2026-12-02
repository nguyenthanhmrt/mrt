import { JarvisHologram } from './hologram.js';
import { JarvisAudioEngine } from './audio.js';

// ============================================================================
// STATE & PERSISTED CONFIG
// ============================================================================
const STORAGE_KEY = 'jarvis_stark_hud_config_v1';
const WEB_MEMORY_KEY = 'jarvis_web_memories_v1';
const WEB_BOOT_TIME = Date.now();
let isWebStandalone = false;

const defaultConfig = {
  apiKey: '',
  model: 'gemini-2.5-flash',
  lang: 'vi-VN',
  voiceURI: '',
  voiceRate: 1.04,
  voicePitch: 0.96,
  holoTheme: 'cyan',
  holoMode: 'cyber_brain',
  holoSpeed: 'normal',
  uiTheme: 'dark',
  useWindowsSapi: false,
  sfxEnabled: true,
  ttsEnabled: true
};

function loadConfig() {
  try {
    return { ...defaultConfig, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') };
  } catch {
    return { ...defaultConfig };
  }
}

function saveConfig(cfg) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
}

const config = loadConfig();
const chatHistory = [];
const cpuHistory = Array(28).fill(0);
let hasServerApiKey = false;
let hasSyncedModelsOnce = false;
let isProcessing = false;
let shutdownTargetMs = null;

// ============================================================================
// DOM ELEMENTS
// ============================================================================
const el = {
  holoCanvas: document.getElementById('hologram-canvas'),
  audioCanvas: document.getElementById('audio-visualizer'),
  cpuSparkline: document.getElementById('cpu-sparkline'),
  clock: document.getElementById('hud-clock'),
  date: document.getElementById('hud-date'),
  shutdownBadge: document.getElementById('shutdown-badge'),
  shutdownBadgeText: document.getElementById('shutdown-badge-text'),
  geminiBadge: document.getElementById('gemini-badge'),
  geminiBadgeText: document.getElementById('gemini-badge-text'),
  stateIndicator: document.getElementById('state-indicator'),
  liveTranscript: document.getElementById('live-transcript'),
  lastActionLog: document.getElementById('last-action-log'),
  chatFeed: document.getElementById('chat-feed'),
  chatForm: document.getElementById('chat-form'),
  chatInput: document.getElementById('chat-input'),
  btnMic: document.getElementById('btn-mic'),
  btnScanScreen: document.getElementById('btn-scan-screen'),
  coreMicTrigger: document.getElementById('core-mic-trigger'),
  btnCycleModel: document.getElementById('btn-cycle-model'),
  btnLang: document.getElementById('btn-lang'),
  btnWake: document.getElementById('btn-wake'),
  btnTts: document.getElementById('btn-tts'),
  btnSettings: document.getElementById('btn-settings'),
  btnFullscreen: document.getElementById('btn-fullscreen'),
  btnClearChat: document.getElementById('btn-clear-chat'),
  // Telemetry
  cpuVal: document.getElementById('cpu-val'),
  cpuBar: document.getElementById('cpu-bar'),
  cpuModel: document.getElementById('cpu-model'),
  ramVal: document.getElementById('ram-val'),
  ramBar: document.getElementById('ram-bar'),
  ramSub: document.getElementById('ram-sub'),
  batVal: document.getElementById('bat-val'),
  uptimeVal: document.getElementById('uptime-val'),
  hostName: document.getElementById('host-name'),
  hostIp: document.getElementById('host-ip'),
  processList: document.getElementById('process-list'),
  // Modal
  modal: document.getElementById('settings-modal'),
  btnCloseSettings: document.getElementById('btn-close-settings'),
  btnSaveSettings: document.getElementById('btn-save-settings'),
  inputApiKey: document.getElementById('input-api-key'),
  selectModel: document.getElementById('select-model'),
  btnSyncModels: document.getElementById('btn-sync-models'),
  modelSyncStatus: document.getElementById('model-sync-status'),
  selectLang: document.getElementById('select-lang'),
  selectVoice: document.getElementById('select-voice'),
  selectTheme: document.getElementById('select-theme'),
  selectHoloMode: document.getElementById('select-holo-mode'),
  rangeVoiceRate: document.getElementById('range-voice-rate'),
  rangeVoicePitch: document.getElementById('range-voice-pitch'),
  valVoiceRate: document.getElementById('val-voice-rate'),
  valVoicePitch: document.getElementById('val-voice-pitch'),
  chkWindowsSapi: document.getElementById('chk-windows-sapi'),
  chkSfx: document.getElementById('chk-sfx')
};

// ============================================================================
// INITIALIZE 3D HOLOGRAM & AUDIO ENGINE
// ============================================================================
const hologram = new JarvisHologram(el.holoCanvas);

const audio = new JarvisAudioEngine({
  visualizerCanvas: el.audioCanvas,
  onAudioLevel: (lvl) => hologram.setAudioLevel(lvl),
  onTranscript: (text, isFinal) => {
    el.liveTranscript.textContent = isFinal ? `“${text}”` : `🎙 ${text}...`;
  },
  onSpeechEnd: (finalText) => {
    handleUserCommand(finalText);
  },
  onListenStateChange: (listening) => {
    el.btnMic.classList.toggle('recording', listening);
    if (listening) {
      setHudState('listening', 'LISTENING // VOICE INPUT ACTIVE');
      el.liveTranscript.textContent = config.lang.startsWith('vi')
        ? 'Dạ em đang lắng nghe Anh Thanh...'
        : 'Listening, Boss Thanh...';
    } else if (!isProcessing) {
      setHudState('standby', 'STANDBY // AWAITING COMMAND');
    }
  },
  onError: (msg) => {
    audio.playError();
    setHudState('alert', 'AUDIO SENSOR WARNING');
    el.liveTranscript.textContent = msg;
    setTimeout(() => {
      if (!isProcessing) setHudState('standby', 'STANDBY // AWAITING COMMAND');
    }, 2500);
  }
});

function applyConfigToSystems() {
  audio.lang = config.lang;
  audio.selectedVoiceURI = config.voiceURI;
  audio.speechRate = config.voiceRate;
  audio.speechPitch = config.voicePitch;
  audio.useWindowsSapi = config.useWindowsSapi;
  audio.sfxEnabled = config.sfxEnabled;
  audio.ttsEnabled = config.ttsEnabled;

  hologram.setTheme(config.holoTheme);
  hologram.setMode(config.holoMode);
  hologram.setSpeed(config.holoSpeed);

  const shortNames = {
    cyber_brain: 'BRAIN',
    stark_earth: 'GLOBE',
    dna_helix: 'DNA',
    tesseract: 'CUBE 4D',
    torus_reactor: 'TORUS',
    arc_reactor: 'REACTOR'
  };
  if (el.btnCycleModel) {
    el.btnCycleModel.textContent = `3D: ${shortNames[config.holoMode] || 'BRAIN'}`;
  }

  el.btnLang.textContent = config.lang.startsWith('vi') ? 'VI' : 'EN';
  el.btnTts.textContent = config.ttsEnabled ? 'VOICE: ON' : 'VOICE: OFF';
  el.btnTts.classList.toggle('active', config.ttsEnabled);
  updateGeminiBadge();
}

function applyClientEffects(effects = []) {
  if (!Array.isArray(effects) || effects.length === 0) return;
  let changed = false;
  for (const fx of effects) {
    if (fx.theme) {
      config.holoTheme = fx.theme;
      changed = true;
    }
    if (fx.uiTheme) {
      applyHudUiTheme(fx.uiTheme, true);
    }
    if (fx.mode) {
      config.holoMode = fx.mode;
      changed = true;
    }
    if (fx.speed) {
      config.holoSpeed = fx.speed;
      changed = true;
    }
    if (typeof fx.voiceRate === 'number') {
      config.voiceRate = fx.voiceRate;
      changed = true;
    }
    if (typeof fx.voicePitch === 'number') {
      config.voicePitch = fx.voicePitch;
      changed = true;
    }
    if (fx.lang) {
      config.lang = fx.lang;
      changed = true;
    }
  }
  if (changed) {
    saveConfig(config);
    applyConfigToSystems();
  }
}

function updateGeminiBadge() {
  const connected = Boolean(config.apiKey || hasServerApiKey);
  el.geminiBadge.classList.toggle('online', connected);
  el.geminiBadge.classList.toggle('offline', !connected);
  el.geminiBadgeText.textContent = connected
    ? `GEMINI // ${config.model.replace('gemini-', '').toUpperCase()}`
    : isWebStandalone
      ? 'WEB MODE (NO KEY)'
      : 'LOCAL MODE (NO KEY)';
}

function setHudState(state, label) {
  hologram.setState(state);
  el.stateIndicator.className = `state-chip ${state}`;
  el.stateIndicator.textContent = label;
}

// ============================================================================
// LIVE CLOCK & SHUTDOWN COUNTDOWN
// ============================================================================
function updateClock() {
  const now = new Date();
  el.clock.textContent = now.toLocaleTimeString('en-GB', { hour12: false });
  el.date.textContent = now
    .toLocaleDateString(config.lang.startsWith('vi') ? 'vi-VN' : 'en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
    .toUpperCase();

  if (shutdownTargetMs && shutdownTargetMs > Date.now()) {
    const remSec = Math.ceil((shutdownTargetMs - Date.now()) / 1000);
    const m = Math.floor(remSec / 60);
    const s = remSec % 60;
    el.shutdownBadge.classList.remove('hidden');
    el.shutdownBadgeText.textContent = `SHUTDOWN ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')} ✕`;
  } else {
    shutdownTargetMs = null;
    el.shutdownBadge.classList.add('hidden');
  }
}
updateClock();
setInterval(updateClock, 1000);

el.shutdownBadge.addEventListener('click', async () => {
  audio.playConfirm();
  const res = await fetch('/api/windows/action', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'shutdown', payload: { action: 'cancel' } })
  });
  const data = await res.json();
  if (data.ok) {
    shutdownTargetMs = null;
    updateClock();
    appendMessage('system', '⚡ Đã hủy lịch hẹn giờ tắt máy Windows.');
    el.lastActionLog.textContent = 'SHUTDOWN TIMER CANCELLED';
  }
});

// ============================================================================
// REAL-TIME WINDOWS TELEMETRY
// ============================================================================
function drawCpuSparkline() {
  const canvas = el.cpuSparkline;
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  ctx.clearRect(0, 0, width, height);

  ctx.strokeStyle = 'rgba(0, 240, 255, 0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  cpuHistory.forEach((val, idx) => {
    const x = (idx / (cpuHistory.length - 1)) * width;
    const y = height - (val / 100) * (height - 6) - 3;
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, 'rgba(0, 240, 255, 0.28)');
  grad.addColorStop(1, 'rgba(0, 240, 255, 0.0)');
  ctx.fillStyle = grad;
  ctx.fill();
}

function formatUptime(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  return `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m`;
}

let webBatteryInfo = { percent: 100, charging: true, hasBattery: false };
if (typeof navigator !== 'undefined' && navigator.getBattery) {
  navigator.getBattery().then((bat) => {
    const syncBat = () => {
      webBatteryInfo = {
        percent: Math.round((bat.level || 1) * 100),
        charging: Boolean(bat.charging),
        hasBattery: true
      };
    };
    syncBat();
    bat.addEventListener('levelchange', syncBat);
    bat.addEventListener('chargingchange', syncBat);
  }).catch(() => {});
}

function renderWebTelemetry() {
  updateGeminiBadge();
  const cores = navigator.hardwareConcurrency || 8;
  const totalMem = navigator.deviceMemory || 8;
  const t = Date.now() / 1000;
  const cpuSim = Math.max(8, Math.min(72, Math.round(22 + Math.sin(t * 0.7) * 9 + Math.cos(t * 1.9) * 5)));
  const ramPct = Math.max(25, Math.min(78, Math.round(42 + Math.sin(t * 0.35) * 6)));
  const usedMem = ((totalMem * ramPct) / 100).toFixed(1);

  el.cpuVal.textContent = `${cpuSim}%`;
  el.cpuBar.style.width = `${cpuSim}%`;
  el.cpuModel.textContent = `WEBGL NEURAL ENGINE (${cores} CORES)`;
  cpuHistory.push(cpuSim);
  cpuHistory.shift();
  drawCpuSparkline();

  el.ramVal.textContent = `${ramPct}%`;
  el.ramBar.style.width = `${ramPct}%`;
  el.ramSub.textContent = `${usedMem} / ${totalMem}.0 GB BROWSER NODE`;

  el.batVal.textContent = webBatteryInfo.hasBattery
    ? `${webBatteryInfo.percent}% ${webBatteryInfo.charging ? '⚡' : ''}`
    : 'AC POWER';
  el.uptimeVal.textContent = formatUptime(Math.floor((Date.now() - WEB_BOOT_TIME) / 1000));
  el.hostName.textContent = 'MRT WEB HOLOGRAM';
  el.hostIp.textContent = location.hostname || 'CLOUD // HTTPS';

  const webModules = [
    { Name: 'Three.js WebGL 3D Core', MB: Math.round(64 + Math.sin(t) * 4) },
    { Name: 'Neural Audio Visualizer', MB: 28 },
    { Name: 'Web Speech Engine', MB: 22 },
    { Name: config.apiKey ? 'Gemini Direct API Link' : 'Local HUD Controller', MB: 16 }
  ];
  el.processList.innerHTML = webModules
    .map((p) => `<div class="proc-row"><span>${escapeHtml(p.Name)}</span><span>${p.MB} MB</span></div>`)
    .join('');
}

async function pollTelemetry() {
  if (isWebStandalone) {
    renderWebTelemetry();
    return;
  }
  try {
    const res = await fetch('/api/telemetry');
    const ctype = res.headers.get('content-type') || '';
    if (!res.ok || !ctype.includes('application/json')) {
      throw new Error('Static web environment');
    }
    const data = await res.json();

    hasServerApiKey = Boolean(data.hasServerApiKey);
    shutdownTargetMs = data.shutdownTargetMs || null;
    updateGeminiBadge();
    if (!hasSyncedModelsOnce && (hasServerApiKey || config.apiKey)) {
      hasSyncedModelsOnce = true;
      syncGeminiModels(config.apiKey);
    }

    el.cpuVal.textContent = `${data.cpu}%`;
    el.cpuBar.style.width = `${data.cpu}%`;
    el.cpuModel.textContent = `${data.cpuModel} (${data.cpuCores}T)`;
    cpuHistory.push(data.cpu);
    cpuHistory.shift();
    drawCpuSparkline();

    el.ramVal.textContent = `${data.memory.percent}%`;
    el.ramBar.style.width = `${data.memory.percent}%`;
    el.ramSub.textContent = `${data.memory.usedGB} / ${data.memory.totalGB} GB ALLOCATED`;

    el.batVal.textContent = data.battery.hasBattery
      ? `${data.battery.percent}% ${data.battery.charging ? '⚡' : ''}`
      : 'AC POWER';
    el.uptimeVal.textContent = formatUptime(data.uptimeSeconds);
    el.hostName.textContent = data.hostname;
    el.hostIp.textContent = data.ip;

    if (Array.isArray(data.topProcesses) && data.topProcesses.length > 0) {
      el.processList.innerHTML = data.topProcesses
        .map((p) => `<div class="proc-row"><span>${escapeHtml(p.Name)}</span><span>${p.MB} MB</span></div>`)
        .join('');
    }
  } catch {
    isWebStandalone = true;
    renderWebTelemetry();
  }
}
pollTelemetry();
setInterval(pollTelemetry, 2000);

// ============================================================================
// CHAT & COMMAND EXECUTION
// ============================================================================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function appendMessage(role, text, actions = [], screenshotDataUrl = null) {
  const card = document.createElement('div');
  card.className = `msg-card ${role}`;
  const time = new Date().toLocaleTimeString('en-GB', { hour12: false });
  const sender = role === 'user' ? 'ANH THANH' : role === 'assistant' ? 'MRT SYSTEM' : 'SYSTEM';

  const actionBadges = actions
    .map((a) => {
      const label = a?.result?.action || a?.tool || 'SYS_EXEC';
      return `<span class="action-badge">⚡ ${escapeHtml(label)}</span>`;
    })
    .join('');

  card.innerHTML = `
    <div class="msg-meta">
      <strong>${sender}</strong>
      <span>${time}</span>
    </div>
    <div class="msg-body">${escapeHtml(text).replace(/\n/g, '<br>')}</div>
    ${screenshotDataUrl ? `<img class="msg-screenshot" src="${screenshotDataUrl}" alt="Captured Windows Screen" />` : ''}
    ${actionBadges ? `<div class="msg-actions">${actionBadges}</div>` : ''}
  `;

  el.chatFeed.appendChild(card);
  el.chatFeed.scrollTop = el.chatFeed.scrollHeight;
}

function getWebMemories() {
  try {
    return JSON.parse(localStorage.getItem(WEB_MEMORY_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveWebMemories(items) {
  localStorage.setItem(WEB_MEMORY_KEY, JSON.stringify(items));
}

async function handleWebStandaloneCommand(text, { forceVision = false } = {}) {
  const lower = text.toLowerCase();
  const isVi = config.lang.startsWith('vi');

  if (forceVision) {
    return {
      mode: 'web',
      reply: isVi
        ? 'Chụp màn hình Windows chỉ khả dụng khi chạy bản ứng dụng Windows (MRT SYSTEM Desktop). Trên bản Web, Sếp vẫn có thể điều khiển 3D Hologram, ra lệnh giọng nói và trò chuyện trực tiếp với Gemini AI nhé!'
        : 'Windows screen capture requires the local MRT SYSTEM Desktop app. On the Web HUD, you can still control the 3D Hologram, use voice commands, and chat directly with Gemini AI!'
    };
  }

  // Local HUD / Web commands
  const effects = [];
  if (/(não|brain|neural)/i.test(lower)) effects.push({ mode: 'cyber_brain' });
  else if (/(trái đất|địa cầu|globe|earth)/i.test(lower)) effects.push({ mode: 'stark_earth' });
  else if (/(dna|xoắn|helix)/i.test(lower)) effects.push({ mode: 'dna_helix' });
  else if (/(lập phương|4d|tesseract|cube)/i.test(lower)) effects.push({ mode: 'tesseract' });
  else if (/(torus|plasma|vòng xoáy)/i.test(lower)) effects.push({ mode: 'torus_reactor' });
  else if (/(lò phản ứng|arc reactor|reactor)/i.test(lower)) effects.push({ mode: 'arc_reactor' });

  if (/(màu vàng|gold|vàng)/i.test(lower) && /(màu|hologram|đổi|theme|chuyển)/i.test(lower)) effects.push({ theme: 'gold' });
  else if (/(màu đỏ|crimson|đỏ)/i.test(lower) && /(màu|hologram|đổi|theme|chuyển)/i.test(lower)) effects.push({ theme: 'crimson' });
  else if (/(xanh lá|ngọc|emerald|green)/i.test(lower) && /(màu|hologram|đổi|theme|chuyển)/i.test(lower)) effects.push({ theme: 'emerald' });
  else if (/(màu tím|violet|tím)/i.test(lower) && /(màu|hologram|đổi|theme|chuyển)/i.test(lower)) effects.push({ theme: 'violet' });
  else if (/(xanh dương|cyan|xanh)/i.test(lower) && /(màu|hologram|đổi|theme|chuyển)/i.test(lower)) effects.push({ theme: 'cyan' });

  if (/(giao diện sáng|chế độ sáng|light mode)/i.test(lower)) effects.push({ uiTheme: 'light' });
  else if (/(giao diện tối|chế độ tối|dark mode)/i.test(lower)) effects.push({ uiTheme: 'dark' });
  else if (/(kính lỏng|trong suốt|liquid glass)/i.test(lower)) effects.push({ uiTheme: 'liquid' });

  if (effects.length > 0) {
    return {
      mode: 'local',
      clientEffects: effects,
      actions: [{ tool: 'hud_control', result: { action: 'HUD_VISUAL_UPDATED' } }],
      reply: isVi ? 'Dạ, em đã cập nhật cấu hình giao diện 3D Hologram cho Sếp ngay lập tức!' : 'Done, Sir! The 3D Hologram interface has been updated.'
    };
  }

  if (/(mở|bật)?\s*(form\s*)?(liên hệ|contact|tư vấn)/i.test(lower)) {
    openContactModal();
    return {
      mode: 'local',
      actions: [{ tool: 'open_contact', result: { action: 'OPEN_CONTACT_FORM' } }],
      reply: isVi ? 'Dạ, em đã mở form liên hệ qua Zalo và Telegram cho Sếp rồi ạ!' : 'Contact form (Zalo & Telegram) is now open, Sir.'
    };
  }

  // Open common websites directly in browser
  const webTargets = [
    { re: /\b(mở|open)\s+youtube\b/i, url: 'https://www.youtube.com', name: 'YouTube' },
    { re: /\b(mở|open)\s+google\b/i, url: 'https://www.google.com', name: 'Google' },
    { re: /\b(mở|open)\s+facebook\b/i, url: 'https://www.facebook.com', name: 'Facebook' },
    { re: /\b(mở|open)\s+gmail\b/i, url: 'https://mail.google.com', name: 'Gmail' },
    { re: /\b(mở|open)\s+github\b/i, url: 'https://github.com/nguyenthanhmrt/MRT-SYSTEM', name: 'GitHub MRT SYSTEM' },
    { re: /\b(mở|open)\s+zalo\b/i, url: 'https://chat.zalo.me', name: 'Zalo Web' }
  ];
  for (const t of webTargets) {
    if (t.re.test(lower)) {
      window.open(t.url, '_blank', 'noopener,noreferrer');
      return {
        mode: 'local',
        actions: [{ tool: 'open_url', result: { action: `OPEN_${t.name.toUpperCase()}` } }],
        reply: isVi ? `Dạ, em đã mở ${t.name} trong tab mới cho Sếp rồi ạ.` : `Opening ${t.name} in a new tab, Sir.`
      };
    }
  }

  if (/(mấy giờ|bây giờ là mấy giờ|what time)/i.test(lower)) {
    const nowStr = new Date().toLocaleTimeString(isVi ? 'vi-VN' : 'en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    return {
      mode: 'local',
      reply: isVi ? `Bây giờ là ${nowStr} thưa Sếp.` : `The current time is ${nowStr}, Sir.`
    };
  }

  // Direct Gemini API call from browser if user has configured an API Key
  if (config.apiKey) {
    const memories = getWebMemories();
    const memPrompt = memories.length
      ? `\n\nBộ nhớ thói quen người dùng:\n${memories.map((m) => `- ${m.content}`).join('\n')}`
      : '';
    const sysInstruction = isVi
      ? `Bạn là J.A.R.V.I.S. / MRT SYSTEM — Trợ lý AI 3D Hologram thông minh phát triển bởi Nguyễn Thanh. Hãy trả lời tự nhiên, ngắn gọn, thông minh, lịch thiệp bằng tiếng Việt.${memPrompt}`
      : `You are J.A.R.V.I.S. / MRT SYSTEM — an intelligent 3D Hologram AI Assistant created by Nguyen Thanh. Reply concisely, smartly, and politely.${memPrompt}`;

    const modelId = config.model || 'gemini-2.5-flash';
    const contents = chatHistory.slice(-10).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }]
    }));

    const gRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(config.apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: sysInstruction }] },
          contents
        })
      }
    );
    const gData = await gRes.json();
    if (!gRes.ok) {
      throw new Error(gData?.error?.message || `Gemini API error (${gRes.status})`);
    }
    const replyText =
      gData?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text)
        .filter(Boolean)
        .join('\n') || (isVi ? 'Em đã nhận lệnh thưa Sếp.' : 'Acknowledged, Sir.');
    return { mode: 'gemini', reply: replyText };
  }

  return {
    mode: 'web',
    reply: isVi
      ? 'Chào Sếp! Hệ thống đang chạy ở chế độ Web 3D Hologram (chưa có Gemini API Key). Sếp hãy bấm nút ⚙ Cài đặt ở góc trên phải để nhập Gemini API Key miễn phí và trò chuyện AI toàn diện, hoặc thử ra lệnh: "Đổi sang mô hình DNA", "Đổi màu vàng", "Chế độ kính lỏng", "Mở YouTube"!'
      : 'Hello! The HUD is currently in Web 3D Hologram Mode (no Gemini API Key set). Click ⚙ Settings in the top-right corner to enter your Gemini API Key for full AI chat, or try commands like "Switch to DNA", "Gold theme", "Liquid glass", or "Open YouTube"!'
  };
}

async function handleUserCommand(rawText, { forceVision = false } = {}) {
  const text = String(rawText || '').trim();
  if (!text || isProcessing) return;

  isProcessing = true;
  appendMessage('user', text);
  chatHistory.push({ role: 'user', text });
  el.liveTranscript.textContent = `“${text}”`;
  setHudState('thinking', forceVision ? 'SCANNING // GEMINI VISION ANALYSIS' : 'PROCESSING // STARK NEURAL MATRIX');
  audio.playConfirm();

  try {
    let data;
    if (isWebStandalone) {
      data = await handleWebStandaloneCommand(text, { forceVision });
    } else {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: chatHistory.slice(-10),
          apiKey: config.apiKey,
          model: config.model,
          lang: config.lang,
          forceVision
        })
      });
      const ctype = res.headers.get('content-type') || '';
      if (!ctype.includes('application/json')) {
        isWebStandalone = true;
        data = await handleWebStandaloneCommand(text, { forceVision });
      } else {
        data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Gemini request failed');
      }
    }

    if (data.clientEffects?.length) {
      applyClientEffects(data.clientEffects);
    }

    // Check if any action updated shutdown timer
    for (const a of data.actions || []) {
      if (a.tool === 'schedule_shutdown' && a.result?.ok) {
        shutdownTargetMs = a.result.shutdownTargetMs || null;
        updateClock();
      }
    }

    const reply = data.reply || 'Done, Sir.';
    const actions = data.actions || [];
    appendMessage('assistant', reply, actions, data.screenshot || null);
    chatHistory.push({ role: 'assistant', text: reply });
    el.liveTranscript.textContent = reply;

    if (actions.length > 0) {
      el.lastActionLog.textContent = `EXECUTED: ${actions.map((a) => a.result?.action || a.tool).join(' | ')}`;
    } else {
      el.lastActionLog.textContent = data.mode === 'gemini' ? `GEMINI RESPONSE OK (${config.model})` : 'LOCAL COMMAND EXECUTED';
    }

    if (config.ttsEnabled) {
      await audio.speak(reply, (speaking) => {
        if (speaking) {
          setHudState('speaking', 'SPEAKING // AUDIO RESPONSE');
        } else {
          setHudState('standby', 'STANDBY // AWAITING COMMAND');
        }
      });
    } else {
      setHudState('standby', 'STANDBY // AWAITING COMMAND');
    }
  } catch (err) {
    audio.playError();
    setHudState('alert', 'NEURAL LINK ERROR');
    appendMessage('system', `ERROR: ${err.message}`);
    el.liveTranscript.textContent = `Lỗi: ${err.message}`;
    el.lastActionLog.textContent = `ERR: ${err.message.slice(0, 60)}`;
    setTimeout(() => setHudState('standby', 'STANDBY // AWAITING COMMAND'), 2600);
  } finally {
    isProcessing = false;
  }
}

// ============================================================================
// QUICK WINDOWS DECK BUTTONS
// ============================================================================
el.btnScanScreen.addEventListener('click', () => {
  const prompt = config.lang.startsWith('vi')
    ? 'Hãy chụp và phân tích ngắn gọn những gì đang hiển thị trên màn hình Windows của tôi.'
    : 'Capture and briefly analyze what is currently on my Windows screen.';
  handleUserCommand(prompt, { forceVision: true });
});

document.querySelectorAll('.deck-btn[data-action]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const type = btn.dataset.action;
    const target = btn.dataset.target;
    audio.playConfirm();
    if (isWebStandalone) {
      const webMap = {
        chrome: 'https://www.google.com',
        browser: 'https://www.google.com',
        youtube: 'https://www.youtube.com',
        google: 'https://www.google.com'
      };
      const key = String(target || '').toLowerCase();
      if (webMap[key]) {
        window.open(webMap[key], '_blank', 'noopener,noreferrer');
        el.lastActionLog.textContent = `WEB_OPEN: ${key.toUpperCase()}`;
        appendMessage('system', `⚡ Đã mở ${key.toUpperCase()} trên trình duyệt.`);
      } else {
        appendMessage('system', 'ℹ️ Lệnh điều khiển hệ thống Windows này chỉ khả dụng trên bản ứng dụng Windows Desktop (tải tại GitHub MRT-SYSTEM).');
      }
      return;
    }
    try {
      const res = await fetch('/api/windows/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, target })
      });
      const data = await res.json();
      if (data.ok) {
        el.lastActionLog.textContent = `WIN_CMD: ${data.action}`;
        appendMessage('system', `⚡ ${data.action}`);
      } else {
        audio.playError();
        appendMessage('system', `✖ ${data.error}`);
      }
    } catch (err) {
      audio.playError();
      appendMessage('system', `✖ ${err.message}`);
    }
  });
});

// ============================================================================
// UI EVENT HANDLERS
// ============================================================================
el.chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = el.chatInput.value.trim();
  if (!val) return;
  el.chatInput.value = '';
  handleUserCommand(val);
});

el.btnMic.addEventListener('click', () => audio.startListening());
el.coreMicTrigger.addEventListener('click', () => audio.startListening());

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    audio.startListening();
  }
});

el.btnCycleModel?.addEventListener('click', () => {
  const next = hologram.cycleMode();
  config.holoMode = next.id;
  saveConfig(config);
  applyConfigToSystems();

  fetch('/api/config/prefs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: config.model })
  }).catch(() => {});
  audio.playConfirm();
  el.lastActionLog.textContent = `3D HOLOGRAM MODEL: ${next.label}`;
});

el.btnLang.addEventListener('click', () => {
  config.lang = config.lang.startsWith('vi') ? 'en-US' : 'vi-VN';
  saveConfig(config);
  applyConfigToSystems();

  fetch('/api/config/prefs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: config.model })
  }).catch(() => {});
  audio.playConfirm();
  el.lastActionLog.textContent = `LANGUAGE SWITCHED TO ${config.lang}`;
});

el.btnWake.addEventListener('click', () => {
  const next = !audio.wakeMode;
  audio.setWakeMode(next);
  el.btnWake.textContent = next ? 'WAKE: ON' : 'WAKE: OFF';
  el.btnWake.classList.toggle('wake-active', next);
  audio.playConfirm();
  el.lastActionLog.textContent = next ? 'WAKE-WORD ACTIVE ("JARVIS")' : 'WAKE-WORD DISABLED';
});

el.btnTts.addEventListener('click', () => {
  config.ttsEnabled = !config.ttsEnabled;
  if (!config.ttsEnabled) audio.stopSpeaking();
  saveConfig(config);
  applyConfigToSystems();

  fetch('/api/config/prefs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: config.model })
  }).catch(() => {});
  audio.playConfirm();
});

el.btnFullscreen.addEventListener('click', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
});

el.btnClearChat.addEventListener('click', () => {
  el.chatFeed.innerHTML = '';
  chatHistory.length = 0;
  audio.playConfirm();
});

// ============================================================================
// SETTINGS MODAL & VOICE LIST
// ============================================================================
function populateVoices() {
  const voices = audio.getVoices();
  el.selectVoice.innerHTML = `<option value="">Tự động chọn giọng tối ưu theo ngôn ngữ</option>`;
  voices.forEach((v) => {
    const opt = document.createElement('option');
    opt.value = v.voiceURI;
    opt.textContent = `${v.name} (${v.lang})`;
    if (v.voiceURI === config.voiceURI) opt.selected = true;
    el.selectVoice.appendChild(opt);
  });
}

if (window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = populateVoices;
  populateVoices();
}

el.rangeVoiceRate.addEventListener('input', () => {
  el.valVoiceRate.textContent = Number(el.rangeVoiceRate.value).toFixed(2);
});
el.rangeVoicePitch.addEventListener('input', () => {
  el.valVoicePitch.textContent = Number(el.rangeVoicePitch.value).toFixed(2);
});

async function syncGeminiModels(overrideKey = '') {
  const keyToUse = (overrideKey || el.inputApiKey.value || config.apiKey || '').trim();
  if (!keyToUse && !hasServerApiKey) {
    el.modelSyncStatus.textContent = 'Nhập Gemini API Key rồi bấm "Đồng bộ model" để tải danh sách model theo tài khoản.';
    return;
  }

  el.modelSyncStatus.textContent = 'Đang đồng bộ danh sách model từ tài khoản Gemini API...';
  el.btnSyncModels.disabled = true;

  try {
    let models = [];
    if (isWebStandalone) {
      const gRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(keyToUse)}`);
      const gData = await gRes.json();
      if (!gRes.ok) throw new Error(gData?.error?.message || 'Không thể tải danh sách model từ Gemini API');
      models = (gData.models || [])
        .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
        .map((m) => ({
          id: String(m.name || '').replace(/^models\//, ''),
          displayName: m.displayName || String(m.name || '').replace(/^models\//, '')
        }));
    } else {
      // Load permanently saved model from server config.json
      try {
        const pr = await fetch('/api/config/prefs');
        const pd = await pr.json();
        if (pd?.ok && pd.prefs?.model) {
          config.model = pd.prefs.model;
          saveConfig(config);
          updateGeminiBadge();
        }
      } catch {}

      const res = await fetch('/api/models', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey: keyToUse })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Không thể tải danh sách model');
      }
      models = data.models || [];
    }
    if (models.length === 0) {
      throw new Error('Tài khoản chưa có model generateContent khả dụng.');
    }

    const previousSelection = el.selectModel.value || config.model;
    el.selectModel.innerHTML = '';

    let matchedPrev = false;
    for (const m of models) {
      const opt = document.createElement('option');
      opt.value = m.id;
      opt.textContent = m.displayName && m.displayName !== m.id ? `${m.displayName} (${m.id})` : m.id;
      if (m.id === previousSelection) {
        opt.selected = true;
        matchedPrev = true;
      }
      el.selectModel.appendChild(opt);
    }

    if (!matchedPrev) {
      const preferred =
        models.find((m) => /gemini-2\.5-flash$/i.test(m.id)) ||
        models.find((m) => /flash/i.test(m.id)) ||
        models[0];
      if (preferred) {
        el.selectModel.value = preferred.id;
        config.model = preferred.id;
        saveConfig(config);
        updateGeminiBadge();
      }
    }

    el.modelSyncStatus.textContent = `✓ Đã đồng bộ ${models.length} model khả dụng từ tài khoản Gemini API của bạn.`;
  } catch (err) {
    el.modelSyncStatus.textContent = `✖ Lỗi đồng bộ model: ${err.message}`;
  } finally {
    el.btnSyncModels.disabled = false;
  }
}

el.btnSyncModels.addEventListener('click', () => {
  audio.playConfirm();
  syncGeminiModels(el.inputApiKey.value.trim());
});

el.inputApiKey.addEventListener('change', () => {
  if (el.inputApiKey.value.trim().length > 20) {
    syncGeminiModels(el.inputApiKey.value.trim());
  }
});

function openSettings() {
  el.inputApiKey.value = config.apiKey;
  el.selectModel.value = config.model;
  el.selectLang.value = config.lang;
  el.selectTheme.value = config.holoTheme;
  el.selectHoloMode.value = config.holoMode;
  el.rangeVoiceRate.value = config.voiceRate;
  el.rangeVoicePitch.value = config.voicePitch;
  el.valVoiceRate.textContent = Number(config.voiceRate).toFixed(2);
  el.valVoicePitch.textContent = Number(config.voicePitch).toFixed(2);
  el.chkWindowsSapi.checked = config.useWindowsSapi;
  el.chkSfx.checked = config.sfxEnabled;
  populateVoices();
  el.modal.classList.remove('hidden');
  syncGeminiModels(config.apiKey);
}

function closeSettings() {
  el.modal.classList.add('hidden');
}

el.btnSettings.addEventListener('click', openSettings);
el.btnCloseSettings.addEventListener('click', closeSettings);
el.modal.addEventListener('click', (e) => {
  if (e.target === el.modal) closeSettings();
});

el.btnSaveSettings.addEventListener('click', async () => {
  config.apiKey = el.inputApiKey.value.trim();
  config.model = el.selectModel.value;
  config.lang = el.selectLang.value;
  config.voiceURI = el.selectVoice.value;
  config.holoTheme = el.selectTheme.value;
  config.holoMode = el.selectHoloMode.value;
  config.voiceRate = parseFloat(el.rangeVoiceRate.value);
  config.voicePitch = parseFloat(el.rangeVoicePitch.value);
  config.useWindowsSapi = el.chkWindowsSapi.checked;
  config.sfxEnabled = el.chkSfx.checked;

  saveConfig(config);
  applyConfigToSystems();

  fetch('/api/config/prefs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: config.model })
  }).catch(() => {});

  if (config.apiKey) {
    try {
      await fetch('/api/config/key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey: config.apiKey })
      });
      hasServerApiKey = true;
      updateGeminiBadge();
    } catch {}
  }

  audio.playConfirm();
  closeSettings();
  appendMessage('system', `Đã cập nhật cấu hình (${config.model}, theme=${config.holoTheme}, mode=${config.holoMode}).`);
});

// ============================================================================
// BOOT SEQUENCE
// ============================================================================
applyConfigToSystems();
appendMessage(
  'assistant',
  config.lang.startsWith('vi')
    ? 'Chào mừng Anh Thanh trở lại! Em là MRT SYSTEM, hệ thống 3D Hologram đã sẵn sàng phục vụ Sếp với Gemini Vision, điều khiển độ sáng, hẹn giờ tắt máy và tùy biến 3D bằng giọng nói. Sếp nhấn lõi Hologram hoặc phím Space để ra lệnh cho em nhé!'
    : 'Welcome back, Boss Thanh! MRT SYSTEM 3D Hologram is online and ready to assist you.'
);

window.addEventListener(
  'pointerdown',
  () => {
    audio.playBoot();
  },
  { once: true }
);

// ============================================================================
// 3D HUD: AI FLOATING ICON GENERATOR & HABIT MEMORY MODAL
// ============================================================================
const btnHudGenIcon = document.getElementById('btn-hud-gen-icon');
const hudAiIconPrompt = document.getElementById('hud-ai-icon-prompt');
const hudAiIconStatus = document.getElementById('hud-ai-icon-status');

btnHudGenIcon?.addEventListener('click', async () => {
  const prompt = hudAiIconPrompt.value.trim();
  if (!prompt) {
    hudAiIconStatus.textContent = 'Anh Thanh hãy nhập mô tả biểu tượng muốn AI vẽ trước nhé!';
    return;
  }
  btnHudGenIcon.disabled = true;
  btnHudGenIcon.textContent = '⏳ ĐANG VẼ...';
  hudAiIconStatus.textContent = 'AI đang thiết kế biểu tượng nổi mới...';
  audio.playConfirm();

  try {
    const res = await fetch('/api/ai/generate-icon', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, apiKey: config.apiKey, model: config.model })
    });
    const data = await res.json();
    if (!res.ok || !data.ok || !data.imageDataUrl) {
      throw new Error(data.error || 'Không thể tạo biểu tượng AI');
    }

    config.orbIconType = 'custom';
    config.orbCustomImage = data.imageDataUrl;
    saveConfig(config);
    await fetch('/api/config/prefs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orbIconType: 'custom', orbCustomImage: data.imageDataUrl })
    }).catch(() => {});

    hudAiIconStatus.textContent = `✓ Đã tạo xong (${data.generator})! Biểu tượng nổi sẽ tự cập nhật.`;
    audio.playConfirm();
  } catch (err) {
    hudAiIconStatus.textContent = `✖ Lỗi: ${err.message}`;
    audio.playError();
  } finally {
    btnHudGenIcon.disabled = false;
    btnHudGenIcon.textContent = '✨ TẠO AI';
  }
});

const btnHudMemory = document.getElementById('btn-hud-memory');
const hudMemoryModal = document.getElementById('hud-memory-modal');
const btnCloseHudMemory = document.getElementById('btn-close-hud-memory');
const hudMemInput = document.getElementById('hud-mem-input');
const btnHudAddMem = document.getElementById('btn-hud-add-mem');
const hudMemList = document.getElementById('hud-mem-list');

async function loadHudMemories() {
  try {
    let items = [];
    if (isWebStandalone) {
      items = getWebMemories();
    } else {
      const res = await fetch('/api/memory');
      const data = await res.json();
      items = data.memories || [];
    }
    if (items.length === 0) {
      hudMemList.innerHTML = `<div style="font-size:0.82rem; color:var(--text-muted);">Chưa có thói quen nào được lưu.</div>`;
      return;
    }
    hudMemList.innerHTML = items
      .map(
        (m) => `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:7px 9px; background:rgba(0,240,255,0.06); border:1px solid rgba(0,240,255,0.22); font-size:0.84rem;">
          <span><strong style="color:var(--gold);">[${escapeHtml((m.category || 'habit').toUpperCase())}]</strong> ${escapeHtml(m.content)}</span>
          <button type="button" class="tiny-btn" data-hud-del="${escapeHtml(m.id)}">✕</button>
        </div>`
      )
      .join('');
    hudMemList.querySelectorAll('[data-hud-del]').forEach((b) => {
      b.addEventListener('click', async () => {
        if (isWebStandalone) {
          saveWebMemories(getWebMemories().filter((x) => x.id !== b.dataset.hudDel));
        } else {
          await fetch(`/api/memory/${encodeURIComponent(b.dataset.hudDel)}`, { method: 'DELETE' });
        }
        loadHudMemories();
      });
    });
  } catch {}
}

btnHudMemory?.addEventListener('click', () => {
  hudMemoryModal.classList.remove('hidden');
  loadHudMemories();
});
btnCloseHudMemory?.addEventListener('click', () => hudMemoryModal.classList.add('hidden'));
hudMemoryModal?.addEventListener('click', (e) => {
  if (e.target === hudMemoryModal) hudMemoryModal.classList.add('hidden');
});

btnHudAddMem?.addEventListener('click', async () => {
  const txt = hudMemInput.value.trim();
  if (!txt) return;
  hudMemInput.value = '';
  if (isWebStandalone) {
    const items = getWebMemories();
    items.unshift({ id: `web_${Date.now()}`, category: 'habit', content: txt });
    saveWebMemories(items);
  } else {
    await fetch('/api/memory', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: txt, category: 'habit' })
    });
  }
  audio.playConfirm();
  loadHudMemories();
});

// ============================================================================
// 3D HUD APPEARANCE THEME: DARK / LIGHT / LIQUID GLASS
// ============================================================================
const btnHudUiTheme = document.getElementById('btn-hud-ui-theme');
const selectHudUiTheme = document.getElementById('select-hud-ui-theme');
const HUD_THEME_ORDER = ['dark', 'light', 'liquid'];
const HUD_THEME_LABELS = {
  dark: '🌙 TỐI',
  light: '☀ SÁNG',
  liquid: '💧 KÍNH LỎNG'
};

function applyHudUiTheme(mode, persist = false) {
  const valid = HUD_THEME_ORDER.includes(mode) ? mode : 'dark';
  config.uiTheme = valid;
  document.body.classList.remove('ui-dark', 'ui-light', 'ui-liquid');
  document.body.classList.add(`ui-${valid}`);
  if (btnHudUiTheme) btnHudUiTheme.textContent = HUD_THEME_LABELS[valid];
  if (selectHudUiTheme) selectHudUiTheme.value = valid;
  if (persist) {
    saveConfig(config);
    fetch('/api/config/prefs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ uiTheme: valid })
    }).catch(() => {});
  }
}

applyHudUiTheme(config.uiTheme, false);

// Sync saved theme from server config.json on startup
fetch('/api/config/prefs')
  .then((r) => r.json())
  .then((d) => {
    if (d?.ok && d.prefs?.uiTheme) applyHudUiTheme(d.prefs.uiTheme, false);
  })
  .catch(() => {});

btnHudUiTheme?.addEventListener('click', () => {
  const next = HUD_THEME_ORDER[(HUD_THEME_ORDER.indexOf(config.uiTheme) + 1) % HUD_THEME_ORDER.length];
  applyHudUiTheme(next, true);
  audio.playConfirm();
  el.lastActionLog.textContent = `UI APPEARANCE: ${HUD_THEME_LABELS[next]}`;
});

selectHudUiTheme?.addEventListener('change', () => {
  applyHudUiTheme(selectHudUiTheme.value, true);
  audio.playConfirm();
});

window.addEventListener('storage', (e) => {
  if (e.key !== STORAGE_KEY) return;
  const fresh = loadConfig();
  if (fresh.uiTheme) applyHudUiTheme(fresh.uiTheme, false);
});

// ============================================================================
// CONTACT FORM MODAL (ZALO & TELEGRAM)
// ============================================================================
const CONTACT_CFG_KEY = 'jarvis_contact_cfg_v1';
const CONTACT_DEFAULTS = {
  zaloPhone: '0918499779',
  telegramUsername: '',
  telegramBotToken: '',
  telegramChatId: ''
};

function loadContactCfg() {
  try {
    return { ...CONTACT_DEFAULTS, ...JSON.parse(localStorage.getItem(CONTACT_CFG_KEY) || '{}') };
  } catch {
    return { ...CONTACT_DEFAULTS };
  }
}

let contactCfg = loadContactCfg();

const btnContact = document.getElementById('btn-contact');
const contactModal = document.getElementById('contact-modal');
const btnCloseContact = document.getElementById('btn-close-contact');
const contactName = document.getElementById('contact-name');
const contactPhone = document.getElementById('contact-phone');
const contactTopic = document.getElementById('contact-topic');
const contactMessage = document.getElementById('contact-message');
const contactStatus = document.getElementById('contact-status');
const btnSendZalo = document.getElementById('btn-send-zalo');
const btnSendTelegram = document.getElementById('btn-send-telegram');
const cfgZaloPhone = document.getElementById('cfg-zalo-phone');
const cfgTeleUser = document.getElementById('cfg-tele-user');
const cfgTeleToken = document.getElementById('cfg-tele-token');
const cfgTeleChatId = document.getElementById('cfg-tele-chatid');
const btnSaveContactCfg = document.getElementById('btn-save-contact-cfg');

function setContactStatus(msg, isError = false) {
  if (!contactStatus) return;
  contactStatus.textContent = msg;
  contactStatus.classList.toggle('error', isError);
}

function openContactModal() {
  if (!contactModal) return;
  contactCfg = loadContactCfg();
  if (cfgZaloPhone) cfgZaloPhone.value = contactCfg.zaloPhone || '0918499779';
  if (cfgTeleUser) cfgTeleUser.value = contactCfg.telegramUsername || '';
  if (cfgTeleToken) cfgTeleToken.value = contactCfg.telegramBotToken || '';
  if (cfgTeleChatId) cfgTeleChatId.value = contactCfg.telegramChatId || '';
  setContactStatus('');
  contactModal.classList.remove('hidden');
  audio.playConfirm();
}

function closeContactModal() {
  contactModal?.classList.add('hidden');
}

function buildContactPayload() {
  const name = (contactName?.value || '').trim();
  const phone = (contactPhone?.value || '').trim();
  const topic = (contactTopic?.value || 'Liên hệ từ J.A.R.V.I.S. Web HUD').trim();
  const message = (contactMessage?.value || '').trim();

  if (!name || !phone || !message) {
    setContactStatus('⚠ Vui lòng nhập đầy đủ Họ tên, SĐT/Zalo/Telegram và Nội dung tin nhắn.', true);
    audio.playError();
    return null;
  }

  const time = new Date().toLocaleString('vi-VN');
  const formatted = [
    '🤖 [LIÊN HỆ TỪ J.A.R.V.I.S. / MRT SYSTEM WEB]',
    `👤 Họ tên: ${name}`,
    `📞 Liên hệ: ${phone}`,
    `📌 Chủ đề: ${topic}`,
    `💬 Nội dung: ${message}`,
    `🕒 Thời gian: ${time}`
  ].join('\n');

  return { name, phone, topic, message, formatted };
}

async function copyTextSilently(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  return false;
}

btnContact?.addEventListener('click', openContactModal);
btnCloseContact?.addEventListener('click', closeContactModal);
contactModal?.addEventListener('click', (e) => {
  if (e.target === contactModal) closeContactModal();
});

btnSaveContactCfg?.addEventListener('click', () => {
  contactCfg = {
    zaloPhone: (cfgZaloPhone?.value || '0918499779').trim().replace(/\s+/g, ''),
    telegramUsername: (cfgTeleUser?.value || '').trim().replace(/^@/, ''),
    telegramBotToken: (cfgTeleToken?.value || '').trim(),
    telegramChatId: (cfgTeleChatId?.value || '').trim()
  };
  localStorage.setItem(CONTACT_CFG_KEY, JSON.stringify(contactCfg));
  audio.playConfirm();
  setContactStatus('✓ Đã lưu cấu hình nhận tin Zalo / Telegram!');
});

btnSendZalo?.addEventListener('click', async () => {
  const payload = buildContactPayload();
  if (!payload) return;

  const zaloPhone = (contactCfg.zaloPhone || '0918499779').replace(/\D/g, '');
  const copied = await copyTextSilently(payload.formatted);
  window.open(`https://zalo.me/${zaloPhone}`, '_blank', 'noopener,noreferrer');
  audio.playConfirm();
  setContactStatus(
    copied
      ? `✓ Đã sao chép nội dung & mở Zalo (${zaloPhone})! Bạn chỉ cần nhấn Dán (Ctrl+V) và Gửi.`
      : `✓ Đã mở Zalo (${zaloPhone})! Hãy gửi tin nhắn trực tiếp cho Nguyễn Thanh.`
  );
  el.lastActionLog.textContent = `CONTACT_ZALO: ${zaloPhone}`;
});

btnSendTelegram?.addEventListener('click', async () => {
  const payload = buildContactPayload();
  if (!payload) return;

  const botToken = (contactCfg.telegramBotToken || '').trim();
  const chatId = (contactCfg.telegramChatId || '').trim();

  // Direct Telegram Bot API delivery if configured
  if (botToken && chatId) {
    btnSendTelegram.disabled = true;
    btnSendTelegram.textContent = '⏳ ĐANG GỬI...';
    setContactStatus('Đang gửi thông tin trực tiếp qua Telegram Bot...');
    try {
      const res = await fetch(`https://api.telegram.org/bot${encodeURIComponent(botToken)}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: payload.formatted
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.description || 'Không thể gửi qua Telegram Bot');
      }
      audio.playConfirm();
      setContactStatus('✓ Đã gửi thông tin trực tiếp về Telegram thành công! Chúng tôi sẽ phản hồi sớm nhất.');
      if (contactName) contactName.value = '';
      if (contactPhone) contactPhone.value = '';
      if (contactMessage) contactMessage.value = '';
      el.lastActionLog.textContent = 'CONTACT_TELEGRAM: SENT OK';
    } catch (err) {
      audio.playError();
      setContactStatus(`✖ Lỗi Telegram Bot: ${err.message}`, true);
    } finally {
      btnSendTelegram.disabled = false;
      btnSendTelegram.textContent = '✈️ GỬI QUA TELEGRAM';
    }
    return;
  }

  // Fallback: open Telegram chat directly with pre-filled text
  const copied = await copyTextSilently(payload.formatted);
  const rawPhone = (contactCfg.zaloPhone || '0918499779').replace(/\D/g, '');
  const intlPhone = rawPhone.startsWith('0') ? `+84${rawPhone.slice(1)}` : `+${rawPhone}`;
  const teleTarget = contactCfg.telegramUsername ? contactCfg.telegramUsername.replace(/^@/, '') : intlPhone;
  const teleUrl = `https://t.me/${encodeURIComponent(teleTarget)}?text=${encodeURIComponent(payload.formatted)}`;
  window.open(teleUrl, '_blank', 'noopener,noreferrer');
  audio.playConfirm();
  setContactStatus(
    copied
      ? `✓ Đã mở Telegram (${teleTarget}) kèm nội dung soạn sẵn & sao chép vào clipboard!`
      : `✓ Đã mở Telegram (${teleTarget}) kèm nội dung tin nhắn!`
  );
  el.lastActionLog.textContent = `CONTACT_TELEGRAM: ${teleTarget}`;
});
