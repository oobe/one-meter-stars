/* global AFRAME, THREE */

// J2000 equatorial coordinates. A compact selection of bright anchor stars
// makes the zodiac readable at a one-metre scale. Lines use the modern
// Western stick-figure convention popularised by Stellarium.
const zodiac = [
  { id: 'ari', zh: '白羊座', latin: 'Aries', myth: '金羊毛的公羊', stars: [['Hamal',2.01,31.793,23.462,4500],['Sheratan',2.64,28.660,20.808,8200],['Mesarthim',3.88,28.382,19.294,8500],['Bharani',4.52,28.270,15.345,8200]], lines: [['Hamal','Sheratan'],['Sheratan','Mesarthim'],['Mesarthim','Bharani']] },
  { id: 'tau', zh: '金牛座', latin: 'Taurus', myth: '宙斯化身的公牛', stars: [['Aldebaran',0.85,4.599,16.509,3900],['Ain',3.53,4.477,19.180,4900],['Alcyone',2.87,3.791,24.105,13000],['Elnath',1.65,5.438,28.607,13600]], lines: [['Aldebaran','Ain'],['Ain','Alcyone'],['Alcyone','Elnath'],['Aldebaran','Elnath']] },
  { id: 'gem', zh: '雙子座', latin: 'Gemini', myth: '卡斯托耳與波呂克斯兄弟', stars: [['Castor',1.58,7.577,31.888,10200],['Pollux',1.14,7.755,28.026,4800],['Wasat',3.53,7.335,21.982,6400],['Mebsuta',3.06,6.732,25.131,4700],['Alhena',1.93,6.629,16.399,9200]], lines: [['Castor','Mebsuta'],['Mebsuta','Wasat'],['Wasat','Pollux'],['Wasat','Alhena']] },
  { id: 'cnc', zh: '巨蟹座', latin: 'Cancer', myth: '赫拉派來阻撓海克力士的巨蟹', stars: [['Acubens',4.26,8.975,11.858,9500],['Altarf',3.94,8.275,9.185,4200],['Asellus Borealis',4.66,8.745,18.154,5000],['Asellus Australis',3.94,8.721,21.468,4900]], lines: [['Altarf','Acubens'],['Acubens','Asellus Borealis'],['Asellus Borealis','Asellus Australis'],['Asellus Australis','Altarf']] },
  { id: 'leo', zh: '獅子座', latin: 'Leo', myth: '涅墨亞獅子', stars: [['Regulus',1.35,10.140,11.967,12400],['Algieba',2.08,10.333,19.841,4500],['Zosma',2.56,11.235,20.524,8500],['Chertan',3.34,11.237,15.429,10000],['Denebola',2.14,11.818,14.572,8500]], lines: [['Regulus','Algieba'],['Algieba','Zosma'],['Zosma','Chertan'],['Chertan','Regulus'],['Chertan','Denebola']] },
  { id: 'vir', zh: '室女座', latin: 'Virgo', myth: '常與豐收女神得墨忒耳或阿斯特賴亞相連', stars: [['Spica',0.97,13.420,-11.161,22000],['Zavijava',3.61,11.845,1.765,8600],['Porrima',2.74,12.694,-1.449,7100],['Heze',3.38,12.332,-0.666,22000],['Vindemiatrix',2.85,13.036,10.959,5100]], lines: [['Zavijava','Porrima'],['Porrima','Heze'],['Heze','Spica'],['Porrima','Vindemiatrix']] },
  { id: 'lib', zh: '天秤座', latin: 'Libra', myth: '正義女神手中的天秤', stars: [['Zubenelgenubi',2.75,14.848,-16.041,8300],['Zubeneschamali',2.61,15.283,-9.383,12000],['Zubenelhakrabi',3.91,15.592,-14.790,4200],['Brachium',4.92,15.068,-25.281,7000]], lines: [['Zubenelgenubi','Zubeneschamali'],['Zubeneschamali','Zubenelhakrabi'],['Zubenelhakrabi','Brachium'],['Brachium','Zubenelgenubi']] },
  { id: 'sco', zh: '天蠍座', latin: 'Scorpius', myth: '擊倒獵戶俄里翁的蠍子', stars: [['Dschubba',2.29,16.006,-22.622,22000],['Acrab',2.62,16.091,-19.805,26000],['Antares',1.06,16.490,-26.432,3600],['Sargas',1.86,17.622,-42.997,6700],['Shaula',1.62,17.560,-37.104,25000],['Lesath',2.70,17.513,-37.295,16000]], lines: [['Acrab','Dschubba'],['Dschubba','Antares'],['Antares','Sargas'],['Sargas','Shaula'],['Shaula','Lesath']] },
  { id: 'sgr', zh: '人馬座', latin: 'Sagittarius', myth: '拉弓的半人馬射手', stars: [['Kaus Borealis',2.81,18.466,-25.421,7200],['Kaus Media',2.72,18.350,-29.828,9500],['Kaus Australis',1.79,18.403,-34.385,10000],['Nunki',2.02,18.921,-26.296,18000],['Ascella',2.59,19.044,-29.880,9000]], lines: [['Kaus Borealis','Kaus Media'],['Kaus Media','Kaus Australis'],['Kaus Media','Nunki'],['Nunki','Ascella'],['Ascella','Kaus Australis']] },
  { id: 'cap', zh: '摩羯座', latin: 'Capricornus', myth: '山羊與魚尾結合的海羊', stars: [['Dabih',3.08,20.350,-14.781,5000],['Algedi',3.58,20.301,-12.544,5000],['Baten Algiedi',3.05,20.864,-12.545,5200],['Nashira',3.68,21.668,-16.662,4400],['Deneb Algedi',2.85,21.784,-16.127,7000]], lines: [['Dabih','Algedi'],['Algedi','Baten Algiedi'],['Baten Algiedi','Nashira'],['Nashira','Deneb Algedi'],['Deneb Algedi','Baten Algiedi']] },
  { id: 'aqr', zh: '寶瓶座', latin: 'Aquarius', myth: '向大地傾倒天水的伽倪墨得斯', stars: [['Albali',3.77,20.795,-9.495,5500],['Sadalsuud',2.91,21.526,-5.571,5600],['Sadalmelik',2.95,22.096,-0.319,4500],['Skat',3.27,22.361,-1.387,8200],['Ancha',4.17,22.281,-7.783,7000]], lines: [['Albali','Sadalsuud'],['Sadalsuud','Sadalmelik'],['Sadalmelik','Skat'],['Skat','Ancha'],['Ancha','Sadalsuud']] },
  { id: 'psc', zh: '雙魚座', latin: 'Pisces', myth: '阿芙蘿黛蒂與厄洛斯化魚逃離怪物', stars: [['Torcular',4.26,0.811,7.585,5000],['Kullat Nunu',4.44,0.343,8.190,5000],['Alrescha',3.82,2.034,2.763,8000],['Fumalsamakah',4.53,1.525,15.345,4900],['Revati',3.62,1.691,15.350,9000]], lines: [['Torcular','Kullat Nunu'],['Kullat Nunu','Alrescha'],['Alrescha','Fumalsamakah'],['Fumalsamakah','Revati']] }
];

