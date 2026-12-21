import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ATOM_COLORS } from '../data/chemistryData.js';

// ============================================================================
// PROCEDURAL HIGH-DETAIL TEXTURES (Zero external assets needed)
// ============================================================================
function createFlameTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 68, 2, 64, 64, 60);
  g.addColorStop(0.0, 'rgba(255,255,255,1.0)');
  g.addColorStop(0.28, 'rgba(255,248,230,0.85)');
  g.addColorStop(0.6, 'rgba(255,220,180,0.32)');
  g.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createWispySmokeTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  // Layered off-center soft puffs so smoke looks organic & curling
  const puffs = [
    [64, 64, 44, 0.45],
    [48, 56, 32, 0.35],
    [80, 60, 30, 0.32],
    [58, 78, 30, 0.28],
    [72, 46, 26, 0.26]
  ];
  for (const [x, y, r, a] of puffs) {
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(0.55, `rgba(240,248,255,${a * 0.45})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createBeakerScaleTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 512);

  // Crisp white ceramic silkscreen markings on front of beaker
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.78)';
  ctx.fillStyle = 'rgba(241, 245, 249, 0.82)';
  ctx.lineWidth = 3;
  ctx.font = 'bold 20px ui-monospace, SFMono-Regular, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  const cx = 512;
  // Vertical spine
  ctx.beginPath();
  ctx.moveTo(cx - 26, 95);
  ctx.lineTo(cx - 26, 425);
  ctx.stroke();

  const marks = [
    { y: 115, label: '250 mL', major: true },
    { y: 152, label: '', major: false },
    { y: 188, label: '200', major: true },
    { y: 225, label: '', major: false },
    { y: 262, label: '150', major: true },
    { y: 298, label: '', major: false },
    { y: 335, label: '100', major: true },
    { y: 372, label: '', major: false },
    { y: 408, label: '50', major: true }
  ];
  marks.forEach(m => {
    ctx.beginPath();
    ctx.moveTo(cx - 26, m.y);
    ctx.lineTo(cx + (m.major ? 18 : 2), m.y);
    ctx.stroke();
    if (m.label) ctx.fillText(m.label, cx + 26, m.y);
  });

  ctx.font = '600 16px sans-serif';
  ctx.fillStyle = 'rgba(226, 232, 240, 0.62)';
  ctx.fillText('BOROSILICATE 3.3', cx - 64, 456);

  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createBenchTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#111722';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const v = 22 + Math.floor(Math.random() * 26);
    ctx.fillStyle = `rgba(${v},${v + 5},${v + 12},0.32)`;
    ctx.fillRect(x, y, 2, 2);
  }
  // Subtle lab bench tile seam for spatial depth
  ctx.strokeStyle = 'rgba(255,255,255,0.025)';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  return tex;
}

function createCoasterTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const cx = 256, cy = 256;
  const g = ctx.createRadialGradient(cx, cy, 18, cx, cy, 250);
  g.addColorStop(0.0, '#1a2333');
  g.addColorStop(0.62, '#222d40');
  g.addColorStop(0.92, '#182130');
  g.addColorStop(1.0, '#2a374f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  // Subtle concentric ceramic rings
  ctx.strokeStyle = 'rgba(255,255,255,0.045)';
  ctx.lineWidth = 1.5;
  for (let r = 80; r <= 230; r += 30) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createSoftGlowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 6, 128, 128, 124);
  g.addColorStop(0.0, 'rgba(255,255,255,0.55)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.22)');
  g.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createGlassSheenTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 256);
  // Studio softbox vertical reflection streaks on curved glass
  const g1 = ctx.createLinearGradient(70, 0, 140, 0);
  g1.addColorStop(0, 'rgba(255,255,255,0)');
  g1.addColorStop(0.45, 'rgba(255,255,255,0.26)');
  g1.addColorStop(0.7, 'rgba(255,255,255,0.06)');
  g1.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g1;
  ctx.fillRect(70, 8, 70, 240);

  const g2 = ctx.createLinearGradient(355, 0, 400, 0);
  g2.addColorStop(0, 'rgba(186,230,253,0)');
  g2.addColorStop(0.5, 'rgba(186,230,253,0.18)');
  g2.addColorStop(1, 'rgba(186,230,253,0)');
  ctx.fillStyle = g2;
  ctx.fillRect(355, 16, 45, 224);

  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createAtomLabelTexture(text, bgHex) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
  ctx.beginPath();
  ctx.roundRect(22, 34, 84, 60, 18);
  ctx.fill();
  ctx.strokeStyle = bgHex || '#38bdf8';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 38px ui-monospace, SFMono-Regular, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text.slice(0, 3), 64, 65);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

// ============================================================================
// MAIN THREE.JS REALISTIC CHEMISTRY LAB ENGINE
// ============================================================================
export class ChemistryLab3D {
  constructor(container) {
    this.container = container;
    this.mode = 'macro'; // 'macro' | 'micro'
    this.rx = null;
    this.elapsed = 0;
    this.updaters = [];

    const w = container.clientWidth || 760;
    const h = container.clientHeight || 440;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x090e18);
    this.scene.fog = new THREE.FogExp2(0x090e18, 0.036);

    this.camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
    this.camera.position.set(0, 2.85, 6.2);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(w, h);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(this.renderer.domElement);

    // Photorealistic studio reflections for borosilicate glass & metals
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.target.set(0, 1.32, 0);
    this.controls.minDistance = 2.6;
    this.controls.maxDistance = 11.0;
    this.controls.maxPolarAngle = Math.PI * 0.485;

    // 3-Point Studio Lab Lighting
    this.scene.add(new THREE.AmbientLight(0x94a3b8, 0.36));

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.35);
    keyLight.position.set(4.5, 8.2, 5.0);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.bias = -0.0004;
    this.scene.add(keyLight);

    // Crisp rim light to carve borosilicate glass silhouettes
    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 1.45);
    rimLight.position.set(-5.2, 4.4, -4.2);
    this.scene.add(rimLight);

    // Soft under-fill bounce light
    const fillLight = new THREE.DirectionalLight(0xe2e8f0, 0.55);
    fillLight.position.set(-2.5, 2.2, 4.5);
    this.scene.add(fillLight);

    // Dynamic reaction point light (illuminates beaker & bench with real fire/flash!)
    this.rxLight = new THREE.PointLight(0xffffff, 0, 12, 1.5);
    this.rxLight.position.set(0, 1.5, 0);
    this.scene.add(this.rxLight);

    // Shared procedural textures
    this.flameTex = createFlameTexture();
    this.smokeTex = createWispySmokeTexture();
    this.beakerScaleTex = createBeakerScaleTexture();
    this.glassSheenTex = createGlassSheenTexture();
    this.softGlowTex = createSoftGlowTexture();
    this.isLightTheme = false;

    // Clean Lab Bench Environment (NO cluttering background bottles!)
    this.envGroup = new THREE.Group();
    this._buildLabEnvironment();
    this.scene.add(this.envGroup);

    // Dynamic Reaction Stage
    this.stageGroup = new THREE.Group();
    this.scene.add(this.stageGroup);

    this._onResize = () => {
      const nw = this.container.clientWidth;
      const nh = this.container.clientHeight;
      if (!nw || !nh) return;
      this.camera.aspect = nw / nh;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', this._onResize);
  }

  _buildLabEnvironment() {
    // Matte epoxy resin laboratory benchtop
    this.benchMat = new THREE.MeshStandardMaterial({
      map: createBenchTexture(),
      roughness: 0.34,
      metalness: 0.06
    });
    const bench = new THREE.Mesh(new THREE.BoxGeometry(28, 0.6, 18), this.benchMat);
    bench.position.set(0, -0.3, 0);
    bench.receiveShadow = true;
    this.envGroup.add(bench);

    // Clean beveled ceramic heat-resistant mat directly under apparatus
    this.coasterMat = new THREE.MeshStandardMaterial({
      map: createCoasterTexture(),
      color: 0xffffff,
      roughness: 0.56,
      metalness: 0.1
    });
    const coaster = new THREE.Mesh(new THREE.CylinderGeometry(1.92, 2.02, 0.068, 64), this.coasterMat);
    coaster.position.set(0, 0.034, 0);
    coaster.receiveShadow = true;
    this.envGroup.add(coaster);

    // Soft ambient contact glow/caustic ring on coaster (matches liquid/reaction color)
    this.causticMat = new THREE.MeshBasicMaterial({
      map: this.softGlowTex,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const caustic = new THREE.Mesh(new THREE.PlaneGeometry(3.15, 3.15), this.causticMat);
    caustic.rotation.x = -Math.PI / 2;
    caustic.position.y = 0.071;
    this.envGroup.add(caustic);

    // Subtle metallic trim ring on coaster
    const trim = new THREE.Mesh(
      new THREE.TorusGeometry(1.91, 0.015, 12, 64),
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.85, roughness: 0.24 })
    );
    trim.rotation.x = Math.PI / 2;
    trim.position.y = 0.069;
    this.envGroup.add(trim);
  }

  _clearStage() {
    this.updaters = [];
    this.rxLight.intensity = 0;
    while (this.stageGroup.children.length > 0) {
      const obj = this.stageGroup.children[0];
      this.stageGroup.remove(obj);
      obj.traverse(child => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          if (Array.isArray(child.material)) child.material.forEach(m => m.dispose());
          else child.material.dispose();
        }
      });
    }
  }

  // High-detail Lathe-spun Borosilicate Glass Beaker with real wall thickness & printed mL scale
  _createBeaker(radius = 1.16, height = 2.42) {
    const group = new THREE.Group();
    const t = 0.048; // real glass wall thickness
    const yBase = 0.078; // cleanly above coaster top (0.068) -> zero z-fighting!

    // Lathe profile: center bottom -> rounded outer bottom -> outer wall -> rolled lip -> inner wall -> inner floor -> center
    const pts = [
      new THREE.Vector2(0.001, yBase),
      new THREE.Vector2(radius - 0.1, yBase),
      new THREE.Vector2(radius - 0.02, yBase + 0.03),
      new THREE.Vector2(radius, yBase + 0.1),
      new THREE.Vector2(radius, yBase + height - 0.06),
      new THREE.Vector2(radius + 0.045, yBase + height),
      new THREE.Vector2(radius + 0.01, yBase + height + 0.03),
      new THREE.Vector2(radius - t, yBase + height - 0.02),
      new THREE.Vector2(radius - t, yBase + 0.12),
      new THREE.Vector2(radius - t - 0.06, yBase + 0.075),
      new THREE.Vector2(0.001, yBase + 0.072)
    ];

    const latheGeo = new THREE.LatheGeometry(pts, 64);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6f4ff,
      transparent: true,
      opacity: 0.22,
      roughness: 0.05,
      metalness: 0.1,
      ior: 1.48,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      envMapIntensity: 1.8,
      depthWrite: false,
      side: THREE.FrontSide
    });
    const glassMesh = new THREE.Mesh(latheGeo, glassMat);
    glassMesh.renderOrder = 4;
    group.add(glassMesh);

    // Crisp rim specular ring at beaker lip for studio glassware polish
    const lipRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius + 0.02, 0.016, 10, 56),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xbae6fd,
        emissiveIntensity: 0.2,
        transparent: true,
        opacity: 0.52,
        roughness: 0.08,
        metalness: 0.35
      })
    );
    lipRing.rotation.x = Math.PI / 2;
    lipRing.position.y = yBase + height + 0.018;
    lipRing.renderOrder = 5;
    group.add(lipRing);

    // Soft studio softbox vertical reflection streaks on outer glass (zero render-pass cost)
    const sheenMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(radius + 0.008, radius + 0.008, height * 0.9, 40, 1, true),
      new THREE.MeshBasicMaterial({
        map: this.glassSheenTex,
        transparent: true,
        opacity: this.isLightTheme ? 0.42 : 0.72,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    sheenMesh.position.y = yBase + height * 0.5;
    sheenMesh.renderOrder = 6;
    group.add(sheenMesh);

    // Subtle silkscreen volumetric graduation scale wrapped cleanly on outer wall
    this.scaleMat = new THREE.MeshBasicMaterial({
      map: this.beakerScaleTex,
      color: this.isLightTheme ? 0x334155 : 0xf1f5f9,
      transparent: true,
      opacity: this.isLightTheme ? 0.72 : 0.85,
      depthWrite: false
    });
    const scaleMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(radius + 0.004, radius + 0.004, height * 0.84, 48, 1, true),
      this.scaleMat
    );
    scaleMesh.position.y = yBase + height * 0.5;
    scaleMesh.rotation.y = Math.PI;
    scaleMesh.renderOrder = 5;
    group.add(scaleMesh);

    return group;
  }

  // Realistic liquid volume + glossy curved meniscus ring (clearly visible from ALL 360° angles)
  _createLiquid(radius = 1.095, height = 1.44, color = 0x38bdf8, opacity = 0.72) {
    const group = new THREE.Group();
    const yBottom = 0.162; // cleanly above inner glass floor (0.15)
    const finalOpacity = Math.max(0.55, Math.min(0.92, opacity + 0.24));

    const mat = new THREE.MeshPhysicalMaterial({
      color,
      emissive: new THREE.Color(color),
      emissiveIntensity: 0.18,
      transparent: true,
      opacity: finalOpacity,
      roughness: 0.12,
      metalness: 0.02,
      ior: 1.333,
      clearcoat: 0.9,
      clearcoatRoughness: 0.05,
      side: THREE.DoubleSide,
      depthWrite: true
    });

    const body = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 48), mat);
    body.position.y = yBottom + height / 2;
    body.renderOrder = 1;
    group.add(body);

    // Bright translucent meniscus ring where liquid clings to glass
    const menMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.45),
      transparent: true,
      opacity: 0.65,
      roughness: 0.06,
      clearcoat: 1.0,
      depthWrite: false
    });
    const meniscus = new THREE.Mesh(new THREE.TorusGeometry(radius - 0.01, 0.02, 12, 56), menMat);
    meniscus.rotation.x = Math.PI / 2;
    meniscus.position.y = yBottom + height;
    meniscus.renderOrder = 2;
    group.add(meniscus);

    const setLiquidColor = (c, op) => {
      mat.color.copy(c);
      mat.emissive.copy(c);
      menMat.color.copy(c).lerp(new THREE.Color(0xffffff), 0.45);
      if (this.causticMat) this.causticMat.color.copy(c);
      if (typeof op === 'number') {
        mat.opacity = Math.max(0.55, Math.min(0.94, op + 0.24));
      }
    };
    if (this.causticMat) this.causticMat.color.setHex(color);

    return { group, mesh: body, meniscus, mat, menMat, setLiquidColor, baseHeight: height, yBottom, surfaceY: yBottom + height };
  }

  // Realistic Glass Laboratory Pipette (crisp lightweight glass, zero transmission pass cost)
  _createPipette(x = -0.22, tipY = 2.75) {
    const g = new THREE.Group();
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf1f5f9, transparent: true, opacity: 0.34, roughness: 0.06, metalness: 0.08, clearcoat: 1.0, envMapIntensity: 1.8
    });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.0, 20), glassMat);
    stem.position.y = 0.85;
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.018, 0.38, 16), glassMat);
    tip.position.y = 0.18;
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 20, 16),
      new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.72 })
    );
    bulb.scale.set(1, 1.45, 1);
    bulb.position.y = 1.48;
    g.add(stem, tip, bulb);
    g.position.set(x, tipY, 0);
    return g;
  }

  // Detailed Glass Laboratory Thermometer with rising mercury column (fast lightweight glass)
  _createThermometer(x = 0.56, yBase = 0.34) {
    const g = new THREE.Group();
    const tubeMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc, transparent: true, opacity: 0.28, roughness: 0.06, metalness: 0.08, clearcoat: 1.0, envMapIntensity: 1.9, depthWrite: false
    });
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 2.8, 20), tubeMat);
    tube.position.y = 1.44;
    tube.renderOrder = 3;
    g.add(tube);

    // White backing strip inside thermometer for crisp readability
    const backing = new THREE.Mesh(
      new THREE.BoxGeometry(0.042, 2.35, 0.008),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.4 })
    );
    backing.position.set(0, 1.45, -0.022);
    g.add(backing);

    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.105, 24, 24),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0x7f1d1d, emissiveIntensity: 0.35, roughness: 0.15 })
    );
    bulb.position.y = 0.08;
    g.add(bulb);

    const mercury = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 1.0, 14),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xb91c1c, emissiveIntensity: 0.45, roughness: 0.15 })
    );
    mercury.position.set(0, 0.65, 0.008);
    g.add(mercury);

    g.position.set(x, yBase, 0.14);
    g.rotation.z = -0.15;
    return { group: g, mercury };
  }

  _spawnParticles(count, colorHex, size, { additive = true, smoke = false, opacity = 0.88 } = {}) {
    const positions = new Float32Array(count * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: colorHex,
      size,
      map: smoke ? this.smokeTex : this.flameTex,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending
    });
    const points = new THREE.Points(geo, mat);
    points.renderOrder = 6;
    this.stageGroup.add(points);
    return { points, positions, mat };
  }

  setTheme(isLight) {
    this.isLightTheme = isLight;
    const bgHex = isLight ? 0xe2e8f0 : 0x090e18;
    this.scene.background.setHex(bgHex);
    if (this.scene.fog) this.scene.fog.color.setHex(bgHex);
    if (this.benchMat) {
      this.benchMat.color.setHex(isLight ? 0xcbd5e1 : 0xffffff);
    }
    if (this.coasterMat) {
      this.coasterMat.color.setHex(isLight ? 0xcbd5e1 : 0xffffff);
    }
    if (this.scaleMat) {
      this.scaleMat.color.setHex(isLight ? 0x334155 : 0xf1f5f9);
      this.scaleMat.opacity = isLight ? 0.72 : 0.85;
    }
    if (this.causticMat) {
      this.causticMat.opacity = isLight ? 0.12 : 0.22;
    }
  }

  setMode(mode) {
    this.mode = mode;
    if (this.rx) this.setReaction(this.rx);
  }

  replay() {
    this.elapsed = 0;
    if (this.rx) this.setReaction(this.rx);
  }

  setReaction(rx) {
    this.rx = rx;
    this.elapsed = 0;
    this._clearStage();

    if (this.mode === 'micro') {
      this.envGroup.visible = false;
      this.controls.target.set(0, 0.2, 0);
      this.camera.position.set(0, 1.35, 7.0);
      this._buildMicroScene(rx);
    } else {
      this.envGroup.visible = true;
      this.controls.target.set(0, 1.32, 0);
      this._buildMacroScene(rx);
    }
  }

  // =========================================================================
  // HIGH-DETAIL REALISTIC 3D MACROSCOPIC LAB REACTIONS
  // =========================================================================
  _buildMacroScene(rx) {
    const anim = rx.anim;

    if (anim === 'salt_crystal' || anim === 'ionic_synth') {
      const beaker = this._createBeaker(1.18, 2.48);
      this.stageGroup.add(beaker);

      // Swirling yellow-green Cl2 gas volume that dissipates cleanly
      const gasMat = new THREE.MeshPhysicalMaterial({
        color: anim === 'salt_crystal' ? 0xa3e635 : 0x38bdf8,
        transparent: true,
        opacity: 0.24,
        roughness: 0.9,
        depthWrite: false
      });
      const gas = new THREE.Mesh(new THREE.CylinderGeometry(1.09, 1.09, 2.2, 36), gasMat);
      gas.position.y = 1.28;
      this.stageGroup.add(gas);

      // Glowing metallic sodium piece at center floor
      const naMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0, emissive: 0xf59e0b, emissiveIntensity: 1.5, metalness: 0.9, roughness: 0.2
      });
      const naChunk = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 1), naMat);
      naChunk.position.set(0, 0.28, 0);
      this.stageGroup.add(naChunk);

      // Gravity-arcing golden sparks + wispy white NaCl smoke
      const sparks = this._spawnParticles(120, 0xfef08a, 0.24, { additive: true });
      const smoke = this._spawnParticles(70, 0xf1f5f9, 0.72, { additive: false, smoke: true, opacity: 0.45 });
      const sparkSeeds = Array.from({ length: 120 }, () => ({
        ang: Math.random() * Math.PI * 2,
        vx: 0.45 + Math.random() * 0.75,
        vy: 1.4 + Math.random() * 1.4,
        phase: Math.random()
      }));

      // 56 glossy translucent cubic NaCl crystals growing in organic clusters
      const crystalMat = new THREE.MeshPhysicalMaterial({
        color: 0xf8fafc,
        emissive: 0xe0f2fe,
        emissiveIntensity: 0.14,
        roughness: 0.08,
        metalness: 0.08,
        transparent: true,
        opacity: 0.88,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.7
      });
      const crystals = [];
      for (let i = 0; i < 56; i++) {
        const sz = 0.085 + Math.random() * 0.145;
        const c = new THREE.Mesh(new THREE.BoxGeometry(sz, sz, sz), crystalMat);
        const rad = Math.sqrt(Math.random()) * 0.88;
        const ang = Math.random() * Math.PI * 2;
        const layer = Math.floor(i / 20);
        c.position.set(Math.cos(ang) * rad, 0.165 + sz * 0.5 + layer * 0.095, Math.sin(ang) * rad);
        c.rotation.set((Math.random() - 0.5) * 0.4, Math.random() * Math.PI, (Math.random() - 0.5) * 0.4);
        c.scale.setScalar(0.001);
        c.castShadow = true;
        this.stageGroup.add(c);
        crystals.push({ mesh: c, delay: i * 0.05 });
      }

      this.rxLight.color.setHex(0xfde047);
      this.rxLight.position.set(0, 0.9, 0);
      this.updaters.push((t) => {
        const prog = Math.min(1, t / 4.2);
        gasMat.opacity = Math.max(0, 0.25 * (1 - prog * 0.92));
        naChunk.scale.setScalar(Math.max(0.05, 1 - prog * 0.9));
        naMat.emissiveIntensity = Math.max(0, (1 - prog) * 3.5);
        this.rxLight.intensity = t < 3.8 ? (4.2 + Math.sin(t * 22) * 1.6) * (1 - prog * 0.85) : 0.2;

        const sp = sparks.positions;
        for (let i = 0; i < 120; i++) {
          const s = sparkSeeds[i];
          const age = (t * 1.15 + s.phase) % 1;
          const r = Math.min(0.96, age * s.vx);
          const y = Math.max(0.18, 0.32 + s.vy * age - 1.55 * age * age);
          sp[i * 3] = Math.cos(s.ang) * r;
          sp[i * 3 + 1] = y;
          sp[i * 3 + 2] = Math.sin(s.ang) * r;
        }
        sparks.points.geometry.attributes.position.needsUpdate = true;
        sparks.mat.opacity = Math.max(0, 0.95 * (1 - prog * 0.8));

        const sm = smoke.positions;
        for (let i = 0; i < 70; i++) {
          const s = sparkSeeds[i];
          const age = (t * 0.55 + s.phase) % 1;
          sm[i * 3] = Math.cos(s.ang + t * 0.5) * (0.2 + age * 0.65);
          sm[i * 3 + 1] = 0.45 + age * 2.25;
          sm[i * 3 + 2] = Math.sin(s.ang + t * 0.5) * (0.2 + age * 0.65);
        }
        smoke.points.geometry.attributes.position.needsUpdate = true;
        smoke.mat.opacity = 0.42 * (1 - prog * 0.45);

        crystals.forEach(c => {
          const s = Math.max(0.001, Math.min(1, (t - c.delay) * 0.95));
          c.mesh.scale.setScalar(s);
        });
      });

    } else if (anim === 'water_synth') {
      const beaker = this._createBeaker(1.18, 2.48);
      this.stageGroup.add(beaker);

      // Stainless steel hydrogen nozzle entering from side
      const nozzle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.06, 1.3, 18),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.2 })
      );
      nozzle.rotation.z = Math.PI / 2;
      nozzle.position.set(-0.55, 1.15, 0);
      this.stageGroup.add(nozzle);

      const water = this._createLiquid(1.095, 1.05, 0x38bdf8, 0.44);
      this.stageGroup.add(water.group);

      // Clean blue hydrogen jet flame
      const outerFlame = this._spawnParticles(120, 0x3b82f6, 0.36, { additive: true });
      const innerFlame = this._spawnParticles(60, 0xe0f2fe, 0.22, { additive: true });
      const seeds = Array.from({ length: 120 }, () => ({ ang: Math.random() * Math.PI * 2, r: Math.random() * 0.24, phase: Math.random() }));

      // 48 realistic condensing 3D water droplets sliding down inner glass wall
      const dropMat = new THREE.MeshPhysicalMaterial({
        color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 0.15, transparent: true, opacity: 0.72, roughness: 0.04, clearcoat: 1.0, envMapIntensity: 2.0
      });
      const drops = [];
      for (let i = 0; i < 48; i++) {
        const d = new THREE.Mesh(new THREE.SphereGeometry(0.034 + Math.random() * 0.02, 12, 12), dropMat);
        d.scale.set(0.85, 1.3, 0.85);
        d.userData = { ang: Math.random() * Math.PI * 2, spd: 0.32 + Math.random() * 0.42, off: Math.random() * 2.2 };
        this.stageGroup.add(d);
        drops.push(d);
      }

      this.rxLight.color.setHex(0x60a5fa);
      this.rxLight.position.set(0.15, 1.3, 0);
      this.updaters.push((t) => {
        const prog = Math.min(1, t / 4.5);
        const fade = Math.max(0.15, 1 - t / 4.5);
        this.rxLight.intensity = fade * (4.8 + Math.sin(t * 24) * 1.0);

        const oPos = outerFlame.positions;
        for (let i = 0; i < 120; i++) {
          const s = seeds[i];
          const age = (t * 2.2 + s.phase) % 1;
          const taper = (1 - age * 0.85) * s.r;
          oPos[i * 3] = 0.08 + age * 0.45 + Math.cos(s.ang) * taper;
          oPos[i * 3 + 1] = 1.15 + age * 0.85;
          oPos[i * 3 + 2] = Math.sin(s.ang) * taper;
        }
        outerFlame.points.geometry.attributes.position.needsUpdate = true;

        const iPos = innerFlame.positions;
        for (let i = 0; i < 60; i++) {
          const s = seeds[i];
          const age = (t * 2.6 + s.phase) % 1;
          iPos[i * 3] = 0.08 + age * 0.22 + Math.cos(s.ang) * s.r * 0.35;
          iPos[i * 3 + 1] = 1.15 + age * 0.48;
          iPos[i * 3 + 2] = Math.sin(s.ang) * s.r * 0.35;
        }
        innerFlame.points.geometry.attributes.position.needsUpdate = true;

        const hRatio = 0.06 + prog * 0.94;
        water.mesh.scale.y = hRatio;
        water.mesh.position.y = water.yBottom + (water.baseHeight * hRatio) / 2;
        water.meniscus.position.y = water.yBottom + water.baseHeight * hRatio;

        drops.forEach(d => {
          const y = 2.32 - ((t * d.userData.spd + d.userData.off) % 1.95);
          d.position.set(Math.cos(d.userData.ang) * 1.09, Math.max(0.24, y), Math.sin(d.userData.ang) * 1.09);
          d.scale.set(0.85, 1.3, 0.85).multiplyScalar(Math.min(1, t * 0.7));
        });
      });

    } else if (anim === 'sodium_water' || anim === 'potassium_water') {
      const isK = anim === 'potassium_water';
      const beaker = this._createBeaker(1.36, 2.1);
      this.stageGroup.add(beaker);

      const water = this._createLiquid(1.29, 1.15, 0xe0f2fe, 0.34);
      this.stageGroup.add(water.group);
      const surfY = water.surfaceY;

      // Molten liquid-silver alkali sphere
      const ball = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 28, 28),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.98, roughness: 0.08 })
      );
      ball.castShadow = true;
      this.stageGroup.add(ball);

      // Expanding 3D concentric water surface ripple rings!
      const ripples = [];
      for (let i = 0; i < 4; i++) {
        const rMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false });
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.14, 0.19, 36), rMat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = surfY + 0.006;
        this.stageGroup.add(ring);
        ripples.push({ mesh: ring, mat: rMat, phase: i * 0.25 });
      }

      // Layered flame + gravity sparks + curling wispy steam
      const flame = this._spawnParticles(100, isK ? 0xc084fc : 0xfde047, isK ? 0.42 : 0.3, { additive: true });
      const coreFlame = this._spawnParticles(45, isK ? 0xf5d0fe : 0xffffff, 0.22, { additive: true });
      const smoke = this._spawnParticles(75, 0xf1f5f9, 0.72, { additive: false, smoke: true, opacity: 0.42 });
      const seeds = Array.from({ length: 100 }, () => ({ ang: Math.random() * Math.PI * 2, phase: Math.random(), r: Math.random() * 0.22 }));

      this.rxLight.color.setHex(isK ? 0xb45af7 : 0xfacc15);
      const startColor = new THREE.Color(0xe0f2fe);
      const pinkColor = new THREE.Color(0xf43f97);

      const curWaterColor = new THREE.Color();
      this.updaters.push((t) => {
        const prog = Math.min(1, t / 5.5);
        curWaterColor.lerpColors(startColor, pinkColor, prog * 0.9);
        water.setLiquidColor(curWaterColor, 0.36 + prog * 0.28);

        const bx = Math.sin(t * 3.2) * 0.72 * Math.cos(t * 1.1);
        const bz = Math.cos(t * 2.7) * 0.66;
        ball.position.set(bx, surfY + 0.02 + Math.sin(t * 18) * 0.015, bz);
        ball.scale.setScalar(Math.max(0.36, 1 - prog * 0.54));

        ripples.forEach(rp => {
          const age = (t * 1.1 + rp.phase) % 1;
          rp.mesh.position.set(bx, surfY + 0.008, bz);
          rp.mesh.scale.setScalar(0.8 + age * 4.2);
          rp.mat.opacity = (1 - age) * 0.48;
        });

        this.rxLight.position.set(bx, surfY + 0.48, bz);
        this.rxLight.intensity = (isK ? 5.8 : 3.6) + Math.sin(t * 24) * 1.4;

        const fPos = flame.positions;
        for (let i = 0; i < 100; i++) {
          const s = seeds[i];
          const age = (t * 2.4 + s.phase) % 1;
          fPos[i * 3] = bx + Math.cos(s.ang) * s.r * (1 - age * 0.8);
          fPos[i * 3 + 1] = surfY + 0.08 + age * (isK ? 1.18 : 0.74);
          fPos[i * 3 + 2] = bz + Math.sin(s.ang) * s.r * (1 - age * 0.8);
        }
        flame.points.geometry.attributes.position.needsUpdate = true;

        const cPos = coreFlame.positions;
        for (let i = 0; i < 45; i++) {
          const s = seeds[i];
          const age = (t * 2.8 + s.phase) % 1;
          cPos[i * 3] = bx + Math.cos(s.ang) * s.r * 0.35;
          cPos[i * 3 + 1] = surfY + 0.08 + age * (isK ? 0.65 : 0.42);
          cPos[i * 3 + 2] = bz + Math.sin(s.ang) * s.r * 0.35;
        }
        coreFlame.points.geometry.attributes.position.needsUpdate = true;

        const sPos = smoke.positions;
        for (let i = 0; i < 75; i++) {
          const s = seeds[i];
          const age = (t * 0.75 + s.phase) % 1;
          sPos[i * 3] = bx * (1 - age * 0.55) + Math.cos(s.ang + t * 0.8) * (0.14 + age * 0.68);
          sPos[i * 3 + 1] = surfY + 0.16 + age * 2.05;
          sPos[i * 3 + 2] = bz * (1 - age * 0.55) + Math.sin(s.ang + t * 0.8) * (0.14 + age * 0.68);
        }
        smoke.points.geometry.attributes.position.needsUpdate = true;
      });

    } else if (anim === 'mg_flash') {
      // Smooth white porcelain evaporating dish (Lathe)
      const dishPts = [
        new THREE.Vector2(0.001, 0.08),
        new THREE.Vector2(0.68, 0.08),
        new THREE.Vector2(1.08, 0.24),
        new THREE.Vector2(1.22, 0.42),
        new THREE.Vector2(1.15, 0.44),
        new THREE.Vector2(1.0, 0.28),
        new THREE.Vector2(0.64, 0.15),
        new THREE.Vector2(0.001, 0.15)
      ];
      const dish = new THREE.Mesh(
        new THREE.LatheGeometry(dishPts, 48),
        new THREE.MeshPhysicalMaterial({ color: 0xf1f5f9, roughness: 0.22, clearcoat: 0.85 })
      );
      dish.receiveShadow = true;
      this.stageGroup.add(dish);

      // Detailed 2-arm stainless steel crucible tongs
      const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.22 });
      [-0.04, 0.04].forEach(zOff => {
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.028, 2.35, 14), steelMat);
        arm.position.set(-1.12, 1.92, zOff);
        arm.rotation.z = -1.12;
        this.stageGroup.add(arm);
      });

      // Silvery magnesium ribbon
      const ribbon = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.045, 0.15),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.94, roughness: 0.18 })
      );
      ribbon.position.set(-0.08, 1.48, 0);
      ribbon.rotation.z = -0.32;
      this.stageGroup.add(ribbon);

      // Blinding white burning core + layered lens halo
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 24, 24),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      core.position.set(0.32, 1.34, 0);
      this.stageGroup.add(core);

      const halo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.flameTex, color: 0xe0f2fe, transparent: true, blending: THREE.AdditiveBlending
      }));
      halo.position.copy(core.position);
      this.stageGroup.add(halo);

      // Billowing white MgO smoke & powdery ash mound
      const smoke = this._spawnParticles(85, 0xf8fafc, 0.78, { additive: false, smoke: true, opacity: 0.52 });
      const seeds = Array.from({ length: 85 }, () => ({ ang: Math.random() * Math.PI * 2, phase: Math.random() }));

      const ash = new THREE.Mesh(
        new THREE.ConeGeometry(0.56, 0.28, 28),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.96 })
      );
      ash.position.set(0.28, 0.29, 0);
      ash.scale.setScalar(0.01);
      this.stageGroup.add(ash);

      this.rxLight.color.setHex(0xffffff);
      this.rxLight.position.copy(core.position);
      this.updaters.push((t) => {
        const pulse = 0.9 + Math.sin(t * 26) * 0.2;
        this.rxLight.intensity = 11.5 * pulse;
        halo.scale.setScalar(2.75 * pulse);
        core.scale.setScalar(0.85 + Math.sin(t * 34) * 0.15);

        const prog = Math.min(1, t / 4.5);
        ash.scale.setScalar(0.1 + prog * 0.95);

        const pos = smoke.positions;
        for (let i = 0; i < 85; i++) {
          const s = seeds[i];
          const age = (t * 0.65 + s.phase) % 1;
          pos[i * 3] = 0.32 + Math.cos(s.ang + t * 0.7) * age * 0.72;
          pos[i * 3 + 1] = 1.36 + age * 2.0;
          pos[i * 3 + 2] = Math.sin(s.ang + t * 0.7) * age * 0.72;
        }
        smoke.points.geometry.attributes.position.needsUpdate = true;
      });

    } else if (anim === 'sulfur_flame' || anim === 'carbon_burn' || anim === 'blue_flame' || anim === 'fe_s_glow') {
      const beaker = this._createBeaker(1.14, 2.6);
      this.stageGroup.add(beaker);

      // Detailed steel combustion spoon
      const rodMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.88, roughness: 0.24 });
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 2.35, 14), rodMat);
      rod.position.y = 2.08;
      this.stageGroup.add(rod);

      const cup = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), rodMat);
      cup.position.y = 0.92;
      this.stageGroup.add(cup);

      const fuelColor = anim === 'sulfur_flame' ? 0xeab308 : anim === 'carbon_burn' ? 0x1e293b : 0x334155;
      const fuelEmissive = anim === 'sulfur_flame' ? 0x6d28d9 : anim === 'blue_flame' ? 0x1d4ed8 : 0xea580c;
      const fuel = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.19, 1),
        new THREE.MeshStandardMaterial({ color: fuelColor, emissive: fuelEmissive, emissiveIntensity: 1.4, roughness: 0.65 })
      );
      fuel.position.y = 0.92;
      this.stageGroup.add(fuel);

      const flameHex = anim === 'sulfur_flame' ? 0x8b5cf6 : anim === 'blue_flame' ? 0x3b82f6 : 0xf97316;
      const coreHex = anim === 'sulfur_flame' ? 0x93c5fd : anim === 'blue_flame' ? 0xe0f2fe : 0xfef08a;
      const outerFlame = this._spawnParticles(120, flameHex, 0.44, { additive: true });
      const innerFlame = this._spawnParticles(65, coreHex, 0.26, { additive: true });
      const smoke = this._spawnParticles(50, 0xcbd5e1, 0.6, { additive: false, smoke: true, opacity: 0.32 });
      const seeds = Array.from({ length: 120 }, () => ({ ang: Math.random() * Math.PI * 2, r: Math.random() * 0.22, phase: Math.random() }));

      this.rxLight.color.setHex(flameHex);
      this.rxLight.position.set(0, 1.32, 0);
      this.updaters.push((t) => {
        this.rxLight.intensity = 4.8 + Math.sin(t * 22) * 1.2;
        const oPos = outerFlame.positions;
        for (let i = 0; i < 120; i++) {
          const s = seeds[i];
          const age = (t * 2.0 + s.phase) % 1;
          const taper = (1 - age * 0.85) * s.r;
          oPos[i * 3] = Math.cos(s.ang + t * 1.6) * taper + Math.sin(t * 12 + i) * 0.025;
          oPos[i * 3 + 1] = 0.95 + age * 1.22;
          oPos[i * 3 + 2] = Math.sin(s.ang + t * 1.6) * taper;
        }
        outerFlame.points.geometry.attributes.position.needsUpdate = true;

        const iPos = innerFlame.positions;
        for (let i = 0; i < 65; i++) {
          const s = seeds[i];
          const age = (t * 2.5 + s.phase) % 1;
          iPos[i * 3] = Math.cos(s.ang) * s.r * 0.42 * (1 - age);
          iPos[i * 3 + 1] = 0.96 + age * 0.72;
          iPos[i * 3 + 2] = Math.sin(s.ang) * s.r * 0.42 * (1 - age);
        }
        innerFlame.points.geometry.attributes.position.needsUpdate = true;

        const sPos = smoke.positions;
        for (let i = 0; i < 50; i++) {
          const s = seeds[i];
          const age = (t * 0.65 + s.phase) % 1;
          sPos[i * 3] = Math.cos(s.ang + t) * (0.12 + age * 0.48);
          sPos[i * 3 + 1] = 1.6 + age * 1.6;
          sPos[i * 3 + 2] = Math.sin(s.ang + t) * (0.12 + age * 0.48);
        }
        smoke.points.geometry.attributes.position.needsUpdate = true;
      });

    } else if (anim === 'iron_rust' || anim === 'copper_oxidize') {
      const isCu = anim === 'copper_oxidize';
      const dish = new THREE.Mesh(
        new THREE.CylinderGeometry(1.32, 0.98, 0.22, 48),
        new THREE.MeshPhysicalMaterial({ color: 0xe2e8f0, roughness: 0.3, clearcoat: 0.7 })
      );
      dish.position.y = 0.19;
      this.stageGroup.add(dish);

      const barMat = new THREE.MeshStandardMaterial({
        color: isCu ? 0xd97706 : 0x94a3b8,
        metalness: 0.9,
        roughness: 0.2
      });
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.85, 32), barMat);
      bar.rotation.z = Math.PI / 2;
      bar.position.y = 0.54;
      bar.castShadow = true;
      this.stageGroup.add(bar);

      const oxMat = new THREE.MeshStandardMaterial({
        color: isCu ? 0x0f172a : 0x9a3412,
        roughness: 0.96,
        metalness: 0.04
      });
      const specs = [];
      for (let i = 0; i < 64; i++) {
        const s = new THREE.Mesh(new THREE.DodecahedronGeometry(0.052, 0), oxMat);
        const x = (Math.random() - 0.5) * 1.72;
        const ang = Math.random() * Math.PI * 2;
        s.position.set(x, 0.54 + Math.cos(ang) * 0.215, Math.sin(ang) * 0.215);
        s.scale.setScalar(0.001);
        this.stageGroup.add(s);
        specs.push({ mesh: s, delay: i * 0.05 });
      }

      const startC = new THREE.Color(isCu ? 0xd97706 : 0x94a3b8);
      const endC = new THREE.Color(isCu ? 0x1e293b : 0x9a3412);
      this.updaters.push((t) => {
        const prog = Math.min(1, t / 4.4);
        barMat.color.lerpColors(startC, endC, prog);
        barMat.roughness = 0.2 + prog * 0.74;
        barMat.metalness = 0.9 - prog * 0.76;
        specs.forEach(sp => {
          const sc = Math.max(0.001, Math.min(1, (t - sp.delay) * 1.1));
          sp.mesh.scale.setScalar(sc);
        });
      });

    } else if (anim === 'neutralize') {
      const beaker = this._createBeaker(1.18, 2.42);
      this.stageGroup.add(beaker);

      const liq = this._createLiquid(1.095, 1.46, 0xef4444, 0.48);
      this.stageGroup.add(liq.group);

      const therm = this._createThermometer(0.54, 0.34);
      this.stageGroup.add(therm.group);

      // Dropping glass pipette dripping clear NaOH into the acid!
      const pipette = this._createPipette(-0.24, 2.62);
      this.stageGroup.add(pipette);

      const drop = new THREE.Mesh(
        new THREE.SphereGeometry(0.052, 16, 16),
        new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 0.18, transparent: true, opacity: 0.78, roughness: 0.04, clearcoat: 1.0, envMapIntensity: 1.8 })
      );
      drop.scale.set(0.85, 1.35, 0.85);
      this.stageGroup.add(drop);

      const rippleMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false });
      const ripple = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.13, 32), rippleMat);
      ripple.rotation.x = -Math.PI / 2;
      ripple.position.set(-0.24, liq.surfaceY + 0.008, 0);
      this.stageGroup.add(ripple);

      const acidC = new THREE.Color(0xef4444);
      const midC = new THREE.Color(0xf59e0b);
      const neutralC = new THREE.Color(0x22c55e);

      const curNeutColor = new THREE.Color();
      this.updaters.push((t) => {
        const prog = Math.min(1, t / 4.2);
        if (prog < 0.5) curNeutColor.lerpColors(acidC, midC, prog * 2);
        else curNeutColor.lerpColors(midC, neutralC, (prog - 0.5) * 2);
        liq.setLiquidColor(curNeutColor, 0.54);

        const h = 0.48 + prog * 1.45;
        therm.mercury.scale.y = h;
        therm.mercury.position.y = 0.14 + h * 0.5;

        const dAge = (t * 1.25) % 1;
        drop.position.set(-0.24, 2.62 - dAge * (2.62 - liq.surfaceY), 0);
        const rAge = (t * 1.25 + 0.1) % 1;
        ripple.scale.setScalar(0.6 + rAge * 4.5);
        rippleMat.opacity = (1 - rAge) * 0.45;
      });

    } else if (anim === 'bubbles_co2' || anim === 'bubbles_h2' || anim === 'o2_catalysis' || anim === 'soda_fizz' || anim === 'volcano_foam') {
      const isVolcano = anim === 'volcano_foam';
      const beaker = this._createBeaker(1.18, 2.42);
      this.stageGroup.add(beaker);

      // Realistic start & final aqueous solution colors!
      let startHex = 0xe0f2fe;
      let endHex = 0xe0f2fe;
      let startOp = 0.28;
      let endOp = 0.32;
      if (anim === 'o2_catalysis') {
        startHex = 0xe0f2fe; endHex = 0x94a3b8; startOp = 0.3; endOp = 0.42;
      } else if (anim === 'bubbles_h2' && rx.balance) {
        if (rx.balance.Fe) { endHex = 0x86efac; endOp = 0.48; }       // FeCl2 pale green
        else if (rx.balance.Co) { endHex = 0xf472b6; endOp = 0.52; }  // CoCl2 pink
        else if (rx.balance.Ni) { endHex = 0x4ade80; endOp = 0.52; }  // NiCl2 emerald green
        else if (rx.balance.Cr) { endHex = 0x2dd4bf; endOp = 0.52; }  // CrCl3 teal-green
        else if (rx.balance.Mn) { endHex = 0xfbcfe8; endOp = 0.44; }  // MnCl2 very pale pink
      }

      const liq = this._createLiquid(1.095, 1.45, startHex, startOp);
      this.stageGroup.add(liq.group);
      const startC = new THREE.Color(startHex);
      const endC = new THREE.Color(endHex);

      if (anim !== 'soda_fizz') {
        const solidCol = anim === 'o2_catalysis' ? 0x1e293b : anim === 'bubbles_h2' ? 0x94a3b8 : 0xf1f5f9;
        const solidMat = new THREE.MeshStandardMaterial({
          color: solidCol,
          roughness: anim === 'bubbles_h2' ? 0.25 : 0.85,
          metalness: anim === 'bubbles_h2' ? 0.85 : 0.04
        });
        for (let i = 0; i < 11; i++) {
          const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14 + Math.random() * 0.07, 0), solidMat);
          const ang = (i / 11) * Math.PI * 2;
          const r = 0.18 + Math.random() * 0.38;
          rock.position.set(Math.cos(ang) * r, 0.25, Math.sin(ang) * r);
          this.stageGroup.add(rock);
        }
      }

      const bubbleMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff, emissive: 0xe0f2fe, emissiveIntensity: 0.18, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.56, clearcoat: 1.0, envMapIntensity: 2.0, depthWrite: false
      });
      const bCount = isVolcano ? 78 : 56;
      const bubbles = [];
      for (let i = 0; i < bCount; i++) {
        const r = isVolcano ? 0.065 + Math.random() * 0.1 : 0.028 + Math.random() * 0.042;
        const b = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 14), bubbleMat);
        b.userData = { ang: Math.random() * Math.PI * 2, rad: Math.random() * 0.88, spd: 0.75 + Math.random() * 0.85, phase: Math.random() };
        this.stageGroup.add(b);
        bubbles.push(b);
      }

      const foamBalls = [];
      if (isVolcano) {
        const foamMat = new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.35, clearcoat: 0.65 });
        for (let i = 0; i < 48; i++) {
          const f = new THREE.Mesh(new THREE.SphereGeometry(0.14 + Math.random() * 0.12, 16, 16), foamMat);
          const ang = Math.random() * Math.PI * 2;
          const r = Math.sqrt(Math.random()) * 0.94;
          f.position.set(Math.cos(ang) * r, 1.62 + Math.random() * 0.88, Math.sin(ang) * r);
          f.scale.setScalar(0.001);
          this.stageGroup.add(f);
          foamBalls.push({ mesh: f, delay: i * 0.04 });
        }
      }

      const curBubColor = new THREE.Color();
      this.updaters.push((t) => {
        const prog = Math.min(1, t / 4.2);
        curBubColor.lerpColors(startC, endC, prog);
        liq.setLiquidColor(curBubColor, startOp + (endOp - startOp) * prog);
        const maxH = isVolcano ? 2.2 : 1.44;
        bubbles.forEach(b => {
          const u = b.userData;
          const age = (t * u.spd + u.phase) % 1;
          b.position.set(Math.cos(u.ang + t * 1.4) * u.rad, 0.25 + age * maxH, Math.sin(u.ang + t * 1.4) * u.rad);
        });
        foamBalls.forEach(f => {
          const s = Math.max(0.001, Math.min(1, (t - f.delay) * 1.15));
          f.mesh.scale.setScalar(s * (0.95 + Math.sin(t * 5 + f.delay) * 0.06));
        });
      });

    } else if (anim === 'limewater_cloudy' || anim === 'precipitate_snow') {
      const beaker = this._createBeaker(1.18, 2.42);
      this.stageGroup.add(beaker);

      const liq = this._createLiquid(1.095, 1.48, 0xf8fafc, 0.18);
      this.stageGroup.add(liq.group);

      // Pipette dripping reagent into beaker
      const pipette = this._createPipette(0, 2.64);
      this.stageGroup.add(pipette);

      // Dense snow-like AgCl / CaCO3 precipitate particles drifting down
      const snow = this._spawnParticles(240, 0xffffff, 0.14, { additive: false, smoke: true, opacity: 0.85 });
      const seeds = Array.from({ length: 240 }, () => ({
        ang: Math.random() * Math.PI * 2,
        rad: Math.sqrt(Math.random()) * 0.96,
        spd: 0.22 + Math.random() * 0.34,
        phase: Math.random()
      }));

      const mound = new THREE.Mesh(
        new THREE.CylinderGeometry(1.06, 1.08, 0.28, 40),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.92 })
      );
      mound.position.y = 0.22;
      mound.scale.y = 0.02;
      this.stageGroup.add(mound);

      const endLiqC = rx.liquidEndColor !== undefined ? new THREE.Color(rx.liquidEndColor) : null;
      const startLiqC = new THREE.Color(0xf8fafc);
      const curLiqC = new THREE.Color();
      this.updaters.push((t) => {
        const prog = Math.min(1, t / 4.5);
        if (endLiqC) {
          curLiqC.lerpColors(startLiqC, endLiqC, prog);
          liq.setLiquidColor(curLiqC, 0.25 + prog * 0.55);
        } else {
          liq.mat.opacity = 0.18 + prog * (anim === 'limewater_cloudy' ? 0.56 : 0.3);
        }
        mound.scale.y = 0.05 + prog * 0.95;
        mound.position.y = 0.17 + 0.14 * mound.scale.y;

        const pos = snow.positions;
        for (let i = 0; i < 240; i++) {
          const s = seeds[i];
          const age = (t * s.spd + s.phase) % 1;
          pos[i * 3] = Math.cos(s.ang + t * 0.4) * s.rad;
          pos[i * 3 + 1] = 1.62 - age * 1.4;
          pos[i * 3 + 2] = Math.sin(s.ang + t * 0.4) * s.rad;
        }
        snow.points.geometry.attributes.position.needsUpdate = true;
      });

    } else if (anim === 'copper_replace' || anim === 'silver_tree') {
      const isSilver = anim === 'silver_tree';
      const beaker = this._createBeaker(1.18, 2.42);
      this.stageGroup.add(beaker);

      const startC = new THREE.Color(isSilver ? 0xe0f2fe : 0x2563eb);
      const endC = new THREE.Color(isSilver ? 0x0ea5e9 : 0x4ade80);
      const liq = this._createLiquid(1.095, 1.54, startC.getHex(), isSilver ? 0.22 : 0.48);
      this.stageGroup.add(liq.group);

      // Detailed Iron Nail (with flat nail head!) or Helical Coiled Red Copper Wire!
      if (isSilver) {
        const curvePts = [];
        for (let i = 0; i <= 40; i++) {
          const u = i / 40;
          const ang = u * Math.PI * 5;
          const r = u > 0.85 ? 0.04 : 0.18;
          curvePts.push(new THREE.Vector3(Math.cos(ang) * r, 0.34 + u * 1.95, Math.sin(ang) * r));
        }
        const coil = new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePts), 72, 0.032, 12, false),
          new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.94, roughness: 0.18 })
        );
        this.stageGroup.add(coil);
      } else {
        const nailMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.92, roughness: 0.22 });
        const nailGroup = new THREE.Group();
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.042, 2.25, 20), nailMat);
        const head = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 20), nailMat);
        head.position.y = 1.14;
        nailGroup.add(shaft, head);
        nailGroup.position.set(0.04, 1.32, 0);
        nailGroup.rotation.z = 0.22;
        this.stageGroup.add(nailGroup);
      }

      // Dendritic branching metallic silver crystals OR spongy red copper nodules!
      const crystalMat = new THREE.MeshStandardMaterial({
        color: isSilver ? 0xf8fafc : 0xc2410c,
        metalness: isSilver ? 0.98 : 0.72,
        roughness: isSilver ? 0.08 : 0.52
      });
      const growths = [];
      for (let i = 0; i < 72; i++) {
        const f = 0.08 + Math.random() * 0.65;
        const geo = isSilver
          ? new THREE.OctahedronGeometry(0.05 + Math.random() * 0.065, 0)
          : new THREE.DodecahedronGeometry(0.05 + Math.random() * 0.045, 0);
        const m = new THREE.Mesh(geo, crystalMat);
        const ang = Math.random() * Math.PI * 2;
        const dist = isSilver ? 0.14 + Math.random() * 0.28 : 0.06 + Math.random() * 0.09;
        const baseY = 0.34 + f * 1.24;
        const baseX = isSilver ? 0 : (0.24 - f * 0.28);
        m.position.set(baseX + Math.cos(ang) * dist, baseY, Math.sin(ang) * dist);
        m.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
        m.scale.setScalar(0.001);
        this.stageGroup.add(m);
        growths.push({ mesh: m, delay: i * 0.045 });
      }

      const curRepColor = new THREE.Color();
      this.updaters.push((t) => {
        const prog = Math.min(1, t / 4.4);
        curRepColor.lerpColors(startC, endC, prog);
        liq.setLiquidColor(curRepColor, isSilver ? (0.3 + prog * 0.34) : 0.54);
        growths.forEach(g => {
          const s = Math.max(0.001, Math.min(1, (t - g.delay) * 1.05));
          g.mesh.scale.setScalar(s);
        });
      });

    } else if (anim === 'steam_heat') {
      const beaker = this._createBeaker(1.18, 2.42);
      this.stageGroup.add(beaker);
      const liq = this._createLiquid(1.095, 1.16, 0xe0f2fe, 0.3);
      this.stageGroup.add(liq.group);
      const sC = new THREE.Color(0xe0f2fe);
      const eC = new THREE.Color(0xf8fafc);

      const therm = this._createThermometer(0.58, 0.34);
      this.stageGroup.add(therm.group);

      const limeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.94 });
      for (let i = 0; i < 8; i++) {
        const lump = new THREE.Mesh(new THREE.DodecahedronGeometry(0.21, 0), limeMat);
        lump.position.set((Math.random() - 0.5) * 0.85, 0.28, (Math.random() - 0.5) * 0.85);
        this.stageGroup.add(lump);
      }

      const steam = this._spawnParticles(95, 0xf1f5f9, 0.85, { additive: false, smoke: true, opacity: 0.48 });
      const seeds = Array.from({ length: 95 }, () => ({ ang: Math.random() * Math.PI * 2, r: Math.random() * 0.65, phase: Math.random() }));

      const curSteamColor = new THREE.Color();
      this.updaters.push((t) => {
        const prog = Math.min(1, t / 3.4);
        curSteamColor.lerpColors(sC, eC, prog);
        liq.setLiquidColor(curSteamColor, 0.34 + prog * 0.38);
        const h = 0.48 + prog * 1.75;
        therm.mercury.scale.y = h;
        therm.mercury.position.y = 0.14 + h * 0.5;

        const pos = steam.positions;
        for (let i = 0; i < 95; i++) {
          const s = seeds[i];
          const age = (t * 0.85 + s.phase) % 1;
          pos[i * 3] = Math.cos(s.ang + t * 0.7) * (s.r + age * 0.52);
          pos[i * 3 + 1] = 1.25 + age * 2.2;
          pos[i * 3 + 2] = Math.sin(s.ang + t * 0.7) * (s.r + age * 0.52);
        }
        steam.points.geometry.attributes.position.needsUpdate = true;
      });

    } else if (anim === 'toxic_gas') {
      const beaker = this._createBeaker(1.18, 2.42);
      this.stageGroup.add(beaker);

      const gasHex = rx.gasColor ?? 0xa3e635;
      const endLiqHex = rx.liquidEndColor ?? 0xd9f99d;
      const liq = this._createLiquid(1.095, 1.38, 0xe0f2fe, 0.36);
      this.stageGroup.add(liq.group);
      const sC = new THREE.Color(0xe0f2fe);
      const eC = new THREE.Color(endLiqHex);

      // Rising fine bubbles inside reacting cleaning solution
      const bubMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff, emissive: gasHex, emissiveIntensity: 0.28, roughness: 0.06, transparent: true, opacity: 0.62, depthWrite: false
      });
      const bubbles = [];
      for (let i = 0; i < 42; i++) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.032 + Math.random() * 0.038, 12, 12), bubMat);
        b.userData = { ang: Math.random() * Math.PI * 2, rad: Math.random() * 0.86, spd: 0.7 + Math.random() * 0.7, phase: Math.random() };
        this.stageGroup.add(b);
        bubbles.push(b);
      }

      // Billowing toxic fume cloud escaping above the beaker rim
      const fumes = this._spawnParticles(110, gasHex, 0.92, { additive: false, smoke: true, opacity: 0.56 });
      const seeds = Array.from({ length: 110 }, () => ({ ang: Math.random() * Math.PI * 2, r: Math.random() * 0.72, phase: Math.random() }));

      this.rxLight.color.setHex(gasHex);
      this.rxLight.position.set(0, 1.9, 0);
      const curCol = new THREE.Color();
      this.updaters.push((t) => {
        const prog = Math.min(1, t / 3.8);
        curCol.lerpColors(sC, eC, prog);
        liq.setLiquidColor(curCol, 0.4 + prog * 0.26);
        this.rxLight.intensity = 2.6 + Math.sin(t * 7) * 0.85;

        bubbles.forEach(b => {
          const u = b.userData;
          const age = (t * u.spd + u.phase) % 1;
          b.position.set(Math.cos(u.ang + t * 1.2) * u.rad, 0.26 + age * 1.24, Math.sin(u.ang + t * 1.2) * u.rad);
        });

        const pos = fumes.positions;
        for (let i = 0; i < 110; i++) {
          const s = seeds[i];
          const age = (t * 0.62 + s.phase) % 1;
          pos[i * 3] = Math.cos(s.ang + t * 0.6) * (s.r * (0.45 + age * 1.05));
          pos[i * 3 + 1] = 1.48 + age * 2.15;
          pos[i * 3 + 2] = Math.sin(s.ang + t * 0.6) * (s.r * (0.45 + age * 1.05));
        }
        fumes.points.geometry.attributes.position.needsUpdate = true;
      });

    } else if (anim === 'alloy_mix') {
      const crucible = new THREE.Mesh(
        new THREE.CylinderGeometry(1.12, 0.8, 1.32, 40),
        new THREE.MeshStandardMaterial({ color: 0x293242, roughness: 0.85 })
      );
      crucible.position.y = 0.74;
      this.stageGroup.add(crucible);

      const molten = new THREE.Mesh(
        new THREE.CylinderGeometry(1.02, 1.02, 0.12, 40),
        new THREE.MeshStandardMaterial({
          color: 0xf59e0b, emissive: 0xea580c, emissiveIntensity: 1.5, metalness: 0.88, roughness: 0.18
        })
      );
      molten.position.y = 1.36;
      this.stageGroup.add(molten);

      this.rxLight.color.setHex(0xf97316);
      this.rxLight.position.set(0, 1.85, 0);
      this.updaters.push((t) => {
        this.rxLight.intensity = 3.5 + Math.sin(t * 7) * 0.6;
        molten.rotation.y = t * 0.6;
      });

    } else if (anim === 'noble_shield') {
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 32, 32),
        new THREE.MeshStandardMaterial({ color: 0xec4899, emissive: 0xbe185d, emissiveIntensity: 0.65, roughness: 0.2 })
      );
      core.position.set(-0.55, 1.42, 0);
      this.stageGroup.add(core);

      const shield = new THREE.Mesh(
        new THREE.SphereGeometry(0.92, 36, 36),
        new THREE.MeshPhysicalMaterial({
          color: 0xf472b6, transparent: true, opacity: 0.28, roughness: 0.08, clearcoat: 1.0, emissive: 0xec4899, emissiveIntensity: 0.42, envMapIntensity: 1.8, depthWrite: false
        })
      );
      shield.position.copy(core.position);
      this.stageGroup.add(shield);

      const intruder = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 24, 24),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.22, metalness: 0.3 })
      );
      this.stageGroup.add(intruder);

      this.rxLight.color.setHex(0xec4899);
      this.rxLight.position.copy(core.position);
      this.updaters.push((t) => {
        const bounce = Math.abs(Math.sin(t * 2.4));
        intruder.position.set(0.65 + bounce * 1.42, 1.42, 0);
        shield.scale.setScalar(bounce < 0.15 ? 1.14 : 1.0);
        this.rxLight.intensity = bounce < 0.15 ? 5.2 : 1.8;
      });

    } else if (anim === 'gas_merge') {
      const beaker = this._createBeaker(1.18, 2.45);
      this.stageGroup.add(beaker);
      const p1 = this._spawnParticles(85, 0x60a5fa, 0.36, { additive: true });
      const p2 = this._spawnParticles(85, 0xa855f7, 0.36, { additive: true });
      const seeds = Array.from({ length: 85 }, () => ({ ang: Math.random() * Math.PI * 2, y: Math.random() * 1.85, r: 0.2 + Math.random() * 0.72 }));
      this.rxLight.color.setHex(0x818cf8);
      this.rxLight.intensity = 2.4;
      this.updaters.push((t) => {
        for (let i = 0; i < 85; i++) {
          const s = seeds[i];
          p1.positions[i * 3] = Math.cos(s.ang + t * 1.3) * s.r;
          p1.positions[i * 3 + 1] = 0.34 + ((s.y + t * 0.5) % 1.85);
          p1.positions[i * 3 + 2] = Math.sin(s.ang + t * 1.3) * s.r;

          p2.positions[i * 3] = Math.cos(s.ang - t * 1.1) * s.r;
          p2.positions[i * 3 + 1] = 0.34 + ((s.y - t * 0.45 + 10) % 1.85);
          p2.positions[i * 3 + 2] = Math.sin(s.ang - t * 1.1) * s.r;
        }
        p1.points.geometry.attributes.position.needsUpdate = true;
        p2.points.geometry.attributes.position.needsUpdate = true;
      });

    } else if (anim === 'radioactive_glow') {
      const beaker = this._createBeaker(1.18, 2.45);
      this.stageGroup.add(beaker);

      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.42, 1),
        new THREE.MeshStandardMaterial({
          color: 0x22d3ee, emissive: 0x10b981, emissiveIntensity: 1.8, roughness: 0.18, metalness: 0.55
        })
      );
      core.position.set(0, 1.15, 0);
      this.stageGroup.add(core);

      const aura = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.flameTex, color: 0x34d399, transparent: true, blending: THREE.AdditiveBlending
      }));
      aura.position.copy(core.position);
      this.stageGroup.add(aura);

      const rays = this._spawnParticles(110, 0x67e8f9, 0.22, { additive: true });
      const seeds = Array.from({ length: 110 }, () => ({
        theta: Math.random() * Math.PI * 2,
        phi: Math.acos(2 * Math.random() - 1),
        phase: Math.random()
      }));

      this.rxLight.color.setHex(0x2dd4bf);
      this.rxLight.position.copy(core.position);
      this.updaters.push((t) => {
        const pulse = 1 + Math.sin(t * 9) * 0.16;
        core.rotation.y = t * 0.9;
        core.rotation.x = t * 0.6;
        aura.scale.setScalar(2.15 * pulse);
        this.rxLight.intensity = 4.4 * pulse;

        const pos = rays.positions;
        for (let i = 0; i < 110; i++) {
          const s = seeds[i];
          const age = (t * 1.2 + s.phase) % 1;
          const r = 0.28 + age * 0.92;
          pos[i * 3] = r * Math.sin(s.phi) * Math.cos(s.theta);
          pos[i * 3 + 1] = 1.15 + r * Math.cos(s.phi);
          pos[i * 3 + 2] = r * Math.sin(s.phi) * Math.sin(s.theta);
        }
        rays.points.geometry.attributes.position.needsUpdate = true;
      });

    } else {
      const beaker = this._createBeaker(1.18, 2.42);
      this.stageGroup.add(beaker);
      const liq = this._createLiquid(1.095, 1.34, 0x94a3b8, 0.2);
      this.stageGroup.add(liq.group);
    }
  }

  // =========================================================================
  // MICROSCOPIC 3D CPK BALL-AND-STICK MOLECULE REARRANGEMENT
  // =========================================================================
  _buildMolecule3D(atoms) {
    const g = new THREE.Group();
    const n = atoms.length;
    const positions = [];

    atoms.forEach((sym, i) => {
      let pos = new THREE.Vector3(0, 0, 0);
      if (n === 2) {
        pos.set(i === 0 ? -0.34 : 0.34, 0, 0);
      } else if (n === 3) {
        const ang = (i * Math.PI * 2) / 3;
        pos.set(Math.cos(ang) * 0.42, Math.sin(ang) * 0.36, 0);
      } else if (n >= 4) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        pos.set(0.52 * Math.sin(phi) * Math.cos(theta), 0.52 * Math.sin(phi) * Math.sin(theta), 0.52 * Math.cos(phi));
      }
      positions.push(pos);

      const hex = ATOM_COLORS[sym] ?? 0x38bdf8;
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 24, 24),
        new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.2, metalness: 0.14, clearcoat: 0.9 })
      );
      sphere.position.copy(pos);
      g.add(sphere);

      const label = new THREE.Sprite(new THREE.SpriteMaterial({
        map: createAtomLabelTexture(sym, '#' + hex.toString(16).padStart(6, '0')),
        transparent: true,
        depthTest: false
      }));
      label.position.copy(pos).add(new THREE.Vector3(0, 0.38, 0));
      label.scale.set(0.45, 0.45, 1);
      g.add(label);
    });

    const bondMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.28, metalness: 0.45 });
    for (let i = 1; i < positions.length; i++) {
      const a = positions[0];
      const b = positions[i];
      const dir = new THREE.Vector3().subVectors(b, a);
      const len = dir.length();
      if (len < 0.01) continue;
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, len, 12), bondMat);
      stick.position.copy(a).addScaledVector(dir, 0.5);
      stick.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      g.add(stick);
    }
    return g;
  }

  _buildMicroScene(rx) {
    const m = rx.micro || { reactants: [['A'], ['B']], products: [['A', 'B']] };
    const reactGroup = new THREE.Group();
    const prodGroup = new THREE.Group();
    this.stageGroup.add(reactGroup, prodGroup);

    const rMols = m.reactants.map(atoms => {
      const mol = this._buildMolecule3D(atoms);
      reactGroup.add(mol);
      return mol;
    });
    const pMols = m.products.map(atoms => {
      const mol = this._buildMolecule3D(atoms);
      prodGroup.add(mol);
      return mol;
    });

    const ringMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.72, 48), ringMat);
    this.stageGroup.add(ring);

    this.rxLight.color.setHex(0xfde047);
    this.rxLight.position.set(0, 0.5, 1.5);

    this.updaters.push((t) => {
      const cycle = (t % 6.0) / 6.0;
      if (cycle < 0.42) {
        reactGroup.visible = true;
        prodGroup.visible = false;
        ringMat.opacity = 0;
        this.rxLight.intensity = 0.5;
        const p = Math.min(1, cycle / 0.38);
        rMols.forEach((mol, idx) => {
          const ang = (idx / rMols.length) * Math.PI * 2 + Math.PI;
          const dist = (1 - p) * 2.7 + 0.45;
          mol.position.set(Math.cos(ang) * dist, Math.sin(ang) * dist * 0.55, 0);
          mol.rotation.y = t * 0.8 + idx;
          mol.rotation.x = t * 0.35;
        });
      } else if (cycle < 0.54) {
        reactGroup.visible = false;
        prodGroup.visible = true;
        const p = (cycle - 0.42) / 0.12;
        ringMat.opacity = 1 - p;
        ring.scale.setScalar(0.6 + p * 3.2);
        this.rxLight.intensity = (1 - p) * 6.0;
        pMols.forEach((mol, idx) => {
          mol.position.set(Math.sin(t * 40 + idx) * 0.2, Math.cos(t * 36 + idx) * 0.2, 0);
          mol.rotation.y = t * 2.2;
        });
      } else {
        reactGroup.visible = false;
        prodGroup.visible = true;
        ringMat.opacity = 0;
        this.rxLight.intensity = 0.8;
        const p = Math.min(1, (cycle - 0.54) / 0.3);
        pMols.forEach((mol, idx) => {
          const spread = pMols.length === 1 ? 0 : 1.95 * p;
          const ang = pMols.length === 2 ? (idx === 0 ? Math.PI : 0) : (idx / pMols.length) * Math.PI * 2;
          mol.position.set(Math.cos(ang) * spread, Math.sin(ang) * spread * 0.55, 0);
          mol.rotation.y = t * 0.7 + idx;
          mol.rotation.x = Math.sin(t * 0.5 + idx) * 0.22;
        });
      }
    });
  }

  render(dt) {
    this.elapsed += dt;
    this.controls.update();
    for (const fn of this.updaters) {
      fn(this.elapsed, dt);
    }
    this.renderer.render(this.scene, this.camera);
  }
}
