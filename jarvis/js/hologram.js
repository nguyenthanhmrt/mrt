import * as THREE from 'three';

const THEME_PALETTES = {
  cyan: { primary: 0x00f0ff, secondary: 0x0077cc, css: '#00f0ff' },
  gold: { primary: 0xffc400, secondary: 0xff6b00, css: '#ffc400' },
  crimson: { primary: 0xff2a55, secondary: 0xff6e00, css: '#ff2a55' },
  emerald: { primary: 0x00ffa2, secondary: 0x00a86b, css: '#00ffa2' },
  violet: { primary: 0xb967ff, secondary: 0x5c24ff, css: '#b967ff' }
};

const SPEED_MAP = {
  slow: 0.45,
  normal: 1.0,
  fast: 2.0,
  hyper: 3.4
};

const STATE_MODIFIERS = {
  standby: { speed: 1.0, scale: 1.0, overrideColor: null },
  listening: { speed: 2.1, scale: 1.08, overrideColor: 0x66ffff },
  thinking: { speed: 3.0, scale: 0.97, overrideColor: 0xffb800 },
  speaking: { speed: 1.9, scale: 1.06, overrideColor: 0x00ffa2 },
  alert: { speed: 2.8, scale: 1.02, overrideColor: 0xff2a55 }
};

export const HOLO_MODES = [
  { id: 'cyber_brain', label: 'AI NEURAL BRAIN (AGE OF ULTRON)' },
  { id: 'stark_earth', label: 'STARK HOLOGRAM GLOBE' },
  { id: 'dna_helix', label: 'QUANTUM DNA HELIX' },
  { id: 'tesseract', label: '4D HYPERCUBE TESSERACT' },
  { id: 'torus_reactor', label: 'PLASMA TORUS REACTOR' },
  { id: 'arc_reactor', label: 'CLASSIC ARC REACTOR' }
];

export class JarvisHologram {
  constructor(canvas) {
    this.canvas = canvas;
    this.state = 'standby';
    this.theme = 'cyan';
    this.mode = 'cyber_brain';
    this.userSpeed = 1.0;

    this.audioLevel = 0;
    this.targetAudioLevel = 0;
    this.mouse = { x: 0, y: 0 };

    this.currentPrimary = new THREE.Color(THEME_PALETTES.cyan.primary);
    this.targetPrimary = new THREE.Color(THEME_PALETTES.cyan.primary);
    this.currentSecondary = new THREE.Color(THEME_PALETTES.cyan.secondary);
    this.targetSecondary = new THREE.Color(THEME_PALETTES.cyan.secondary);
    this.speedMultiplier = 1.0;
    this.targetSpeed = 1.0;
    this.coreScale = 1.0;
    this.targetScale = 1.0;

    this._initScene();
    this._initMaterials();
    this._buildOrbitalRings();
    this._buildParticles();
    this._buildGridFloor();
    this._buildModel(this.mode);
    this._bindEvents();

    this.clock = new THREE.Clock();
    this._animate();
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    this.camera.position.set(0, 0.2, 8.2);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    this.rootGroup = new THREE.Group();
    this.scene.add(this.rootGroup);

    this.coreGroup = new THREE.Group();
    this.rootGroup.add(this.coreGroup);
  }

  _initMaterials() {
    this.primaryWireMat = new THREE.MeshBasicMaterial({
      color: this.currentPrimary,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending
    });

    this.secondaryWireMat = new THREE.MeshBasicMaterial({
      color: this.currentSecondary,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending
    });

    this.solidGlowMat = new THREE.MeshBasicMaterial({
      color: this.currentPrimary,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending
    });

    this.linePrimaryMat = new THREE.LineBasicMaterial({
      color: this.currentPrimary,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending
    });

    this.lineSecondaryMat = new THREE.LineBasicMaterial({
      color: this.currentSecondary,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending
    });

    this.nodeMat = new THREE.PointsMaterial({
      color: this.currentPrimary,
      size: 0.085,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending
    });
  }

  _clearCoreGroup() {
    while (this.coreGroup.children.length > 0) {
      const obj = this.coreGroup.children[0];
      this.coreGroup.remove(obj);
      obj.traverse?.((child) => {
        if (child.geometry) child.geometry.dispose();
      });
    }
    this.deformMesh = null;
    this.deformBase = null;
    this.spinPrimary = [];
    this.spinSecondary = [];
  }