window.constellationStars = zodiac.flatMap(({id, zh, latin, stars}) => stars.map(([name,magnitude,ra,dec,temperature]) => ({id:`${id}-${name.toLowerCase().replaceAll(' ','-')}`,constellation:zh,latin,name,magnitude,ra,dec,temperature})));

AFRAME.registerComponent('star-field', { schema:{count:{type:'int',default:112},radius:{type:'number',default:.5},seed:{type:'int',default:240311}}, init(){ const {count,radius,seed}=this.data, random=seededRandom(seed), positions=new Float32Array(count*3), colors=new Float32Array(count*3); for(let i=0;i<count;i+=1){const z=random()*2-1,theta=random()*Math.PI*2,ring=Math.sqrt(1-z*z),x=radius*ring*Math.cos(theta),y=radius*z,zp=radius*ring*Math.sin(theta),mag=1+Math.pow(random(),.43)*4.5,intensity=THREE.MathUtils.mapLinear(mag,5.5,1,.3,.85),warmth=random();positions.set([x,y,zp],i*3);colors.set([intensity,intensity*(.94+warmth*.06),intensity*(.92+(1-warmth)*.08)],i*3);} const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));this.texture=createStarTexture();this.points=new THREE.Points(geometry,new THREE.PointsMaterial({map:this.texture,size:5.5,sizeAttenuation:false,vertexColors:true,transparent:true,opacity:.72,alphaTest:.03,depthWrite:false,blending:THREE.AdditiveBlending}));this.el.setObject3D('stars',this.points);},remove(){if(this.points){this.points.geometry.dispose();this.points.material.dispose();this.texture.dispose();this.el.removeObject3D('stars');}}});

