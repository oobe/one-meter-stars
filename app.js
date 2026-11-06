/* global AFRAME, THREE */

// This data is intentionally separate from the generated background.
// Future constellation stars can be added here without changing the sky field.
window.constellationStars = [];

AFRAME.registerComponent('star-field', {
  schema: {
    count: { type: 'int', default: 112 },
    radius: { type: 'number', default: 0.5 },
    seed: { type: 'int', default: 240311 }
  },

  init() {
    const { count, radius, seed } = this.data;
    const random = seededRandom(seed);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    window.backgroundStars = [];

    for (let i = 0; i < count; i += 1) {
      // Uniform distribution across a spherical surface; no polar clustering.
      const z = random() * 2 - 1;
      const theta = random() * Math.PI * 2;
      const ring = Math.sqrt(1 - z * z);
      const x = radius * ring * Math.cos(theta);
      const y = radius * z;
      const zPosition = radius * ring * Math.sin(theta);
      // A simple apparent-magnitude-like distribution: most stars are dim.
      const magnitude = 1.0 + Math.pow(random(), 0.43) * 4.5;
      const intensity = THREE.MathUtils.mapLinear(magnitude, 5.5, 1.0, 0.32, 1.0);
      const warmth = random();
      const color = new THREE.Color().setRGB(
        intensity,
        intensity * (0.94 + warmth * 0.06),
        intensity * (0.92 + (1 - warmth) * 0.08)
      );

      positions.set([x, y, zPosition], i * 3);
      colors.set([color.r, color.g, color.b], i * 3);
      window.backgroundStars.push({ id: `bg-${String(i + 1).padStart(3, '0')}`, position: [x, y, zPosition], magnitude });
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.starTexture = createStarTexture();
    const material = new THREE.PointsMaterial({
      map: this.starTexture,
      size: 5.5,
      sizeAttenuation: false,
      vertexColors: true,
      transparent: true,
      opacity: 0.96,
      alphaTest: 0.03,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    this.points = new THREE.Points(geometry, material);
    this.el.setObject3D('stars', this.points);
  },

  remove() {
    if (!this.points) return;
    this.points.geometry.dispose();
    this.starTexture.dispose();
    this.points.material.dispose();
    this.el.removeObject3D('stars');
  }
});

function createStarTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const context = canvas.getContext('2d');
  const glow = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, 'rgba(255, 255, 255, 1)');
  glow.addColorStop(0.16, 'rgba(255, 255, 255, 1)');
  glow.addColorStop(0.42, 'rgba(220, 235, 255, 0.58)');
  glow.addColorStop(1, 'rgba(210, 230, 255, 0)');
  context.fillStyle = glow;
  context.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value += 0x6D2B79F5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

window.addEventListener('DOMContentLoaded', () => {
  document.querySelector('#reset-view').addEventListener('click', () => {
    const camera = document.querySelector('#camera');
    camera.setAttribute('rotation', '0 0 0');
    const controls = camera.components['look-controls'];
    if (controls) controls.pitchObject.rotation.set(0, 0, 0), controls.yawObject.rotation.set(0, 0, 0);
  });
});