  _buildModel(mode) {
    this._clearCoreGroup();

    if (mode === 'cyber_brain') {
      // J.A.R.V.I.S. Age of Ultron 3D Neural Synapse Matrix
      const nodeCount = 135;
      const pts = [];
      const nodePositions = new Float32Array(nodeCount * 3);

      for (let i = 0; i < nodeCount; i++) {
        // Slightly elongated ovoid neural cluster
        const r = 0.55 + Math.pow(Math.random(), 0.55) * 1.15;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const x = r * Math.sin(phi) * Math.cos(theta) * 1.15;
        const y = r * Math.sin(phi) * Math.sin(theta) * 0.92;
        const z = r * Math.cos(phi) * 1.05;
        pts.push(new THREE.Vector3(x, y, z));
        nodePositions[i * 3] = x;
        nodePositions[i * 3 + 1] = y;
        nodePositions[i * 3 + 2] = z;
      }

      // Connect nearby neurons with glowing synaptic filaments
      const linePositions = [];
      for (let i = 0; i < nodeCount; i++) {
        let links = 0;
        for (let j = i + 1; j < nodeCount; j++) {
          const d = pts[i].distanceTo(pts[j]);
          if (d < 0.72 && links < 4) {
            linePositions.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
            links++;
          }
        }
      }

      const brainGroup = new THREE.Group();
      const nodeGeo = new THREE.BufferGeometry();
      nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
      brainGroup.add(new THREE.Points(nodeGeo, this.nodeMat));

      const synGeo = new THREE.BufferGeometry();
      synGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      brainGroup.add(new THREE.LineSegments(synGeo, this.linePrimaryMat));

      // Glowing inner neural core
      const nucleusGeo = new THREE.IcosahedronGeometry(0.46, 2);
      this.deformBase = nucleusGeo.attributes.position.array.slice();
      this.deformMesh = new THREE.Mesh(nucleusGeo, this.primaryWireMat);
      brainGroup.add(this.deformMesh);

      const heart = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 24), this.solidGlowMat);
      brainGroup.add(heart);