AFRAME.registerComponent('zodiac-layer', { init(){this.root=new THREE.Group();this.starGroup=new THREE.Group();this.lineGroup=new THREE.Group();this.labelGroup=new THREE.Group();this.root.add(this.lineGroup,this.starGroup,this.labelGroup);this.el.setObject3D('zodiac',this.root);this.texture=createStarTexture();zodiac.forEach(c=>this.addConstellation(c));this.setLabels(false);},addConstellation(c){const points=new Map();let centre=new THREE.Vector3();c.stars.forEach(([name,magnitude,ra,dec,temperature])=>{const p=skyPosition(ra,dec,.496);points.set(name,p);centre.add(p);const star=new THREE.Sprite(new THREE.SpriteMaterial({map:this.texture,color:temperatureColor(temperature),transparent:true,opacity:.98,depthWrite:false,blending:THREE.AdditiveBlending}));star.scale.setScalar(THREE.MathUtils.mapLinear(Math.min(magnitude,5),5,.8,.008,.026));star.position.copy(p);star.userData={constellation:c,name,magnitude,ra,dec,temperature};this.starGroup.add(star);});c.lines.forEach(([from,to])=>{const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([points.get(from),points.get(to)]),new THREE.LineBasicMaterial({color:0xe5cc88,transparent:true,opacity:.55,depthWrite:false}));line.userData.constellation=c.id;this.lineGroup.add(line);});centre.normalize().multiplyScalar(.49);const label=makeLabel(`${c.zh}  ${c.latin}`);label.position.copy(centre);label.userData.constellation=c.id;this.labelGroup.add(label);},setLines(v){this.lineGroup.visible=v;},setLabels(v){this.labelGroup.visible=v;},focus(id){this.lineGroup.children.forEach(l=>{l.material.opacity=l.userData.constellation===id?.95:.16;});this.starGroup.children.forEach(s=>{s.material.opacity=s.userData.constellation.id===id?1:.3;});},resetFocus(){this.lineGroup.children.forEach(l=>{l.material.opacity=.55;});this.starGroup.children.forEach(s=>{s.material.opacity=.98;});},remove(){this.root.traverse(item=>{if(item.geometry)item.geometry.dispose();if(item.material)item.material.dispose();});this.texture.dispose();this.el.removeObject3D('zodiac');}});

