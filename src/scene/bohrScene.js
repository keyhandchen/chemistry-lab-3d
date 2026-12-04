import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ATOM_COLORS } from '../data/chemistryData.js';

export class BohrAtom3D {
  constructor(container) {
    this.container = container;
    this.scene = new THREE.Scene();

    const w = container.clientWidth || 340;
    const h = container.clientHeight || 220;
    this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    this.camera.position.set(0, 2.2, 6.2);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(w, h);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
    container.innerHTML = '';
    container.appendChild(this.renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(4, 6, 5);
    this.scene.add(keyLight);
    this.scene.add(new THREE.AmbientLight(0x94a3b8, 0.8));

    this.root = new THREE.Group();
    this.scene.add(this.root);
    this.electronGroups = [];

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

  setElement(el) {
    while (this.root.children.length > 0) {
      const obj = this.root.children[0];
      this.root.remove(obj);
    }
    this.electronGroups = [];

    const nucColor = ATOM_COLORS[el.sym] ?? 0x38bdf8;
    // Clustered realistic nucleus (protons & neutrons)
    const nucGroup = new THREE.Group();
    const pMat = new THREE.MeshStandardMaterial({ color: nucColor, roughness: 0.25, metalness: 0.3 });
    const nMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.35, metalness: 0.25 });
    const ballGeo = new THREE.SphereGeometry(0.18, 20, 20);
    const count = Math.min(14, Math.max(1, el.z));
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(ballGeo, i % 2 === 0 ? pMat : nMat);
      if (count > 1) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const r = 0.24;
        m.position.set(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi)
        );
      }
      nucGroup.add(m);
    }
    this.root.add(nucGroup);
    this.nucGroup = nucGroup;

    // 3D Orbit shells
    const shells = el.shells;
    const minR = 0.95;
    const maxR = 2.35;
    const step = shells.length > 1 ? (maxR - minR) / (shells.length - 1) : 0;

    const eGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x93c5fd, emissive: 0x1d4ed8, emissiveIntensity: 0.5, roughness: 0.2
    });
    const valenceMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 1.1, roughness: 0.15
    });

    shells.forEach((eCount, idx) => {
      const r = shells.length === 1 ? 1.35 : minR + idx * step;
      const isValence = idx === shells.length - 1;

      const shellPivot = new THREE.Group();
      // Slight 3D tilt per shell for depth
      shellPivot.rotation.x = (idx % 2 === 0 ? 1 : -1) * (0.28 + idx * 0.12);
      shellPivot.rotation.z = (idx % 3 - 1) * 0.22;

      const ringGeo = new THREE.TorusGeometry(r, 0.012, 10, 80);
      const ringMat = new THREE.MeshBasicMaterial({
        color: isValence ? 0x38bdf8 : 0x64748b,
        transparent: true,
        opacity: isValence ? 0.55 : 0.28
      });
      shellPivot.add(new THREE.Mesh(ringGeo, ringMat));

      const orbitRotator = new THREE.Group();
      for (let i = 0; i < eCount; i++) {
        const ang = (Math.PI * 2 * i) / eCount;
        const eMesh = new THREE.Mesh(eGeo, isValence ? valenceMat : innerMat);
        eMesh.position.set(Math.cos(ang) * r, Math.sin(ang) * r, 0);
        orbitRotator.add(eMesh);
      }
      shellPivot.add(orbitRotator);
      this.root.add(shellPivot);
      this.electronGroups.push({
        rotator: orbitRotator,
        speed: (0.9 / (idx + 0.7)) * (idx % 2 === 0 ? 1 : -1)
      });
    });
  }

  render(dt) {
    if (this.nucGroup) {
      this.nucGroup.rotation.y += dt * 0.5;
      this.nucGroup.rotation.x += dt * 0.3;
    }
    this.root.rotation.y += dt * 0.18;
    for (const g of this.electronGroups) {
      g.rotator.rotation.z += dt * g.speed;
    }
    this.renderer.render(this.scene, this.camera);
  }
}