      // Outer synaptic containment shell
      const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.62, 1), this.secondaryWireMat);
      this.coreGroup.add(brainGroup, shell);
      this.spinPrimary.push(brainGroup);
      this.spinSecondary.push(shell);
    } else if (mode === 'stark_earth') {
      // 3D Stark Industries Holographic Planetary Globe
      const globeGroup = new THREE.Group();
      globeGroup.rotation.z = 0.25;

      const sphereGeo = new THREE.SphereGeometry(1.42, 26, 18);
      this.deformBase = sphereGeo.attributes.position.array.slice();
      this.deformMesh = new THREE.Mesh(sphereGeo, this.primaryWireMat);
      globeGroup.add(this.deformMesh);

      const innerCore = new THREE.Mesh(new THREE.SphereGeometry(0.85, 20, 14), this.solidGlowMat);
      globeGroup.add(innerCore);

      // Hotspots / beacons on globe surface
      const beaconPos = [];
      for (let i = 0; i < 90; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = 1.46;
        beaconPos.push(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi)
        );
      }
      const bGeo = new THREE.BufferGeometry();
      bGeo.setAttribute('position', new THREE.Float32BufferAttribute(beaconPos, 3));
      globeGroup.add(new THREE.Points(bGeo, this.nodeMat));

      // Orbiting satellites
      const satGroup = new THREE.Group();
      for (let i = 0; i < 3; i++) {
        const angle = (i / 3) * Math.PI * 2;
        const sat = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), this.primaryWireMat);
        sat.position.set(Math.cos(angle) * 2.0, Math.sin(angle) * 0.6, Math.sin(angle) * 2.0);
        satGroup.add(sat);
      }

      this.coreGroup.add(globeGroup, satGroup);
      this.spinPrimary.push(globeGroup);
      this.spinSecondary.push(satGroup);
    } else if (mode === 'dna_helix') {
      // 3D Quantum Double Helix DNA Strand
      const dnaGroup = new THREE.Group();
      const turns = 28;
      const height = 3.4;
      const radius = 0.85;
      const strandA = [];
      const strandB = [];
      const rungs = [];

      for (let i = 0; i < turns; i++) {
        const t = i / (turns - 1);
        const angle = t * Math.PI * 4.5;
        const y = (t - 0.5) * height;
        const ax = Math.cos(angle) * radius;
        const az = Math.sin(angle) * radius;
        const bx = Math.cos(angle + Math.PI) * radius;
        const bz = Math.sin(angle + Math.PI) * radius;

        strandA.push(ax, y, az);
        strandB.push(bx, y, bz);
        if (i % 2 === 0) {
          rungs.push(ax, y, az, bx, y, bz);
        }
      }

      const geoA = new THREE.BufferGeometry();
      geoA.setAttribute('position', new THREE.Float32BufferAttribute(strandA, 3));
      dnaGroup.add(new THREE.Line(geoA, this.linePrimaryMat));
      dnaGroup.add(new THREE.Points(geoA, this.nodeMat));

      const geoB = new THREE.BufferGeometry();
      geoB.setAttribute('position', new THREE.Float32BufferAttribute(strandB, 3));
      dnaGroup.add(new THREE.Line(geoB, this.linePrimaryMat));
      dnaGroup.add(new THREE.Points(geoB, this.nodeMat));

      const rungGeo = new THREE.BufferGeometry();
      rungGeo.setAttribute('position', new THREE.Float32BufferAttribute(rungs, 3));
      dnaGroup.add(new THREE.LineSegments(rungGeo, this.lineSecondaryMat));

      dnaGroup.rotation.z = 0.22;
      this.coreGroup.add(dnaGroup);
      this.spinPrimary.push(dnaGroup);
    } else if (mode === 'tesseract') {
      // 4D Hypercube Tesseract Projection
      const tessGroup = new THREE.Group();
      const innerSize = 0.95;
      const outerSize = 1.95;

      const innerBox = new THREE.Mesh(new THREE.BoxGeometry(innerSize, innerSize, innerSize, 3, 3, 3), this.primaryWireMat);
      this.deformBase = innerBox.geometry.attributes.position.array.slice();
      this.deformMesh = innerBox;

      const outerBox = new THREE.Mesh(new THREE.BoxGeometry(outerSize, outerSize, outerSize, 2, 2, 2), this.secondaryWireMat);

      // Connect 8 inner corners to 8 outer corners
      const hi = innerSize / 2;
      const ho = outerSize / 2;
      const diag = [];
      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          for (const sz of [-1, 1]) {
            diag.push(sx * hi, sy * hi, sz * hi, sx * ho, sy * ho, sz * ho);
          }
        }
      }
      const diagGeo = new THREE.BufferGeometry();
      diagGeo.setAttribute('position', new THREE.Float32BufferAttribute(diag, 3));
      const diagLines = new THREE.LineSegments(diagGeo, this.linePrimaryMat);

      const heart = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 0), this.solidGlowMat);
      tessGroup.add(innerBox, outerBox, diagLines, heart);
      this.coreGroup.add(tessGroup);
      this.spinPrimary.push(tessGroup);
    } else if (mode === 'torus_reactor') {
      // Plasma Torus Knot Energy Core
      const knotGeo = new THREE.TorusKnotGeometry(0.88, 0.26, 110, 18);
      this.deformBase = knotGeo.attributes.position.array.slice();
      this.deformMesh = new THREE.Mesh(knotGeo, this.primaryWireMat);

      const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.62, 1), this.secondaryWireMat);
      const nodes = new THREE.Points(shell.geometry, this.nodeMat);
      const heart = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 24), this.solidGlowMat);

      this.coreGroup.add(this.deformMesh, shell, nodes, heart);
      this.spinPrimary.push(this.deformMesh);
      this.spinSecondary.push(shell, nodes);
    } else {
      // Classic Arc Reactor Icosahedron
      const innerGeo = new THREE.IcosahedronGeometry(0.95, 3);
      this.deformBase = innerGeo.attributes.position.array.slice();
      this.deformMesh = new THREE.Mesh(innerGeo, this.primaryWireMat);

      const outerGeo = new THREE.IcosahedronGeometry(1.42, 1);
      const outerMesh = new THREE.Mesh(outerGeo, this.secondaryWireMat);
      const nodes = new THREE.Points(outerGeo, this.nodeMat);
      const heart = new THREE.Mesh(new THREE.SphereGeometry(0.5, 28, 28), this.solidGlowMat);

      this.coreGroup.add(this.deformMesh, outerMesh, nodes, heart);
      this.spinPrimary.push(this.deformMesh);
      this.spinSecondary.push(outerMesh, nodes);
    }
  }

  _createSegmentedRing(radius, segments, arcGapRatio, colorMat) {
    const group = new THREE.Group();
    const arcStep = (Math.PI * 2) / segments;
    const arcLen = arcStep * (1 - arcGapRatio);
    for (let i = 0; i < segments; i++) {
      const start = i * arcStep;
      const geo = new THREE.RingGeometry(radius - 0.025, radius + 0.025, 24, 1, start, arcLen);
      group.add(new THREE.Mesh(geo, colorMat));
    }
    return group;
  }

  _createTickRing(radius, tickCount, colorMat) {
    const positions = [];
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const len = i % 6 === 0 ? 0.16 : 0.07;
      positions.push(
        Math.cos(angle) * radius, Math.sin(angle) * radius, 0,
        Math.cos(angle) * (radius + len), Math.sin(angle) * (radius + len), 0
      );
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return new THREE.LineSegments(geo, colorMat);
  }

  _buildOrbitalRings() {
    this.ringsGroup = new THREE.Group();
    this.rootGroup.add(this.ringsGroup);

    this.ringPrimaryMat = new THREE.MeshBasicMaterial({
      color: this.currentPrimary,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending
    });

    this.ringSecondaryMat = new THREE.MeshBasicMaterial({
      color: this.currentSecondary,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending
    });

    this.ring1 = this._createSegmentedRing(1.92, 6, 0.28, this.ringPrimaryMat);
    this.ring1.rotation.x = Math.PI * 0.14;
    this.ringsGroup.add(this.ring1);

    this.ring2 = this._createTickRing(2.26, 72, this.linePrimaryMat);
    this.ring2.rotation.y = Math.PI * 0.15;
    this.ringsGroup.add(this.ring2);

    this.ring3 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.012, 12, 120), this.ringSecondaryMat);
    this.ring3.rotation.set(Math.PI * 0.35, Math.PI * 0.2, 0);
    this.ringsGroup.add(this.ring3);

    this.ring4 = this._createSegmentedRing(2.78, 12, 0.45, this.ringSecondaryMat);
    this.ring4.rotation.set(-Math.PI * 0.28, -Math.PI * 0.18, 0);
    this.ringsGroup.add(this.ring4);

    this.ring5 = this._createTickRing(3.12, 96, this.linePrimaryMat);
    this.ringsGroup.add(this.ring5);
  }

  _buildParticles() {
    const count = 700;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.1 + Math.random() * 3.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.particleMat = new THREE.PointsMaterial({
      color: this.currentPrimary,
      size: 0.036,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending
    });
    this.particles = new THREE.Points(geo, this.particleMat);
    this.rootGroup.add(this.particles);
  }

  _buildGridFloor() {
    const grid = new THREE.GridHelper(20, 26, 0x00f0ff, 0x003b55);
    grid.position.y = -3.3;
    grid.material.transparent = true;
    grid.material.opacity = 0.22;
    this.scene.add(grid);
    this.gridFloor = grid;
  }

  _bindEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('pointermove', (e) => {
      this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    });
  }

  _refreshTargets() {
    const themeCfg = THEME_PALETTES[this.theme] || THEME_PALETTES.cyan;
    const stateCfg = STATE_MODIFIERS[this.state] || STATE_MODIFIERS.standby;
    const boost = this.mode === 'torus_reactor' ? 1.55 : 1.0;

    this.targetPrimary.setHex(stateCfg.overrideColor || themeCfg.primary);
    this.targetSecondary.setHex(themeCfg.secondary);
    this.targetSpeed = stateCfg.speed * this.userSpeed * boost;
    this.targetScale = stateCfg.scale;
  }

  setState(newState) {
    this.state = newState;
    this._refreshTargets();
  }

  setTheme(themeName) {
    if (!THEME_PALETTES[themeName]) return;
    this.theme = themeName;
    document.documentElement.style.setProperty('--cyan', THEME_PALETTES[themeName].css);
    this._refreshTargets();
  }

  setMode(modeName) {
    // Support legacy aliases too
    const alias = {
      quantum_sphere: 'stark_earth',
      matrix_cube: 'tesseract',
      overload: 'torus_reactor'
    };
    const resolved = alias[modeName] || modeName;
    if (!HOLO_MODES.some((m) => m.id === resolved)) return;
    this.mode = resolved;
    this._buildModel(resolved);
    this._refreshTargets();
  }

  cycleMode() {
    const idx = HOLO_MODES.findIndex((m) => m.id === this.mode);
    const next = HOLO_MODES[(idx + 1) % HOLO_MODES.length];
    this.setMode(next.id);
    return next;
  }

  setSpeed(speedName) {
    if (SPEED_MAP[speedName]) {
      this.userSpeed = SPEED_MAP[speedName];
      this._refreshTargets();
    }
  }

  setAudioLevel(level) {
    this.targetAudioLevel = Math.max(0, Math.min(1, level));
  }

  _animate() {
    requestAnimationFrame(() => this._animate());

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;

    this.currentPrimary.lerp(this.targetPrimary, dt * 4.5);
    this.currentSecondary.lerp(this.targetSecondary, dt * 4.5);
    this.speedMultiplier += (this.targetSpeed - this.speedMultiplier) * dt * 4;
    this.coreScale += (this.targetScale - this.coreScale) * dt * 5;
    this.audioLevel += (this.targetAudioLevel - this.audioLevel) * dt * 12;

    this.primaryWireMat.color.copy(this.currentPrimary);
    this.secondaryWireMat.color.copy(this.currentSecondary);
    this.solidGlowMat.color.copy(this.currentPrimary);
    this.linePrimaryMat.color.copy(this.currentPrimary);
    this.lineSecondaryMat.color.copy(this.currentSecondary);
    this.nodeMat.color.copy(this.currentPrimary);
    this.ringPrimaryMat.color.copy(this.currentPrimary);
    this.ringSecondaryMat.color.copy(this.currentSecondary);
    this.particleMat.color.copy(this.currentPrimary);

    // Audio-reactive vertex displacement on active core mesh
    if (this.deformMesh && this.deformBase) {
      const posAttr = this.deformMesh.geometry.attributes.position;
      const base = this.deformBase;
      const amp = 0.035 + this.audioLevel * 0.22;
      for (let i = 0; i < posAttr.count; i++) {
        const ix = i * 3;
        const bx = base[ix];
        const by = base[ix + 1];
        const bz = base[ix + 2];
        const wave = Math.sin(bx * 3.2 + t * 3.0) * Math.cos(by * 3.2 - t * 2.5) * Math.sin(bz * 3.2 + t * 2.0);
        const factor = 1 + wave * amp;
        posAttr.array[ix] = bx * factor;
        posAttr.array[ix + 1] = by * factor;
        posAttr.array[ix + 2] = bz * factor;
      }
      posAttr.needsUpdate = true;
    }

    const pulse = this.coreScale + Math.sin(t * 2.4) * 0.02 + this.audioLevel * 0.16;
    this.coreGroup.scale.setScalar(pulse);
    this.solidGlowMat.opacity = 0.2 + this.audioLevel * 0.35;

    const spd = dt * this.speedMultiplier;
    for (const obj of this.spinPrimary) {
      obj.rotation.y += spd * 0.42;
      if (this.mode !== 'dna_helix' && this.mode !== 'stark_earth') {
        obj.rotation.x += spd * 0.18;
      }
    }
    for (const obj of this.spinSecondary) {
      obj.rotation.y -= spd * 0.26;
      obj.rotation.z += spd * 0.14;
    }

    this.ring1.rotation.z += spd * 0.5;
    this.ring2.rotation.z -= spd * 0.22;
    this.ring3.rotation.x += spd * 0.3;
    this.ring3.rotation.y += spd * 0.38;
    this.ring4.rotation.z -= spd * 0.44;
    this.ring4.rotation.x += spd * 0.14;
    this.ring5.rotation.z += spd * 0.11;

    this.particles.rotation.y += spd * 0.08;
    this.particles.rotation.x = Math.sin(t * 0.2) * 0.12;

    this.rootGroup.rotation.y += (this.mouse.x * 0.24 - this.rootGroup.rotation.y) * dt * 3;
    this.rootGroup.rotation.x += (-this.mouse.y * 0.16 - this.rootGroup.rotation.x) * dt * 3;

    this.renderer.render(this.scene, this.camera);
  }
}