function skyPosition(ra,dec,r){const a=THREE.MathUtils.degToRad(ra*15),d=THREE.MathUtils.degToRad(dec);return new THREE.Vector3(r*Math.cos(d)*Math.sin(a),r*Math.sin(d),-r*Math.cos(d)*Math.cos(a));}
function temperatureColor(k){const t=k/100;let r,g,b;if(t<=66){r=255;g=99.47*Math.log(t)-161.12;b=t<=19?0:138.52*Math.log(t-10)-305.04;}else{r=329.7*Math.pow(t-60,-.133);g=288.12*Math.pow(t-60,-.076);b=255;}return new THREE.Color(`rgb(${clamp(r)},${clamp(g)},${clamp(b)})`);}
function clamp(n){return Math.max(0,Math.min(255,Math.round(n)));}
function createStarTexture(){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.16,'rgba(255,255,255,1)');g.addColorStop(.42,'rgba(220,235,255,.58)');g.addColorStop(1,'rgba(210,230,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
function makeLabel(text){const c=document.createElement('canvas');c.width=768;c.height=96;const x=c.getContext('2d');x.font='34px "PingFang TC", sans-serif';x.fillStyle='rgba(242,232,197,.92)';x.textAlign='center';x.fillText(text,384,61);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));s.scale.set(.16,.02,1);return s;}
function seededRandom(seed){let value=seed>>>0;return()=>{value+=0x6D2B79F5;let t=value;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}

window.addEventListener('DOMContentLoaded',()=>{const entity=document.querySelector('#zodiac'),lineToggle=document.querySelector('#toggle-lines'),labelToggle=document.querySelector('#toggle-labels'),select=document.querySelector('#constellation-select'),detail=document.querySelector('#constellation-detail'),layer=()=>entity.components['zodiac-layer'];zodiac.forEach(({id,zh,latin})=>{const o=document.createElement('option');o.value=id;o.textContent=`${zh} · ${latin}`;select.append(o);});const show=id=>{const item=zodiac.find(v=>v.id===id);if(!item){detail.innerHTML='<p>選取一個星座，查看主星的星等、色溫與 J2000 座標。</p>';layer().resetFocus();return;}layer().focus(id);detail.innerHTML=`<p class="detail-title">${item.zh} <i>${item.latin}</i></p><p class="myth">${item.myth}</p><div class="star-list">${item.stars.map(([name,mag,ra,dec,temp])=>`<div><b>${name}</b><span>${mag.toFixed(2)} 等 · ${temp.toLocaleString()} K</span><small>RA ${ra.toFixed(3)}h · Dec ${dec.toFixed(3)}°</small></div>`).join('')}</div>`;};lineToggle.addEventListener('change',()=>layer().setLines(lineToggle.checked));labelToggle.addEventListener('change',()=>layer().setLabels(labelToggle.checked));select.addEventListener('change',()=>show(select.value));});
// Observer location: Tamsui CWA station (25.164889° N, 121.448906° E).
// The 1 cm sphere is treated as Earth; its surface normal is the local zenith.
const observerLocation = {
  latitude: 25.164889,
  longitude: 121.448906,
  earthRadius: 0.01,
  elevation: 0.0004
};

function observerPosition({ latitude, longitude, earthRadius, elevation }) {
  const radius = earthRadius + elevation;
  const latitudeRadians = THREE.MathUtils.degToRad(latitude);
  const longitudeRadians = THREE.MathUtils.degToRad(longitude);
  return new THREE.Vector3(
    radius * Math.cos(latitudeRadians) * Math.sin(longitudeRadians),
    radius * Math.sin(latitudeRadians),
    -radius * Math.cos(latitudeRadians) * Math.cos(longitudeRadians)
  );
}

// look-controls rewrites the camera's rotation every frame, so the local
// horizon frame lives on the rig: rig +Y = zenith, -Z = north, +X = east.
// look-controls then pans around the local zenith instead of the celestial pole.
function setTamsuiZenithView() {
  const rig = document.querySelector('#camera-rig');
  const camera = document.querySelector('#camera');
  if (!rig || !camera) return;

  const position = observerPosition(observerLocation);
  rig.object3D.position.copy(position);

  const zenith = position.clone().normalize();
  const north = new THREE.Vector3(0, 1, 0).addScaledVector(zenith, -zenith.y).normalize();
  const east = new THREE.Vector3().crossVectors(north, zenith).normalize();
  const south = north.clone().negate();
  rig.object3D.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(east, zenith, south));

  // Face south, then tilt up to the zenith so local north is at the top of the screen.
  const controls = camera.components['look-controls'];
  if (controls) {
    controls.yawObject.rotation.set(0, Math.PI, 0);
    controls.pitchObject.rotation.set(Math.PI / 2, 0, 0);
  } else {
    camera.object3D.rotation.set(Math.PI / 2, Math.PI, 0, 'YXZ');
  }
}

AFRAME.registerComponent('earth-surface', {
  init() {
    const geometry = new THREE.SphereGeometry(observerLocation.earthRadius, 192, 96);
    const material = new THREE.MeshBasicMaterial({ color: '#4f9a3f' });
    this.earth = new THREE.Mesh(geometry, material);
    this.el.setObject3D('earth-surface', this.earth);
  },
  remove() {
    this.earth.geometry.dispose();
    this.earth.material.dispose();
    this.el.removeObject3D('earth-surface');
  }
});

AFRAME.registerComponent('reference-lines', {
  init() {
    this.root = new THREE.Group();
    this.ecliptic = makeReferenceRing(0.492, THREE.MathUtils.degToRad(23.439), '#d8bd76');
    this.equator = makeReferenceRing(0.491, 0, '#aec9ed');
    this.ecliptic.visible = true;
    this.equator.visible = false;
    this.root.add(this.ecliptic, this.equator);
    this.el.setObject3D('reference-lines', this.root);
  },
  setEcliptic(visible) { this.ecliptic.visible = visible; },
  setEquator(visible) { this.equator.visible = visible; },
  remove() {
    this.root.traverse(item => {
      if (item.geometry) item.geometry.dispose();
      if (item.material) item.material.dispose();
    });
    this.el.removeObject3D('reference-lines');
  }
});

// Great circle tilted about the equinox axis (RA 0h, -Z), using the same
// frame as skyPosition(): angle is ecliptic longitude when tilt is the obliquity.
function makeReferenceRing(radius, tilt, color) {
  const points = [];
  for (let step = 0; step <= 160; step += 1) {
    const angle = (step / 160) * Math.PI * 2;
    points.push(new THREE.Vector3(
      radius * Math.sin(angle) * Math.cos(tilt),
      radius * Math.sin(angle) * Math.sin(tilt),
      -radius * Math.cos(angle)
    ));
  }
  return new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(points),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.58, depthWrite: false })
  );
}

