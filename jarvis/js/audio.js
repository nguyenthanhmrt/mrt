export class JarvisAudioEngine {
  constructor({ visualizerCanvas, onAudioLevel, onTranscript, onSpeechEnd, onListenStateChange, onError }) {
    this.canvas = visualizerCanvas;
    this.ctx = visualizerCanvas.getContext('2d');
    this.onAudioLevel = onAudioLevel || (() => {});
    this.onTranscript = onTranscript || (() => {});
    this.onSpeechEnd = onSpeechEnd || (() => {});
    this.onListenStateChange = onListenStateChange || (() => {});
    this.onError = onError || (() => {});

    this.audioCtx = null;
    this.analyser = null;
    this.micStream = null;
    this.freqData = null;

    this.sfxEnabled = true;
    this.ttsEnabled = true;
    this.useWindowsSapi = false;
    this.lang = 'vi-VN';
    this.selectedVoiceURI = '';
    this.speechRate = 1.04;
    this.speechPitch = 0.96;
    this.wakeMode = false;

    this.isListening = false;
    this.isSpeaking = false;
    this.recognition = null;
    this.wakeRecognition = null;

    this._initVisualizerLoop();
  }

  _ensureAudioCtx() {
    if (!this.audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.audioCtx = new AC();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  // Synthesized Stark Industries HUD SFX
  _tone(freq, duration, type = 'sine', gainVal = 0.08, delay = 0) {
    if (!this.sfxEnabled) return;
    const ac = this._ensureAudioCtx();
    if (!ac) return;
    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playBoot() {
    this._tone(260, 0.22, 'sine', 0.06, 0);
    this._tone(520, 0.24, 'triangle', 0.05, 0.08);
    this._tone(780, 0.35, 'sine', 0.06, 0.16);
  }

  playListenStart() {
    this._tone(620, 0.09, 'sine', 0.07, 0);
    this._tone(960, 0.14, 'sine', 0.07, 0.07);
  }

  playConfirm() {
    this._tone(880, 0.08, 'triangle', 0.05, 0);
    this._tone(1180, 0.11, 'sine', 0.05, 0.06);
  }

  playError() {
    this._tone(220, 0.14, 'sawtooth', 0.05, 0);
    this._tone(175, 0.18, 'sawtooth', 0.05, 0.12);
  }

  async _startMicAnalyser() {
    try {
      const ac = this._ensureAudioCtx();
      if (!ac || !navigator.mediaDevices?.getUserMedia) return;
      if (!this.micStream) {
        this.micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      }
      const source = ac.createMediaStreamSource(this.micStream);
      this.analyser = ac.createAnalyser();
      this.analyser.fftSize = 128;
      source.connect(this.analyser);
      this.freqData = new Uint8Array(this.analyser.frequencyBinCount);
    } catch {
      // Mic visualizer optional; SpeechRecognition may still work
    }
  }

  _stopMicAnalyser() {
    if (this.micStream) {
      this.micStream.getTracks().forEach((t) => t.stop());
      this.micStream = null;
    }
    this.analyser = null;
  }

  _initVisualizerLoop() {
    const draw = () => {
      requestAnimationFrame(draw);
      const { width, height } = this.canvas;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, width, height);

      const bars = 40;
      const barWidth = (width - (bars - 1) * 3) / bars;
      const midY = height / 2;
      let energy = 0;

      const t = performance.now() * 0.006;

      for (let i = 0; i < bars; i++) {
        let val = 0.06;
        if (this.isListening && this.analyser && this.freqData) {
          this.analyser.getByteFrequencyData(this.freqData);
          const idx = Math.floor((i / bars) * (this.freqData.length * 0.7));
          val = Math.max(0.08, this.freqData[idx] / 255);
        } else if (this.isSpeaking) {
          const wave = Math.abs(Math.sin(t * 2.2 + i * 0.45) * Math.cos(t * 1.3 - i * 0.22));
          const centerBias = 1 - Math.abs((i - bars / 2) / (bars / 2)) * 0.55;
          val = 0.14 + wave * 0.78 * centerBias;
        } else {
          // Gentle idle Stark standby heartbeat
          const centerBias = 1 - Math.abs((i - bars / 2) / (bars / 2)) * 0.7;
          val = 0.06 + (Math.sin(t + i * 0.35) * 0.5 + 0.5) * 0.12 * centerBias;
        }

        energy += val;
        const barH = Math.max(3, val * (height - 8));
        const x = i * (barWidth + 3);
        const y = midY - barH / 2;

        ctx.fillStyle = this.isSpeaking
          ? 'rgba(0, 255, 162, 0.85)'
          : this.isListening
          ? 'rgba(102, 255, 255, 0.92)'
          : 'rgba(0, 240, 255, 0.42)';
        ctx.fillRect(x, y, barWidth, barH);
      }

      const avgEnergy = energy / bars;
      this.onAudioLevel(this.isListening || this.isSpeaking ? avgEnergy : avgEnergy * 0.35);
    };
    draw();
  }

  // ==========================================================================
  // SPEECH RECOGNITION
  // ==========================================================================
  isSpeechSupported() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  async startListening() {
    if (!this.isSpeechSupported()) {
      this.onError('Trình duyệt không hỗ trợ Web Speech API. Hãy mở bằng Microsoft Edge hoặc Google Chrome.');
      return;
    }
    if (this.isListening) {
      this.stopListening();
      return;
    }

    this.stopSpeaking();
    this._stopWakeWord();

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = this.lang;
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;

    this.recognition = rec;
    this.isListening = true;
    this.onListenStateChange(true);
    this.playListenStart();
    await this._startMicAnalyser();

    let finalTranscript = '';
    let okTriggered = false;

    rec.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        if (res.isFinal) {
          finalTranscript += res[0].transcript;
        } else {
          interim += res[0].transcript;
        }
      }
      const combined = (finalTranscript + ' ' + interim).trim();
      this.onTranscript(combined, Boolean(finalTranscript));

      // If user says "OK" / "Okay" / "Ô kê" / "Xong" at the end -> immediately execute like pressing Enter!
      const okMatch = combined.match(/^(.+?)\s+(ok|okay|ô kê|ôkê|xong|thực thi)\.?$/i);
      if (okMatch && okMatch[1].trim().length > 1 && !okTriggered) {
        okTriggered = true;
        finalTranscript = okMatch[1].trim();
        this.playConfirm();
        try { rec.stop(); } catch {}
      }
    };

    rec.onerror = (event) => {
      if (event.error !== 'no-speech' && event.error !== 'aborted') {
        this.onError(`Lỗi nhận diện giọng nói: ${event.error}`);
      }
    };

    rec.onend = () => {
      this.isListening = false;
      this._stopMicAnalyser();
      this.onListenStateChange(false);
      if (finalTranscript.trim()) {
        this.onSpeechEnd(finalTranscript.trim());
      }
      if (this.wakeMode) {
        setTimeout(() => this._startWakeWord(), 500);
      }
    };

    try {
      rec.start();
    } catch (err) {
      this.isListening = false;
      this.onListenStateChange(false);
      this.onError(err.message);
    }
  }

  stopListening() {
    if (this.recognition) {
      try { this.recognition.stop(); } catch {}
    }
    this.isListening = false;
    this._stopMicAnalyser();
    this.onListenStateChange(false);
  }

  // Wake-word ("Jarvis") continuous background listener
  setWakeMode(enabled) {
    this.wakeMode = enabled;
    if (enabled) {
      this._startWakeWord();
    } else {
      this._stopWakeWord();
    }
  }

  _startWakeWord() {
    if (!this.wakeMode || !this.isSpeechSupported() || this.isListening || this.isSpeaking) return;
    this._stopWakeWord();

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = this.lang;
    rec.continuous = true;
    rec.interimResults = true;
    this.wakeRecognition = rec;

    rec.onresult = (event) => {
      const latest = event.results[event.results.length - 1];
      const text = (latest?.[0]?.transcript || '').toLowerCase();
      if (/(jarvis|javis|gia vit|giá vít|tra vit|trợ lý)/.test(text)) {
        this._stopWakeWord();
        // If user already spoke a command after "jarvis", execute directly if final
        const cleaned = text.replace(/.*(jarvis|javis|gia vit|giá vít|trợ lý)\s*/i, '').trim();
        if (latest.isFinal && cleaned.length > 3) {
          this.playConfirm();
          this.onSpeechEnd(cleaned);
        } else {
          this.startListening();
        }
      }
    };

    rec.onend = () => {
      if (this.wakeMode && !this.isListening && !this.isSpeaking) {
        setTimeout(() => this._startWakeWord(), 800);
      }
    };

    try {
      rec.start();
    } catch {
      // Ignore start race conditions
    }
  }

  _stopWakeWord() {
    if (this.wakeRecognition) {
      try {
        this.wakeRecognition.onend = null;
        this.wakeRecognition.abort();
      } catch {}
      this.wakeRecognition = null;
    }
  }

  // ==========================================================================
  // TEXT-TO-SPEECH (TTS)
  // ==========================================================================
  getVoices() {
    return window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  }

  stopSpeaking() {
    if (this._activeAudio) {
      try {
        this._activeAudio.pause();
        this._activeAudio.src = '';
      } catch {}
      this._activeAudio = null;
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
  }

  async speak(text, onStateChange = () => {}) {
    if (!this.ttsEnabled || !text) return;
    this.stopSpeaking();
    this._stopWakeWord();

    const cleanText = String(text).replace(/[*_`#]/g, '').trim();
    if (!cleanText) return;

    this.isSpeaking = true;
    onStateChange(true);

    if (this.useWindowsSapi) {
      try {
        await fetch('/api/tts/windows', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: cleanText, rate: this.speechRate })
        });
      } catch {
        // Ignore SAPI errors
      } finally {
        this.isSpeaking = false;
        onStateChange(false);
        if (this.wakeMode) setTimeout(() => this._startWakeWord(), 400);
      }
      return;
    }

    // Use Cloud Vietnamese/English TTS when selected or when Vietnamese has no local voice
    const useCloud = !this.selectedVoiceURI || this.selectedVoiceURI.startsWith('cloud:');
    if (useCloud && this.lang.startsWith('vi')) {
      try {
        const res = await fetch('/api/tts/speak', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: cleanText, voice: 'gemini-mientay-nu', lang: this.lang, rate: this.speechRate })
        });
        const ctype = res.headers.get('content-type') || '';
        if (res.ok && ctype.includes('audio')) {
          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          return await new Promise((resolve) => {
            const audioEl = new Audio(url);
            audioEl.playbackRate = Math.max(0.7, Math.min(1.5, this.speechRate));
            this._activeAudio = audioEl;
            const finish = () => {
              URL.revokeObjectURL(url);
              this._activeAudio = null;
              this.isSpeaking = false;
              onStateChange(false);
              if (this.wakeMode) setTimeout(() => this._startWakeWord(), 400);
              resolve();
            };
            audioEl.onended = finish;
            audioEl.onerror = finish;
            audioEl.play().catch(finish);
          });
        }
      } catch {}
    }

    if (!window.speechSynthesis) {
      this.isSpeaking = false;
      onStateChange(false);
      return;
    }

    return new Promise((resolve) => {
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = this.lang;
      utter.rate = this.speechRate;
      utter.pitch = this.speechPitch;

      const voices = this.getVoices();
      let chosen = null;
      if (this.selectedVoiceURI) {
        chosen = voices.find((v) => v.voiceURI === this.selectedVoiceURI);
      }
      if (!chosen) {
        const langPrefix = this.lang.slice(0, 2).toLowerCase();
        chosen =
          voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix) && /natural|online|google|microsoft/i.test(v.name)) ||
          voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
      }
      if (chosen) utter.voice = chosen;

      utter.onend = () => {
        this.isSpeaking = false;
        onStateChange(false);
        if (this.wakeMode) setTimeout(() => this._startWakeWord(), 400);
        resolve();
      };
      utter.onerror = () => {
        this.isSpeaking = false;
        onStateChange(false);
        if (this.wakeMode) setTimeout(() => this._startWakeWord(), 400);
        resolve();
      };

      window.speechSynthesis.speak(utter);
    });
  }
}