function createReferenceControls(scene) {
  const dock = document.createElement('nav');
  dock.className = 'reference-controls';
  dock.setAttribute('aria-label', '天球與地面顯示控制');
  const controls = [
    { key: 'ecliptic', label: '天球黃道參考線', active: true, icon: '<ellipse cx="12" cy="12" rx="8.5" ry="3.4" transform="rotate(-23 12 12)"/><path d="M4 14.5 20 9.5"/>' },
    { key: 'equator', label: '天球赤道參考線', active: false, icon: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16"/>' },
    { key: 'ground', label: '地面', active: true, icon: '<path d="M4 15a8 8 0 0 1 16 0"/><path d="M3 15h18"/><path d="M7 18h10"/>' }
  ];
  const state = Object.fromEntries(controls.map(control => [control.key, control.active]));

  controls.forEach(control => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'reference-toggle';
    button.dataset.reference = control.key;
    button.setAttribute('aria-label', control.label);
    button.title = control.label;
    button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${control.icon}</svg>`;
    updateReferenceButton(button, state[control.key]);
    button.addEventListener('click', () => {
      state[control.key] = !state[control.key];
      updateReferenceButton(button, state[control.key]);
      const references = scene.components['reference-lines'];
      if (control.key === 'ecliptic') references.setEcliptic(state.ecliptic);
      if (control.key === 'equator') references.setEquator(state.equator);
      if (control.key === 'ground') scene.components['earth-surface'].earth.visible = state.ground;
    });
    dock.append(button);
  });
  document.querySelector('.experience').append(dock);
}

function updateReferenceButton(button, active) {
  button.classList.toggle('is-active', active);
  button.setAttribute('aria-pressed', String(active));
}

window.addEventListener('DOMContentLoaded', () => {
  const scene = document.querySelector('#star-scene');
  document.querySelector('#camera').setAttribute('camera', 'near: 0.00001; far: 2');
  scene.setAttribute('earth-surface', '');
  scene.setAttribute('reference-lines', '');
  createReferenceControls(scene);
  const orient = () => requestAnimationFrame(setTamsuiZenithView);
  const ready = () => {
    orient();
    document.querySelector('.reference-controls').append(createVrboxToggle(scene, orient));
  };
  if (scene.hasLoaded) ready();
  else scene.addEventListener('loaded', ready, { once: true });
  document.querySelector('#reset-view').addEventListener('click', orient);
});

// ---------------------------------------------------------------------------
// VR Box mode: side-by-side stereo for phone headsets, driven by the gyroscope.
// ---------------------------------------------------------------------------

// Eye separation at the scene's scale: 0.064 m eyes on a 1.6 m person,
// scaled to the 0.0004 m observer height.
const VRBOX_EYE_SEPARATION = 0.000016;

function installStereoRenderer(scene) {
  const renderer = scene.renderer;
  const renderMono = renderer.render.bind(renderer);
  const stereo = new THREE.StereoCamera();
  const size = new THREE.Vector2();
  stereo.aspect = 0.5;
  stereo.eyeSep = VRBOX_EYE_SEPARATION;

  const state = { enabled: false };
  renderer.render = (object, camera) => {
    if (!state.enabled || renderer.xr.isPresenting) {
      renderMono(object, camera);
      return;
    }
    if (object.matrixWorldAutoUpdate !== false) object.updateMatrixWorld();
    if (camera.parent === null && camera.matrixWorldAutoUpdate !== false) camera.updateMatrixWorld();
    stereo.update(camera);
    renderer.getSize(size);
    const half = size.width / 2;
    renderer.setScissorTest(true);
    renderer.setScissor(0, 0, half, size.height);
    renderer.setViewport(0, 0, half, size.height);
    renderMono(object, stereo.cameraL);
    renderer.setScissor(half, 0, half, size.height);
    renderer.setViewport(half, 0, half, size.height);
    renderMono(object, stereo.cameraR);
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, size.width, size.height);
  };
  return state;
}

// Turns DeviceOrientation angles into a camera quaternion in the rig's local
// horizon frame (+Y zenith, -Z north, +X east). Same maths as three.js's
// DeviceOrientationControls.
const gyroEuler = new THREE.Euler();
const gyroScreenTwist = new THREE.Quaternion();
const gyroLookForward = new THREE.Quaternion(-Math.sqrt(0.5), 0, 0, Math.sqrt(0.5));
const gyroZAxis = new THREE.Vector3(0, 0, 1);

function deviceOrientationQuaternion(target, alpha, beta, gamma, screenAngle) {
  gyroEuler.set(beta, alpha, -gamma, 'YXZ');
  target.setFromEuler(gyroEuler);
  target.multiply(gyroLookForward);
  target.multiply(gyroScreenTwist.setFromAxisAngle(gyroZAxis, -screenAngle));
  return target;
}

function screenAngle() {
  const angle = screen.orientation ? screen.orientation.angle : window.orientation;
  return THREE.MathUtils.degToRad(Number(angle) || 0);
}

function createGyroTracker(camera) {
  let listening = null;
  let headingOffset = null;
  let onFirstReading = null;

  const handle = event => {
    if (event.alpha === null || event.beta === null || event.gamma === null) return;
    let alpha = event.alpha;
    // iOS reports alpha from an arbitrary start; webkitCompassHeading gives
    // the heading clockwise from north, so align once to true north.
    if (typeof event.webkitCompassHeading === 'number') {
      if (headingOffset === null) headingOffset = (360 - event.webkitCompassHeading) - alpha;
      alpha += headingOffset;
    }
    if (onFirstReading) {
      onFirstReading();
      onFirstReading = null;
    }
    deviceOrientationQuaternion(
      camera.object3D.quaternion,
      THREE.MathUtils.degToRad(alpha),
      THREE.MathUtils.degToRad(event.beta),
      THREE.MathUtils.degToRad(event.gamma),
      screenAngle()
    );
  };

  return {
    start(firstReading) {
      if (listening) return;
      headingOffset = null;
      onFirstReading = firstReading;
      // Android Chrome sends north-referenced angles on deviceorientationabsolute.
      listening = 'ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation';
      window.addEventListener(listening, handle);
    },
    stop() {
      if (!listening) return;
      window.removeEventListener(listening, handle);
      listening = null;
      onFirstReading = null;
    }
  };
}

// iOS 13+ only grants motion sensors from inside a user gesture.
function requestOrientationPermission() {
  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
    return DeviceOrientationEvent.requestPermission().then(result => result === 'granted').catch(() => false);
  }
  return Promise.resolve(true);
}

function enterFullscreenLandscape() {
  const root = document.documentElement;
  if (!root.requestFullscreen || document.fullscreenElement) return;
  root.requestFullscreen({ navigationUI: 'hide' })
    .then(() => screen.orientation && screen.orientation.lock ? screen.orientation.lock('landscape') : null)
    .catch(() => {});
}

function exitFullscreen() {
  if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock();
  if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
}

function createVrboxToggle(scene, onExit) {
  const camera = document.querySelector('#camera');
  const stereo = installStereoRenderer(scene);
  const gyro = createGyroTracker(camera);
  let wakeLock = null;
  let active = false;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'reference-toggle vrbox-toggle';
  button.dataset.reference = 'vrbox';
  button.setAttribute('aria-label', 'VR Box 模式');
  button.title = 'VR Box 模式';
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 8.5h17v8h-5.2l-1.9-2.6a1.2 1.2 0 0 0-1.9 0l-1.9 2.6H3.5z"/><circle cx="8" cy="12.2" r="1.6"/><circle cx="16" cy="12.2" r="1.6"/></svg>';
  updateReferenceButton(button, false);

  const setActive = next => {
    active = next;
    updateReferenceButton(button, active);
    document.body.classList.toggle('vrbox-mode', active);
    stereo.enabled = active;

    if (active) {
      // Touch dragging stays as a fallback until the gyroscope reports in.
      gyro.start(() => camera.setAttribute('look-controls', 'enabled', false));
      enterFullscreenLandscape();
      if (navigator.wakeLock) navigator.wakeLock.request('screen').then(lock => { wakeLock = lock; }).catch(() => {});
    } else {
      gyro.stop();
      camera.setAttribute('look-controls', 'enabled', true);
      exitFullscreen();
      if (wakeLock) wakeLock.release().catch(() => {});
      wakeLock = null;
      onExit();
    }
    window.dispatchEvent(new Event('resize'));
  };

  button.addEventListener('click', () => {
    if (active) {
      setActive(false);
      return;
    }
    // Ask for the sensors first, while still inside the tap.
    requestOrientationPermission().then(() => setActive(true));
  });

  return button;
}
