import React, { useState, useEffect, useRef, useCallback } from 'react';

// ══════════════════════════════════════════════════════════════════════
// CONSTANTES
// ══════════════════════════════════════════════════════════════════════
const SEQ = ['azul', 'verde', 'azul', 'amarilla', 'verde', 'naranja', 'azul', 'dorada'];

const HINTS = {
  azul:    '🔵 ¡Levanta y dobla la rodilla izquierda!',
  verde:   '🟢 ¡Extiende la pierna izquierda al frente, recta!',
  amarilla:'🟡 ¡Abre la pierna izquierda hacia el costado!',
  naranja: '🟠 ¡Sentadilla profunda — dobla ambas rodillas!',
  dorada:  '⭐ ¡Dobla las dos rodillas al mismo tiempo!',
};

const STAR_SVG = {
  azul:    `<svg viewBox="0 0 80 80" width="46" height="46"><defs><filter id="gs"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><polygon points="40,4 49,28 76,28 54,46 63,72 40,55 17,72 26,46 4,28 31,28" fill="#80E8FF" stroke="#00AAEE" stroke-width="1.5" filter="url(#gs)"/><polygon points="40,10 47,28 66,28 52,40 58,60 40,48 22,60 28,40 14,28 33,28" fill="white" opacity=".5"/><circle cx="34" cy="38" r="3.5" fill="#003366"/><circle cx="46" cy="38" r="3.5" fill="#003366"/><circle cx="35" cy="37" r="1.2" fill="white"/><circle cx="47" cy="37" r="1.2" fill="white"/><path d="M32 46 Q40 52 48 46" fill="none" stroke="#003366" stroke-width="2" stroke-linecap="round"/><ellipse cx="29" cy="44" rx="4" ry="2.5" fill="#FF8080" opacity=".5"/><ellipse cx="51" cy="44" rx="4" ry="2.5" fill="#FF8080" opacity=".5"/></svg>`,
  verde:   `<svg viewBox="0 0 80 80" width="46" height="46"><defs><filter id="gg"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><polygon points="40,4 49,28 76,28 54,46 63,72 40,55 17,72 26,46 4,28 31,28" fill="#80FFB8" stroke="#00AA55" stroke-width="1.5" filter="url(#gg)"/><polygon points="40,10 47,28 66,28 52,40 58,60 40,48 22,60 28,40 14,28 33,28" fill="white" opacity=".5"/><circle cx="34" cy="38" r="3.5" fill="#003322"/><circle cx="46" cy="38" r="3.5" fill="#003322"/><circle cx="35" cy="37" r="1.2" fill="white"/><circle cx="47" cy="37" r="1.2" fill="white"/><path d="M32 46 Q40 52 48 46" fill="none" stroke="#003322" stroke-width="2" stroke-linecap="round"/><ellipse cx="29" cy="44" rx="4" ry="2.5" fill="#FF8080" opacity=".5"/><ellipse cx="51" cy="44" rx="4" ry="2.5" fill="#FF8080" opacity=".5"/></svg>`,
  amarilla:`<svg viewBox="0 0 80 80" width="46" height="46"><defs><filter id="gy"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><polygon points="40,4 49,28 76,28 54,46 63,72 40,55 17,72 26,46 4,28 31,28" fill="#FFF176" stroke="#CC8800" stroke-width="1.5" filter="url(#gy)"/><polygon points="40,10 47,28 66,28 52,40 58,60 40,48 22,60 28,40 14,28 33,28" fill="white" opacity=".5"/><circle cx="34" cy="38" r="3.5" fill="#4A2000"/><circle cx="46" cy="38" r="3.5" fill="#4A2000"/><circle cx="35" cy="37" r="1.2" fill="white"/><circle cx="47" cy="37" r="1.2" fill="white"/><path d="M32 46 Q40 52 48 46" fill="none" stroke="#4A2000" stroke-width="2" stroke-linecap="round"/><ellipse cx="29" cy="44" rx="4" ry="2.5" fill="#FF8080" opacity=".5"/><ellipse cx="51" cy="44" rx="4" ry="2.5" fill="#FF8080" opacity=".5"/></svg>`,
  naranja: `<svg viewBox="0 0 80 80" width="46" height="46"><defs><filter id="go"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><polygon points="40,4 49,28 76,28 54,46 63,72 40,55 17,72 26,46 4,28 31,28" fill="#FFBB60" stroke="#CC5500" stroke-width="1.5" filter="url(#go)"/><polygon points="40,10 47,28 66,28 52,40 58,60 40,48 22,60 28,40 14,28 33,28" fill="white" opacity=".5"/><circle cx="34" cy="38" r="3.5" fill="#4A1500"/><circle cx="46" cy="38" r="3.5" fill="#4A1500"/><circle cx="35" cy="37" r="1.2" fill="white"/><circle cx="47" cy="37" r="1.2" fill="white"/><path d="M32 46 Q40 52 48 46" fill="none" stroke="#4A1500" stroke-width="2" stroke-linecap="round"/><ellipse cx="29" cy="44" rx="4" ry="2.5" fill="#FF8080" opacity=".5"/><ellipse cx="51" cy="44" rx="4" ry="2.5" fill="#FF8080" opacity=".5"/></svg>`,
  dorada:  `<svg viewBox="0 0 80 80" width="50" height="50"><defs><filter id="gd"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><polygon points="40,2 50,28 78,28 56,46 65,74 40,57 15,74 24,46 2,28 30,28" fill="#FFD600" stroke="#FF8800" stroke-width="2" filter="url(#gd)"/><polygon points="40,9 48,28 68,28 53,40 60,62 40,50 20,62 27,40 12,28 32,28" fill="#FFE833"/><circle cx="33" cy="38" r="4" fill="#4A2000"/><circle cx="47" cy="38" r="4" fill="#4A2000"/><circle cx="34.5" cy="36.5" r="1.5" fill="white"/><circle cx="48.5" cy="36.5" r="1.5" fill="white"/><path d="M30 48 Q40 57 50 48" fill="none" stroke="#4A2000" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="27" cy="46" rx="5" ry="3" fill="#FF8080" opacity=".6"/><ellipse cx="53" cy="46" rx="5" ry="3" fill="#FF8080" opacity=".6"/></svg>`,
};

const STAR_STYLE = {
  azul:    { bg: 'radial-gradient(circle at 35% 35%,#80E8FF,#0070C0)', glow: '#00D4FF' },
  verde:   { bg: 'radial-gradient(circle at 35% 35%,#80FFB8,#006830)', glow: '#00E676' },
  amarilla:{ bg: 'radial-gradient(circle at 35% 35%,#FFF176,#C07800)', glow: '#FFD600' },
  naranja: { bg: 'radial-gradient(circle at 35% 35%,#FFBB60,#A03800)', glow: '#FF8C00' },
  dorada:  { bg: 'radial-gradient(circle at 35% 35%,#FFE566,#B06000)', glow: '#FFD600' },
};

const PCOLS = {
  azul:    ['#00D4FF','#80E8FF','#ffffff'],
  verde:   ['#00E676','#80FFB8','#ffffff'],
  amarilla:['#FFD600','#FFF176','#ffffff'],
  naranja: ['#FF8C00','#FFBB60','#ffffff'],
  dorada:  ['#FFD600','#FFE566','#ffffff']
};

const CONN = [[5,6],[5,7],[7,9],[6,8],[8,10],[5,11],[6,12],[11,12],[11,13],[13,15],[12,14],[14,16]];

const AC = {
  calc(A, B, C) {
    const AB = { x: A.x - B.x, y: A.y - B.y };
    const CB = { x: C.x - B.x, y: C.y - B.y };
    const dot = AB.x * CB.x + AB.y * CB.y;
    const m = Math.sqrt(AB.x ** 2 + AB.y ** 2) * Math.sqrt(CB.x ** 2 + CB.y ** 2);
    if (m === 0) return null;
    return Math.round(Math.acos(Math.max(-1, Math.min(1, dot / m))) * (180 / Math.PI));
  }
};

const REFS = {
  azul:{
    titulo:'🔵 Estrella AZUL — Doblar la rodilla',
    desc:'Levanta una rodilla doblándola hacia arriba, como si quisieras tocar tu pecho con la rodilla.',
    pasos:'① Párate derecho con los pies juntos\n② Levanta la rodilla izquierda doblándola\n③ El muslo queda paralelo al suelo\n④ Mantén el equilibrio con el otro pie',
    svg:`<circle cx="80" cy="22" r="14" fill="none" stroke="#00D4FF" stroke-width="2.5"/><line x1="80" y1="36" x2="80" y2="100" stroke="#00D4FF" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="55" x2="50" y2="78" stroke="#00D4FF" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="55" x2="110" y2="78" stroke="#00D4FF" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="100" x2="96" y2="155" stroke="#00D4FF" stroke-width="2.5" stroke-linecap="round"/><line x1="96" y1="155" x2="100" y2="200" stroke="#00D4FF" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="100" x2="58" y2="130" stroke="#FFD600" stroke-width="3" stroke-linecap="round"/><line x1="58" y1="130" x2="72" y2="155" stroke="#FFD600" stroke-width="3" stroke-linecap="round"/><circle cx="58" cy="130" r="7" fill="#FFD600" opacity=".9"/><path d="M38 130 Q28 115 38 105" fill="none" stroke="#00D4FF" stroke-width="2" stroke-dasharray="4 3"/><polygon points="38,105 32,112 44,112" fill="#00D4FF"/>`
  },
  verde:{
    titulo:'🟢 Estrella VERDE — Extender la pierna',
    desc:'Extiende completamente una pierna hacia adelante, manteniéndola recta. Como dar un gran paso al frente sin apoyarla.',
    pasos:'① Párate derecho con los pies juntos\n② Extiende la pierna izquierda al frente\n③ La pierna debe quedar completamente recta\n④ El pie apunta levemente hacia arriba',
    svg:`<circle cx="80" cy="22" r="14" fill="none" stroke="#00E676" stroke-width="2.5"/><line x1="80" y1="36" x2="80" y2="100" stroke="#00E676" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="55" x2="50" y2="78" stroke="#00E676" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="55" x2="110" y2="78" stroke="#00E676" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="100" x2="96" y2="155" stroke="#00E676" stroke-width="2.5" stroke-linecap="round"/><line x1="96" y1="155" x2="100" y2="200" stroke="#00E676" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="100" x2="52" y2="120" stroke="#FFD600" stroke-width="3" stroke-linecap="round"/><line x1="52" y1="120" x2="24" y2="140" stroke="#FFD600" stroke-width="3" stroke-linecap="round"/><circle cx="52" cy="120" r="7" fill="#FFD600" opacity=".9"/>`
  },
  amarilla:{
    titulo:'🟡 Estrella AMARILLA — Abrir la pierna',
    desc:'Abre una pierna hacia el lado, alejándola del cuerpo. Como hacer una "V" con las piernas pero solo con una.',
    pasos:'① Párate derecho con los pies juntos\n② Mueve la pierna izquierda hacia el costado\n③ Sepárala al menos 45 cm del pie derecho\n④ Mantén ambas piernas rectas',
    svg:`<circle cx="80" cy="22" r="14" fill="none" stroke="#FFD600" stroke-width="2.5"/><line x1="80" y1="36" x2="80" y2="100" stroke="#FFD600" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="55" x2="50" y2="78" stroke="#FFD600" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="55" x2="110" y2="78" stroke="#FFD600" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="100" x2="94" y2="160" stroke="#FFD600" stroke-width="2.5" stroke-linecap="round"/><line x1="94" y1="160" x2="97" y2="200" stroke="#FFD600" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="100" x2="44" y2="155" stroke="#FF8C00" stroke-width="3" stroke-linecap="round"/><line x1="44" y1="155" x2="36" y2="200" stroke="#FF8C00" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="155" r="7" fill="#FF8C00" opacity=".9"/>`
  },
  naranja:{
    titulo:'🟠 Estrella NARANJA — Sentadilla profunda',
    desc:'Haz una sentadilla: dobla AMBAS rodillas hasta que tus muslos queden casi paralelos al suelo.',
    pasos:'① Pies al ancho de los hombros\n② Baja doblando las dos rodillas\n③ Muslos horizontales al suelo\n④ Espalda recta, pecho arriba',
    svg:`<circle cx="80" cy="22" r="14" fill="none" stroke="#FF8C00" stroke-width="2.5"/><line x1="80" y1="36" x2="80" y2="90" stroke="#FF8C00" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="55" x2="52" y2="72" stroke="#FF8C00" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="55" x2="108" y2="72" stroke="#FF8C00" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="90" x2="56" y2="120" stroke="#FFD600" stroke-width="3" stroke-linecap="round"/><line x1="80" y1="90" x2="104" y2="120" stroke="#FFD600" stroke-width="3" stroke-linecap="round"/><line x1="56" y1="120" x2="50" y2="170" stroke="#FFD600" stroke-width="3" stroke-linecap="round"/><line x1="104" y1="120" x2="110" y2="170" stroke="#FFD600" stroke-width="3" stroke-linecap="round"/><circle cx="56" cy="120" r="7" fill="#FFD600" opacity=".9"/><circle cx="104" cy="120" r="7" fill="#FFD600" opacity=".9"/>`
  },
  dorada:{
    titulo:'⭐ Estrella DORADA — Coordinación bilateral',
    desc:'Dobla AMBAS rodillas al mismo tiempo, de forma controlada y sincronizada.',
    pasos:'① Pies al ancho de los hombros\n② Dobla las dos rodillas simultáneamente\n③ Baja despacio y controlado\n④ Ambas rodillas deben bajar igual',
    svg:`<circle cx="80" cy="18" r="13" fill="none" stroke="#FFD600" stroke-width="2.5"/><line x1="80" y1="31" x2="80" y2="88" stroke="#FFD600" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="52" x2="54" y2="68" stroke="#FFD600" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="52" x2="106" y2="68" stroke="#FFD600" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="88" x2="58" y2="118" stroke="#FFD600" stroke-width="3" stroke-linecap="round"/><line x1="80" y1="88" x2="102" y2="118" stroke="#FFD600" stroke-width="3" stroke-linecap="round"/><line x1="58" y1="118" x2="52" y2="165" stroke="#FFD600" stroke-width="3" stroke-linecap="round"/><line x1="102" y1="118" x2="108" y2="165" stroke="#FFD600" stroke-width="3" stroke-linecap="round"/><circle cx="58" cy="118" r="7" fill="#FFD600" opacity=".95"/><circle cx="102" cy="118" r="7" fill="#FFD600" opacity=".95"/><circle cx="80" cy="18" r="18" fill="none" stroke="rgba(255,215,0,0.3)" stroke-width="1.5"/><text x="18" y="148" fill="#FFD600" font-size="16" opacity=".9">✦</text><text x="128" y="148" fill="#FFD600" font-size="16" opacity=".9">✦</text>`
  }
};


// ══════════════════════════════════════════════════════════════════════
// JUEGO
// ══════════════════════════════════════════════════════════════════════
function loadScript(src, checkGlobalFn) {
  return new Promise((resolve, reject) => {
    if (checkGlobalFn()) {
      resolve();
      return;
    }
    const existingScript = document.querySelector(`script[src="${src}"]`);
    if (existingScript) {
      const handleLoad = () => {
        if (checkGlobalFn()) {
          resolve();
        } else {
          reject(new Error(`Script loaded but global check failed: ${src}`));
        }
      };
      existingScript.addEventListener('load', handleLoad);
      existingScript.addEventListener('error', (err) => reject(err));
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = () => {
      if (checkGlobalFn()) {
        resolve();
      } else {
        reject(new Error(`Script loaded but global check failed: ${src}`));
      }
    };
    s.onerror = (err) => reject(err);
    document.body.appendChild(s);
  });
}

async function loadLibraries() {
  try {
    await loadScript(
      "https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.11.0/dist/tf.min.js",
      () => window.tf && typeof window.tf.loadGraphModel === 'function'
    );
    await loadScript(
      "https://cdn.jsdelivr.net/npm/@tensorflow-models/pose-detection@2.1.3/dist/pose-detection.min.js",
      () => window.poseDetection && typeof window.poseDetection.createDetector === 'function'
    );
    return true;
  } catch (e) {
    console.error("Failed to load TensorFlow/MoveNet CDN libraries:", e);
    return false;
  }
}

const HOLD = 8;

function hexToRgba(hex, alpha) {
  if (!hex || !hex.startsWith('#')) return hex;
  let c = hex.substring(1);
  if (c.length === 3) {
    c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
  }
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function CazadorEstrellas({ setActivePage, currentUser }) {
  const [score, setScore] = useState(0);
  const [starIdx, setStarIdx] = useState(0);
  const [secs, setSecs] = useState(0);
  const [combo, setCombo] = useState(0);
  const [reps, setReps] = useState(0);
  const [level, setLevel] = useState(1);
  const [timerPct, setTimerPct] = useState(100);
  const [timerColor, setTimerColor] = useState('linear-gradient(90deg,#00D4FF,#7B4FE0,#FF4FA3)');
  const [hint, setHint] = useState('Inicia la cámara para comenzar ✨');
  
  // Camera state
  const [modelReady, setModelReady] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [camStatusText, setCamStatusText] = useState('⏳ Cargando modelo IA...');
  const [camStatusClass, setCamStatusClass] = useState('loading'); // loading, off, active, error, warn
  
  // Camera guide
  const [camGuide, setCamGuide] = useState({
    show: true,
    state: 'loading', // loading, nobody, face, legs, ready, error
    title: 'Cargando modelo de IA...',
    sub: 'Espera a que MoveNet esté listo',
    progress: 0
  });

  // Calibration
  const [isCalibrated, setIsCalibrated] = useState(false);
  const [neutralRod, setNeutralRod] = useState(null);
  const [thresholds, setThresholds] = useState(null);
  const [calibProgress, setCalibProgress] = useState(0);
  const [calibCounter, setCalibCounter] = useState('3');
  const [calibShow, setCalibShow] = useState(false);
  
  // Joint Angles
  const [angles, setAngles] = useState({
    rodIzq: null, rodDer: null, cadIzq: null, cadDer: null,
    sepIzq: 0, sepDer: 0, liftIzq: 0, liftDer: 0, kneeLiftIzq: 0, kneeLiftDer: 0
  });

  // Reference overlay
  const [refOverlay, setRefOverlay] = useState({
    show: false,
    title: '',
    desc: '',
    pasos: '',
    svg: '',
    countdown: 4
  });

  // HUD and other popups
  const [ptsAnim, setPtsAnim] = useState(null); // { val: '+20', id: Date.now() }
  const [showCombo, setShowCombo] = useState(false);
  const [comboText, setComboText] = useState('');
  const [gameOver, setGameOver] = useState(false);
  
  // Arena star pos
  const [starPos, setStarPos] = useState({ left: '40%', top: '40%' });
  const [starVisible, setStarVisible] = useState(false);
  const [starKey, setStarKey] = useState(0);

  // Audio Context initialized on user interaction
  const audioContextRef = useRef(null);

  // Canvas and video refs
  const videoRef = useRef(null);
  const poseCanvasRef = useRef(null);
  const bgCanvasRef = useRef(null);
  const partCanvasRef = useRef(null);
  const arenaRef = useRef(null);

  // Refs for tracking mutable states in loops
  const scoreRef = useRef(0);
  const starIdxRef = useRef(0);
  const gameOverRef = useRef(false);
  const repsRef = useRef(0);
  const comboRef = useRef(0);
  const isCameraActiveRef = useRef(false);
  const modelReadyRef = useRef(false);
  const thresholdsRef = useRef(null);

  // Keep references to intervals and animation frames
  const secsIvRef = useRef(null);
  const timerIvRef = useRef(null);
  const particlesRef = useRef([]);
  const bgStarsRef = useRef([]);
  const starTimeRef = useRef(0);
  const catchingRef = useRef(false);
  const holdFramesRef = useRef(0);
  const requestRef = useRef(null);
  const detectorRef = useRef(null);
  const streamRef = useRef(null);

  // Sync refs with states
  const secsRef = useRef(0);
  useEffect(() => { scoreRef.current = score; }, [score]);
  useEffect(() => { starIdxRef.current = starIdx; }, [starIdx]);
  useEffect(() => { repsRef.current = reps; }, [reps]);
  useEffect(() => { comboRef.current = combo; }, [combo]);
  useEffect(() => { secsRef.current = secs; }, [secs]);
  useEffect(() => { gameOverRef.current = gameOver; }, [gameOver]);
  useEffect(() => { thresholdsRef.current = thresholds; }, [thresholds]);

  // Load scripts on mount
  useEffect(() => {
    let active = true;
    const loadLibs = async () => {
      const success = await loadLibraries();
      if (!active) return;
      if (success) {
        initModel();
      } else {
        setCamStatusText('❌ Error al cargar modelo');
        setCamStatusClass('error');
        setCamGuide({
          show: true,
          state: 'error',
          title: 'Error al cargar modelo de IA',
          sub: 'No se pudieron descargar los scripts de TensorFlow.js',
          progress: 0
        });
      }
    };
    loadLibs();
    
    return () => {
      active = false;
      stopCamera();
      if (secsIvRef.current) clearInterval(secsIvRef.current);
      if (timerIvRef.current) clearInterval(timerIvRef.current);
    };
  }, []);

  const initPoseDetector = async () => {
    const tf = window.tf;
    const poseDetection = window.poseDetection;
    if (!tf || !poseDetection) return null;
    try {
      await tf.setBackend('webgl');
      await tf.ready();
    } catch (e) {
      await tf.setBackend('cpu');
      await tf.ready();
    }
    const detector = await poseDetection.createDetector(
      poseDetection.SupportedModels.MoveNet,
      { modelType: poseDetection.movenet.modelType.SINGLEPOSE_LIGHTNING, enableSmoothing: true }
    );
    return detector;
  };

  const initModel = async () => {
    setCamStatusText('⏳ Cargando MoveNet...');
    setCamStatusClass('loading');
    setCamGuide({
      show: true,
      state: 'loading',
      title: 'Cargando modelo de IA...',
      sub: 'TensorFlow.js + MoveNet',
      progress: 0
    });
    
    try {
      const detector = await initPoseDetector();
      if (detector) {
        detectorRef.current = detector;
        modelReadyRef.current = true;
        setModelReady(true);
        setCamStatusText('✓ Listo — haz clic en Iniciar');
        setCamStatusClass('off');
        setCamGuide({
          show: true,
          state: 'ready',
          title: 'Modelo listo',
          sub: 'Haz clic en ▶ Iniciar para validar piernas',
          progress: 1
        });
      } else {
        throw new Error("No se pudo crear el detector de poses");
      }
    } catch (err) {
      modelReadyRef.current = false;
      setModelReady(false);
      setCamStatusText('❌ Error al cargar modelo');
      setCamStatusClass('error');
      setCamGuide({
        show: true,
        state: 'error',
        title: 'Error al cargar modelo de IA',
        sub: err.message || String(err),
        progress: 0
      });
    }
  };

  const startCamera = async () => {
    if (!modelReadyRef.current) return;
    initAudio();
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: 'user' },
        audio: false
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await new Promise(res => videoRef.current.onloadedmetadata = res);
        videoRef.current.play();
      }
      
      setIsCameraActive(true);
      isCameraActiveRef.current = true;
      
      // Start Pose Detection Loop
      runPoseDetectionLoop();
      
      // Reset Leg Validator
      validatorRef.current = {
        phase: 'validating',
        stableSince: null,
        lastCenter: null,
        autoStarted: false,
        needMs: 2500,
        conf: 0.32,
        stillPx: 42
      };
      
      setIsCalibrated(false);
      setStarVisible(false);
      
      setCamStatusText('Validando cámara...');
      setCamStatusClass('loading');
      
    } catch (err) {
      console.error("Camera access error:", err);
      setCamGuide({
        show: true,
        state: 'error',
        title: 'No se pudo acceder a la cámara',
        sub: err.message || String(err),
        progress: 0
      });
      alert('No se pudo acceder a la cámara. Permite el acceso en Chrome.');
    }
  };

  const stopCamera = () => {
    if (requestRef.current) {
      cancelAnimationFrame(requestRef.current);
      requestRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    
    setIsCameraActive(false);
    isCameraActiveRef.current = false;
    
    validatorRef.current.phase = 'idle';
    validatorRef.current.stableSince = null;
    validatorRef.current.lastCenter = null;
    validatorRef.current.autoStarted = false;
    
    setIsCalibrated(false);
    setStarVisible(false);
    
    setCamStatusText('⏹ Detenida');
    setCamStatusClass('off');
    setCamGuide({
      show: true,
      state: 'ready',
      title: 'Cámara detenida',
      sub: 'Haz clic en ▶ Iniciar para volver a validar',
      progress: 0
    });
    
    // Clear canvas
    if (poseCanvasRef.current) {
      const ctx = poseCanvasRef.current.getContext('2d');
      ctx.clearRect(0, 0, poseCanvasRef.current.width, poseCanvasRef.current.height);
    }
  };

  const recalibrarCamara = () => {
    if (!streamRef.current) return;
    validatorRef.current = {
      phase: 'validating',
      stableSince: null,
      lastCenter: null,
      autoStarted: false,
      needMs: 2500,
      conf: 0.32,
      stillPx: 42
    };
    setCamGuide({
      show: true,
      state: 'ok',
      title: 'Preparando recalibración',
      sub: 'Párate derecho y quédate quieto...',
      progress: 0
    });
    setCamStatusText('📏 Preparando recalibración...');
    setCamStatusClass('loading');
    
    setIsCalibrated(false);
    setStarVisible(false);
  };

  const reiniciar = () => {
    setScore(0);
    setStarIdx(0);
    setSecs(0);
    setCombo(0);
    setReps(0);
    setLevel(1);
    setGameOver(false);
    setTimerPct(100);
    catchingRef.current = false;
    holdFramesRef.current = 0;
    particlesRef.current = [];
    
    if (secsIvRef.current) clearInterval(secsIvRef.current);
    if (timerIvRef.current) clearInterval(timerIvRef.current);
    secsIvRef.current = null;
    timerIvRef.current = null;
    
    setTimeout(() => {
      spawnStar();
    }, 200);
  };

  const validatorRef = useRef({
    phase: 'idle', // idle, validating, calibrating, ready
    stableSince: null,
    lastCenter: null,
    autoStarted: false,
    needMs: 2500,
    conf: 0.32,
    stillPx: 42,
  });

  const prevGuideStateRef = useRef('');
  const prevGuideProgressRef = useRef(0);

  const updateValidatorState = (state, msg, sub, progress) => {
    setCamStatusText(msg);
    setCamStatusClass(state === 'ok' || state === 'ready' ? 'active' : state === 'error' || state === 'nobody' ? 'error' : 'warn');
    
    const progDiff = Math.abs(progress - prevGuideProgressRef.current);
    if (state !== prevGuideStateRef.current || progDiff > 0.05 || progress === 1 || progress === 0) {
      prevGuideStateRef.current = state;
      prevGuideProgressRef.current = progress;
      setCamGuide({
        show: true,
        state,
        title: msg,
        sub,
        progress
      });
    }
  };

  const LEG_VALIDATOR_tick = (a, kps) => {
    const val = validatorRef.current;
    if (val.phase !== 'validating') return;
    
    if (!kps || !kps.length) {
      val.stableSince = null;
      val.lastCenter = null;
      updateValidatorState('nobody', 'Nadie en cámara', 'Párate a 1.5–2 metros y muestra todo el cuerpo', 0);
      return;
    }
    
    const visibleCount = kps.filter(k => k && k.score >= 0.25).length;
    if (visibleCount < 3) {
      val.stableSince = null;
      val.lastCenter = null;
      updateValidatorState('nobody', 'Nadie en cámara', 'Párate a 1.5–2 metros y muestra todo el cuerpo', 0);
      return;
    }
    
    const visible = (i, min = 0.32) => kps[i] && kps[i].score >= min;
    const face = visible(0, 0.28) || visible(1, 0.28) || visible(2, 0.28);
    const shoulders = visible(5, 0.28) && visible(6, 0.28);
    const hips = visible(11) && visible(12);
    const knees = visible(13) && visible(14);
    const ankles = visible(15) && visible(16);
    
    if ((face || shoulders) && (!hips && !knees && !ankles)) {
      val.stableSince = null;
      val.lastCenter = null;
      updateValidatorState('face', 'Solo se ve el rostro — aléjate', 'Deben verse cadera, rodillas y tobillos', 0);
      return;
    }
    if (!hips || !knees || !ankles) {
      val.stableSince = null;
      val.lastCenter = null;
      updateValidatorState('legs', 'Enfocar piernas', 'Aléjate o baja un poco la cámara', 0);
      return;
    }
    
    const getPt = (i) => ({ x: kps[i].x, y: kps[i].y, score: kps[i].score });
    const pts = [11, 12, 13, 14, 15, 16].map(getPt);
    const center = pts.reduce((a, p) => ({ x: a.x + p.x, y: a.y + p.y }), { x: 0, y: 0 });
    center.x /= pts.length;
    center.y /= pts.length;
    
    const now = Date.now();
    const moved = val.lastCenter ? Math.hypot(center.x - val.lastCenter.x, center.y - val.lastCenter.y) : 0;
    val.lastCenter = center;
    
    if (!val.stableSince || moved > val.stillPx) {
      val.stableSince = now;
    }
    
    const progress = Math.min(1, (now - val.stableSince) / val.needMs);
    updateValidatorState('ok', '¡Piernas detectadas! Quédate quieto...', `Estabilidad ${Math.round(progress * 100)}%`, progress);
    
    if (progress >= 1 && !val.autoStarted) {
      val.autoStarted = true;
      val.phase = 'calibrating';
      updateValidatorState('ready', 'Piernas validadas', 'Iniciando calibración automática...', 1);
      setTimeout(() => {
        setCamGuide(prev => ({ ...prev, show: false }));
        setCamStatusText('📏 Calibrando...');
        setCamStatusClass('loading');
        startCalibration();
      }, 300);
    }
  };

  const calibrationRef = useRef({
    collecting: false,
    samples: [],
  });

  const startCalibration = () => {
    calibrationRef.current.samples = [];
    calibrationRef.current.collecting = true;
    setCalibShow(true);
    
    const DUR = 3000;
    const startTime = Date.now();
    
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, (elapsed / DUR) * 100);
      setCalibProgress(pct);
      
      const remaining = Math.ceil((DUR - elapsed) / 1000);
      setCalibCounter(remaining > 0 ? String(remaining) : '✓');
      
      if (elapsed < DUR) {
        requestAnimationFrame(tick);
      } else {
        calibrationRef.current.collecting = false;
        setCalibShow(false);
        calculateCalibrationThresholds();
      }
    };
    requestAnimationFrame(tick);
  };

  const calculateCalibrationThresholds = () => {
    const samples = calibrationRef.current.samples;
    const avg = (key, fallback) => {
      const vals = samples.map(x => x[key]).filter(v => v != null && Number.isFinite(v));
      return vals.length ? vals.reduce((s, v) => s + v, 0) / vals.length : fallback;
    };
    
    let neutral;
    if (samples.length < 5) {
      neutral = {
        rodIzq: 165, rodDer: 165, cadIzq: 165, cadDer: 165,
        sepIzq: 0.45, sepDer: 0.45, ankleYIzq: null, ankleYDer: null,
        liftIzq: -0.45, liftDer: -0.45, kneeLiftIzq: -0.18, kneeLiftDer: -0.18
      };
    } else {
      neutral = {
        rodIzq: avg('rodIzq', 165), rodDer: avg('rodDer', 165),
        cadIzq: avg('cadIzq', 165), cadDer: avg('cadDer', 165),
        sepIzq: avg('sepIzq', 0.45), sepDer: avg('sepDer', 0.45),
        ankleYIzq: avg('ankleYIzq', null), ankleYDer: avg('ankleYDer', null),
        liftIzq: avg('liftIzq', -0.45), liftDer: avg('liftDer', -0.45),
        kneeLiftIzq: avg('kneeLiftIzq', -0.18), kneeLiftDer: avg('kneeLiftDer', -0.18)
      };
    }
    
    const thresh = {
      flexion: neutral.rodIzq - 25,
      flexionDer: neutral.rodDer - 25,
      blueKneeLift: (neutral.kneeLiftIzq ?? -0.18) + 0.08,
      blueKneeLiftDer: (neutral.kneeLiftDer ?? -0.18) + 0.08,
      extensionRod: 120,
      extensionLift: (neutral.liftIzq ?? -0.45) + 0.04,
      extensionLiftDer: (neutral.liftDer ?? -0.45) + 0.04,
      lateralIzq: neutral.sepIzq + 0.12,
      lateralDer: neutral.sepDer + 0.12,
      flexFuerte: neutral.rodIzq - 30,
      flexFuerteDer: neutral.rodDer - 30,
      doradaRod: neutral.rodIzq - 15,
      doradaRodDer: neutral.rodDer - 15,
    };
    
    setNeutralRod(Math.round(neutral.rodIzq));
    setThresholds(thresh);
    setIsCalibrated(true);
    
    validatorRef.current.phase = 'ready';
    setCamStatusText('● Jugando');
    setCamStatusClass('active');
    
    reiniciar();
  };

  const onPoseFrame = (a, kps) => {
    if (calibrationRef.current.collecting && a.rodIzq != null && a.cadIzq != null) {
      calibrationRef.current.samples.push({ ...a });
    }
    
    setAngles(a);
    
    if (validatorRef.current.phase === 'calibrating' || validatorRef.current.phase === 'ready') {
      onAngles(a);
    }
    
    LEG_VALIDATOR_tick(a, kps);
  };

  const checkExercise = (tipo, a) => {
    const thresh = thresholdsRef.current;
    if (!thresh || !a) return false;
    const ri = a.rodIzq;
    const rd = a.rodDer;
    if (ri == null && rd == null) return false;
    
    switch(tipo) {
      case 'azul': {
        const azulIzq = ri != null && ri < thresh.flexion && (a.kneeLiftIzq ?? -1) > thresh.blueKneeLift;
        const azulDer = rd != null && rd < thresh.flexionDer && (a.kneeLiftDer ?? -1) > thresh.blueKneeLiftDer;
        return azulIzq || azulDer;
      }
      case 'verde': {
        const verdeIzq = ri != null && ri > thresh.extensionRod && (a.liftIzq ?? -1) > thresh.extensionLift;
        const verdeDer = rd != null && rd > thresh.extensionRod && (a.liftDer ?? -1) > thresh.extensionLiftDer;
        return verdeIzq || verdeDer;
      }
      case 'amarilla': {
        const amarIzq = (a.sepIzq ?? 0) > thresh.lateralIzq;
        const amarDer = (a.sepDer ?? 0) > thresh.lateralDer;
        return amarIzq || amarDer;
      }
      case 'naranja':
        return ri != null && rd != null && ri < thresh.flexFuerte && rd < thresh.flexFuerteDer;
      case 'dorada': {
        if (ri == null || rd == null) return false;
        return ri < thresh.doradaRod && rd < thresh.doradaRodDer;
      }
      default:
        return false;
    }
  };

  const onAngles = (a) => {
    if (!catchingRef.current && !gameOverRef.current && starIdxRef.current < SEQ.length && thresholdsRef.current) {
      const tipo = SEQ[starIdxRef.current];
      if (checkExercise(tipo, a)) {
        holdFramesRef.current++;
        if (holdFramesRef.current >= HOLD) {
          catchStar(tipo);
        }
      } else {
        holdFramesRef.current = Math.max(0, holdFramesRef.current - 2);
      }
    }
  };

  const endGame = () => {
    setGameOver(true);
    setStarVisible(false);
    if (secsIvRef.current) clearInterval(secsIvRef.current);
    if (timerIvRef.current) clearInterval(timerIvRef.current);
    secsIvRef.current = null;
    timerIvRef.current = null;
    playVictory();

    // Guardar sesión de juego si hay un usuario autenticado
    if (currentUser) {
      fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser.id,
          score: scoreRef.current,
          starIdx: starIdxRef.current,
          reps: repsRef.current,
          combo: comboRef.current,
          secs: secsRef.current,
          level: level
        })
      })
      .then(res => {
        if (!res.ok) {
          console.error("Error al guardar la sesión de juego en el backend");
        }
      })
      .catch(err => console.error("Error de red al guardar sesión:", err));
    }
  };

  const runPoseDetectionLoop = async () => {
    const detectFrame = async () => {
      if (!isCameraActiveRef.current || !detectorRef.current || !videoRef.current) return;
      
      const detector = detectorRef.current;
      const vid = videoRef.current;
      const can = poseCanvasRef.current;
      if (!can) return;
      
      const ctx = can.getContext('2d');
      if (vid.videoWidth && vid.videoHeight) {
        can.width = vid.videoWidth;
        can.height = vid.videoHeight;
      }
      
      try {
        const poses = await detector.estimatePoses(vid, { flipHorizontal: false });
        ctx.clearRect(0, 0, can.width, can.height);
        
        if (poses.length > 0) {
          const kps = poses[0].keypoints;
          drawSkeleton(ctx, kps);
          
          const CONF = 0.3;
          const get = (i) => kps[i] && kps[i].score >= CONF ? { x: kps[i].x, y: kps[i].y } : null;
          
          const a = {};
          const c11 = get(11), c13 = get(13), c15 = get(15);
          if (c11 && c13 && c15) a.rodIzq = AC.calc(c11, c13, c15);
          
          const c12 = get(12), c14 = get(14), c16 = get(16);
          if (c12 && c14 && c16) a.rodDer = AC.calc(c12, c14, c16);
          
          const c5 = get(5), c6 = get(6);
          if (c5 && c11 && c13) a.cadIzq = AC.calc(c5, c11, c13);
          if (c6 && c12 && c14) a.cadDer = AC.calc(c6, c12, c14);
          
          const hipW = (c11 && c12) ? Math.max(25, Math.abs(c12.x - c11.x)) : 60;
          const bodyH = (c5 && c11 && c15) ? Math.max(80, Math.abs(c15.y - c5.y)) : 240;
          const refDist = Math.max(hipW, bodyH * 0.25);
          
          if (c11 && c13) a.kneeLiftIzq = (c11.y - c13.y) / bodyH;
          if (c12 && c14) a.kneeLiftDer = (c12.y - c14.y) / bodyH;
          if (c11 && c15) {
            a.sepIzq = Math.abs(c15.x - c11.x) / refDist;
            a.ankleYIzq = c15.y;
            a.liftIzq = (c11.y - c15.y) / bodyH;
          }
          if (c12 && c16) {
            a.sepDer = Math.abs(c16.x - c12.x) / refDist;
            a.ankleYDer = c16.y;
            a.liftDer = (c12.y - c16.y) / bodyH;
          }
          
          onPoseFrame(a, kps);
        } else {
          onPoseFrame({}, []);
        }
      } catch (e) {
        console.error("Error in pose estimation frame:", e);
      }
      
      if (isCameraActiveRef.current) {
        requestRef.current = requestAnimationFrame(detectFrame);
      }
    };
    
    requestRef.current = requestAnimationFrame(detectFrame);
  };

  const drawSkeleton = (ctx, kps) => {
    const CONF = 0.3;
    ctx.shadowBlur = 6;
    ctx.shadowColor = 'rgba(0,212,255,0.6)';
    ctx.strokeStyle = 'rgba(0,212,255,0.8)';
    ctx.lineWidth = 2.5;
    
    for (const [i, j] of CONN) {
      const a = kps[i], b = kps[j];
      if (a && b && a.score >= CONF && b.score >= CONF) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
    
    for (const kp of kps) {
      if (kp && kp.score >= CONF) {
        ctx.beginPath();
        ctx.arc(kp.x, kp.y, 6, 0, Math.PI * 2);
        const g = ctx.createRadialGradient(kp.x, kp.y, 0, kp.x, kp.y, 6);
        g.addColorStop(0, '#FFFFFF');
        g.addColorStop(1, '#00D4FF');
        ctx.fillStyle = g;
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,50,0.5)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    ctx.shadowBlur = 0;
  };

  // Background canvas drawing
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = arenaRef.current?.offsetWidth || 600;
    const height = arenaRef.current?.offsetHeight || 320;
    canvas.width = width;
    canvas.height = height;
    
    const bgStars = Array.from({ length: 120 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.2,
      a: Math.random(),
      da: (Math.random() - 0.5) * 0.012
    }));
    
    let frameId;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      bgStars.forEach(s => {
        s.a += s.da;
        if (s.a > 1 || s.a < 0) s.da *= -1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${Math.max(0, s.a).toFixed(2)})`;
        ctx.fill();
      });
      frameId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [isCalibrated]);

  // Particles animation frame loop
  useEffect(() => {
    const canvas = partCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = arenaRef.current?.offsetWidth || 600;
    const height = arenaRef.current?.offsetHeight || 320;
    canvas.width = width;
    canvas.height = height;
    
    let frameId;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      particlesRef.current = particlesRef.current.filter(p => p.alpha > 0.02);
      particlesRef.current.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.tipo === 'globo' ? -0.04 : 0.22;
        p.alpha -= p.decay;
        p.rot = (p.rot || 0) + (p.rotV || 0);
        
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot || 0);
        
        if (p.tipo === 'globo') {
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          const g = ctx.createRadialGradient(0, 0, 0, 0, 0, p.r);
          g.addColorStop(0, hexToRgba(p.color, 1.0));
          g.addColorStop(1, hexToRgba(p.color, 0.27));
          ctx.fillStyle = g;
          ctx.fill();
          
          ctx.beginPath();
          ctx.arc(-p.r * 0.3, -p.r * 0.3, p.r * 0.28, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.5)';
          ctx.fill();
          
          ctx.beginPath();
          ctx.moveTo(0, p.r);
          ctx.lineTo(Math.sin(p.rot * 5) * 3, p.r + 10);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        } else if (p.tipo === 'rect') {
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 6;
          ctx.shadowColor = p.color;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
        ctx.restore();
      });
      frameId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [isCalibrated]);

  const spawnParts = (x, y, tipo) => {
    const cols = PCOLS[tipo] || PCOLS.azul;
    const newP = [];
    for (let i = 0; i < 45; i++) {
      const ang = Math.random() * Math.PI * 2;
      const vel = 2.5 + Math.random() * 8;
      newP.push({
        x, y,
        vx: Math.cos(ang) * vel,
        vy: Math.sin(ang) * vel - 2,
        r: 2.5 + Math.random() * 5.5,
        color: cols[Math.floor(Math.random() * cols.length)],
        alpha: 1,
        decay: 0.015 + Math.random() * 0.018,
        tipo: Math.random() > 0.5 ? 'circulo' : 'rect',
        rot: Math.random() * Math.PI * 2,
        rotV: (Math.random() - 0.5) * 0.3
      });
    }
    for (let i = 0; i < 8; i++) {
      newP.push({
        x: x + (Math.random() - 0.5) * 55, y,
        vx: (Math.random() - 0.5) * 1.8,
        vy: -(1.8 + Math.random() * 3),
        r: 11 + Math.random() * 15,
        color: cols[Math.floor(Math.random() * cols.length)],
        alpha: 0.9,
        decay: 0.006 + Math.random() * 0.006,
        tipo: 'globo',
        rot: 0,
        rotV: (Math.random() - 0.5) * 0.04
      });
    }
    particlesRef.current.push(...newP);
  };

  const spawnStar = () => {
    if (validatorRef.current.phase !== 'ready') return;
    if (starIdxRef.current >= SEQ.length) {
      endGame();
      return;
    }
    
    const tipo = SEQ[starIdxRef.current];
    setStarVisible(false);
    
    mostrarRef(tipo, () => {
      const w = arenaRef.current?.offsetWidth || 600;
      const h = arenaRef.current?.offsetHeight || 320;
      
      setStarPos({
        left: Math.floor(Math.random() * (w - 100) + 5) + 'px',
        top: Math.floor(Math.random() * (h - 100) + 5) + 'px'
      });
      setStarVisible(true);
      setStarKey(k => k + 1);
      setHint(HINTS[tipo]);
      
      catchingRef.current = false;
      holdFramesRef.current = 0;
      starTimeRef.current = Date.now();
      playAppear();
      
      if (!secsIvRef.current) {
        secsIvRef.current = setInterval(() => {
          setSecs(s => s + 1);
        }, 1000);
        
        timerIvRef.current = setInterval(updateTimer, 50);
      }
    });
  };

  const catchStar = (tipo) => {
    if (catchingRef.current || gameOverRef.current || SEQ[starIdxRef.current] !== tipo) return;
    catchingRef.current = true;
    holdFramesRef.current = 0;
    
    initAudio();
    playPop(tipo);
    
    const arena = arenaRef.current;
    let cx = 300, cy = 160;
    if (arena) {
      const starEl = arena.querySelector('.star-btn');
      if (starEl) {
        const r = starEl.getBoundingClientRect();
        const ar = arena.getBoundingClientRect();
        cx = r.left - ar.left + r.width / 2;
        cy = r.top - ar.top + r.height / 2;
      }
      
      const fc = {
        azul: 'rgba(0,212,255,0.25)',
        verde: 'rgba(0,230,118,0.22)',
        amarilla: 'rgba(255,214,0,0.22)',
        naranja: 'rgba(255,140,0,0.22)',
        dorada: 'rgba(255,214,0,0.35)'
      };
      const div = document.createElement('div');
      div.style.cssText = `position:absolute;inset:0;background:${fc[tipo]};pointer-events:none;z-index:15;border-radius:20px;animation:flashOut .35s forwards`;
      arena.appendChild(div);
      setTimeout(() => div.remove(), 380);
    }
    
    spawnParts(cx, cy, tipo);
    
    const elapsed = Date.now() - starTimeRef.current;
    const bonus = elapsed < 3000 ? 20 : elapsed < 5000 ? 15 : 10;
    
    setScore(s => s + bonus);
    setCombo(c => {
      const nc = c + 1;
      if (nc >= 3) {
        setShowCombo(true);
        setComboText(`🔥 ${nc}x COMBO!`);
        setTimeout(() => setShowCombo(false), 720);
      }
      return nc;
    });
    setReps(r => r + 1);
    
    setPtsAnim({ val: `+${bonus}`, id: Date.now() });
    setTimeout(() => setPtsAnim(null), 880);
    
    const nextStarIdx = starIdxRef.current + 1;
    setLevel(nextStarIdx < 2 ? 1 : nextStarIdx < 4 ? 2 : nextStarIdx < 6 ? 3 : 4);
    setStarVisible(false);
    setStarIdx(nextStarIdx);
    
    setTimeout(() => {
      spawnStar();
    }, 400);
  };

  const updateTimer = () => {
    const pct = Math.max(0, 1 - (Date.now() - starTimeRef.current) / 10000);
    setTimerPct(pct * 100);
    setTimerColor(
      pct > 0.5
        ? 'linear-gradient(90deg,#00D4FF,#7B4FE0,#FF4FA3)'
        : pct > 0.25
          ? 'linear-gradient(90deg,#FF8C00,#FF5500)'
          : 'linear-gradient(90deg,#FF2020,#FF0000)'
    );
  };

  const mostrarRef = (tipo, onDone) => {
    const r = REFS[tipo];
    if (!r) {
      onDone();
      return;
    }
    
    setRefOverlay({
      show: true,
      title: r.titulo,
      desc: r.desc,
      pasos: r.pasos,
      svg: r.svg,
      countdown: 4
    });
    
    let currentCountdown = 4;
    const iv = setInterval(() => {
      currentCountdown--;
      setRefOverlay(prev => ({
        ...prev,
        countdown: currentCountdown
      }));
      
      if (currentCountdown <= 0) {
        clearInterval(iv);
        setTimeout(() => {
          setRefOverlay(prev => ({ ...prev, show: false }));
          onDone();
        }, 600);
      }
    }, 1000);
  };

  // Web Audio API Sound System
  const initAudio = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContextRef.current;
  };

  const playPop = (tipo) => {
    const ac = initAudio();
    if (!ac) return;
    const t = ac.currentTime;
    const freqs = {
      azul: [523, 659, 784],
      verde: [587, 740, 880],
      amarilla: [659, 831, 988],
      naranja: [698, 880, 1047],
      dorada: [784, 988, 1175, 1397]
    };
    const notes = freqs[tipo] || freqs.azul;
    
    // Noise buffer
    const buf = ac.createBuffer(1, ac.sampleRate * 0.25, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2);
    }
    const src = ac.createBufferSource();
    src.buffer = buf;
    const g0 = ac.createGain();
    g0.gain.setValueAtTime(0.3, t);
    g0.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
    src.connect(g0);
    g0.connect(ac.destination);
    src.start(t);
    
    // Notes playback
    notes.forEach((freq, i) => {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.frequency.value = freq;
      osc.type = tipo === 'dorada' ? 'sine' : 'triangle';
      g.gain.setValueAtTime(0, t + i * 0.07);
      g.gain.linearRampToValueAtTime(0.15, t + i * 0.07 + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.07 + 0.28);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(t + i * 0.07);
      osc.stop(t + i * 0.07 + 0.32);
    });
  };

  const playAppear = () => {
    const ac = initAudio();
    if (!ac) return;
    const t = ac.currentTime;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.frequency.setValueAtTime(200, t);
    osc.frequency.exponentialRampToValueAtTime(600, t + 0.14);
    osc.type = 'sine';
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(t);
    osc.stop(t + 0.2);
  };

  const playVictory = () => {
    const ac = initAudio();
    if (!ac) return;
    const t = ac.currentTime;
    [523, 659, 784, 1047].forEach((f, i) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.frequency.value = f;
      o.type = 'triangle';
      g.gain.setValueAtTime(0.18, t + i * 0.13);
      g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.13 + 0.5);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t + i * 0.13);
      o.stop(t + i * 0.13 + 0.65);
    });
  };

  const fmt = (s) => {
    const m = Math.floor(s / 60);
    const x = s % 60;
    return `${m}:${x < 10 ? '0' : ''}${x}`;
  };

  const currentTipo = SEQ[Math.min(starIdx, SEQ.length - 1)] || 'azul';
  const currentSt = STAR_STYLE[currentTipo] || STAR_STYLE.azul;
  const n = isCalibrated ? { rodIzq: neutralRod, rodDer: neutralRod, cadIzq: neutralRod } : null;

  const dRi = n && angles.rodIzq != null ? Math.round(n.rodIzq - angles.rodIzq) : 0;
  const dRd = n && angles.rodDer != null ? Math.round(n.rodDer - angles.rodDer) : 0;
  const dCi = n && angles.cadIzq != null ? Math.round(n.cadIzq - angles.cadIzq) : 0;
  const sepDelta = n && angles.sepIzq != null ? Math.max(0, angles.sepIzq - 0.45) : 0;
  
  const diffAngle = angles.rodIzq != null && angles.rodDer != null ? Math.abs(angles.rodIzq - angles.rodDer) : 0;
  const coord = angles.rodIzq != null ? Math.max(0, Math.round((1 - diffAngle / 60) * 100)) : 0;

  return (
    <div className="cazador-estrellas-wrapper" onClick={() => initAudio()}>
      
      {/* ═══ CABECERA ═══ */}
      <div id="header">
        <div id="header-deco-l">
          <button className="cbtn-exit" onClick={() => setActivePage('inicio')}>
            🚪 Salir del juego
          </button>
        </div>
        <h1 id="game-title"><span id="title-icon">✨</span>EL CAZADOR DE ESTRELLAS v4</h1>
        <div id="subtitle">Fisioterapia Motora · Gamoterapia con IA</div>
        <div id="header-deco-r" style={{ width: 140 }}></div>
      </div>

      {/* ═══ OVERLAY CALIBRACIÓN ═══ */}
      {calibShow && (
        <div className="full-overlay show">
          <div className="overlay-title">📏 Calibración inicial</div>
          <svg width="110" height="190" viewBox="0 0 110 190">
            <circle cx="55" cy="20" r="13" fill="none" stroke="#00D4FF" stroke-width="2.5"/>
            <line x1="55" y1="33" x2="55" y2="90" stroke="#00D4FF" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="55" y1="52" x2="28" y2="74" stroke="#00D4FF" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="55" y1="52" x2="82" y2="74" stroke="#00D4FF" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="55" y1="90" x2="39" y2="140" stroke="#00D4FF" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="55" y1="90" x2="71" y2="140" stroke="#00D4FF" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="39" y1="140" x2="35" y2="178" stroke="#00D4FF" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="71" y1="140" x2="75" y2="178" stroke="#00D4FF" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="55" cy="90" r="5" fill="#00D4FF" opacity=".5"/>
            <circle cx="39" cy="140" r="5" fill="#00D4FF" opacity=".5"/>
            <circle cx="71" cy="140" r="5" fill="#00D4FF" opacity=".5"/>
          </svg>
          <div className="overlay-desc">
            Párate derecho con los pies al ancho de los hombros y los brazos a los costados.<br/>
            <b style={{color:'#FFD600'}}>No te muevas</b> durante 3 segundos — medimos tu posición neutral.
          </div>
          <div id="calib-progress-wrap"><div id="calib-progress" style={{width: `${calibProgress}%`}}></div></div>
          <div id="calib-counter-text">{calibCounter}</div>
          <div id="calib-hint-text">Mantén la posición... ({calibrationRef.current.samples.length} muestras)</div>
        </div>
      )}

      {/* ═══ OVERLAY REFERENCIA EJERCICIO ═══ */}
      {refOverlay.show && (
        <div className="full-overlay show">
          <div className="overlay-title" dangerouslySetInnerHTML={{__html: refOverlay.title}}></div>
          <svg id="ref-svg" width="160" height="220" viewBox="0 0 160 220" dangerouslySetInnerHTML={{__html: refOverlay.svg}}></svg>
          <div className="overlay-desc">{refOverlay.desc}</div>
          <div className="overlay-steps">
            {refOverlay.pasos.split('\n').map((l, idx) => (
              <div key={idx}>{l}</div>
            ))}
          </div>
          <div className="overlay-countdown">{refOverlay.countdown > 0 ? refOverlay.countdown : '¡YA!'}</div>
          <div className="overlay-hint">El juego arranca cuando termina la cuenta ✨</div>
        </div>
      )}

      <div className="main-grid">

        {/* ═══ IZQUIERDA: CÁMARA ═══ */}
        <div className="cam-col">
          <div className="panel">
            <div className="panel-header">
              <span className="panel-header-icon">📷</span>
              <span className="panel-header-text">Cámara — Detección IA</span>
            </div>
            <div id="video-wrap">
              <video ref={videoRef} id="video" autoplay playsinline muted style={{width:'100%',height:'100%',objectFit:'cover',display:'block',transform:'scaleX(-1)'}}></video>
              <canvas ref={poseCanvasRef} id="pose-canvas" style={{position:'absolute',inset:0,width:'100%',height:'100%',transform:'scaleX(-1)',pointerEvents:'none'}}></canvas>
              <div id="cam-status" className={camStatusClass}>{camStatusText}</div>
              
              {camGuide.show && (
                <div id="cam-guide" className="guide-bg" style={{display:'flex'}}>
                  <div id="cam-guide-box">
                    <div id="cam-guide-icon">
                      {camGuide.state === 'loading' ? '🧠'
                       : camGuide.state === 'nobody' ? '🕵️'
                       : camGuide.state === 'face' ? '📏'
                       : camGuide.state === 'legs' ? '🦵'
                       : camGuide.state === 'ready' ? '🚀'
                       : camGuide.state === 'error' ? '❌'
                       : '📷'}
                    </div>
                    <div id="cam-guide-text" className={camGuide.state === 'ok' || camGuide.state === 'ready' ? 'good' : camGuide.state === 'error' || camGuide.state === 'nobody' ? 'error' : 'warn'}>
                      {camGuide.title}
                    </div>
                    <div id="cam-guide-sub">{camGuide.sub}</div>
                    <div id="cam-stability" style={{width: `${camGuide.progress * 100}%`}}></div>
                  </div>
                </div>
              )}
            </div>
            <div id="cam-btns">
              <button className="cbtn cbtn-start" onClick={startCamera} disabled={!modelReady || isCameraActive}>▶ Iniciar</button>
              <button className="cbtn cbtn-calib" onClick={recalibrarCamara} disabled={!isCameraActive}>🔧 Recalibrar</button>
              <button className="cbtn cbtn-stop" onClick={stopCamera} disabled={!isCameraActive}>⏹</button>
            </div>
          </div>

          <div className="panel" style={{marginTop: 7}}>
            <div className="panel-header">
              <span className="panel-header-icon">📐</span>
              <span className="panel-header-text">Ángulos instantáneos</span>
            </div>
            <div id="angulos-grid">
              <div className={`ang-card ${isCalibrated && angles.rodIzq < neutralRod - 25 ? 'activo' : isCalibrated && angles.rodIzq < neutralRod - 12 ? 'alerta' : ''}`}>
                <div className="ang-label">Rodilla Izq</div>
                <div className="ang-val">{angles.rodIzq != null ? `${angles.rodIzq}°` : '--°'}</div>
                <div className="ang-bar-bg"><div className="ang-bar-fill" style={{width: angles.rodIzq != null ? `${Math.min(100, angles.rodIzq/180*100)}%` : '0%'}}></div></div>
              </div>
              <div className={`ang-card ${isCalibrated && angles.rodDer < neutralRod - 25 ? 'activo' : isCalibrated && angles.rodDer < neutralRod - 12 ? 'alerta' : ''}`}>
                <div className="ang-label">Rodilla Der</div>
                <div className="ang-val">{angles.rodDer != null ? `${angles.rodDer}°` : '--°'}</div>
                <div className="ang-bar-bg"><div className="ang-bar-fill" style={{width: angles.rodDer != null ? `${Math.min(100, angles.rodDer/180*100)}%` : '0%'}}></div></div>
              </div>
              <div className="ang-card">
                <div className="ang-label">Cadera Izq</div>
                <div className="ang-val">{angles.cadIzq != null ? `${angles.cadIzq}°` : '--°'}</div>
                <div className="ang-bar-bg"><div className="ang-bar-fill" style={{width: angles.cadIzq != null ? `${Math.min(100, angles.cadIzq/180*100)}%` : '0%'}}></div></div>
              </div>
              <div className="ang-card">
                <div className="ang-label">Cadera Der</div>
                <div className="ang-val">{angles.cadDer != null ? `${angles.cadDer}°` : '--°'}</div>
                <div className="ang-bar-bg"><div className="ang-bar-fill" style={{width: angles.cadDer != null ? `${Math.min(100, angles.cadDer/180*100)}%` : '0%'}}></div></div>
              </div>
            </div>
          </div>
        </div>

        {/* ═══ CENTRO: JUEGO ═══ */}
        <div className="game-col">
          <div id="hud">
            <div className="hud-card">
              <span className="hud-icon">⭐</span>
              <span className="hud-val">{score}</span>
            </div>
            <div className="hud-card">
              <span className="hud-icon">🎯</span>
              <span className="hud-val">{Math.min(starIdx + 1, SEQ.length)}/{SEQ.length}</span>
            </div>
            <div className="hud-card">
              <span className="hud-icon">⏱</span>
              <span className="hud-val">{fmt(secs)}</span>
            </div>
            <div id="lvl-card">
              <span id="lvl-val">Nivel {level}</span>
            </div>
          </div>

          <div id="timer-wrap"><div id="timer-bar" style={{width: `${timerPct}%`, background: timerColor}}></div></div>
          <div id="hint-box">{hint}</div>

          <div id="arena-outer" ref={arenaRef}>
            <div id="arena-galaxies">
              <div style={{position:'absolute',width:220,height:220,left:'5%',top:'10%',background:'radial-gradient(circle,rgba(120,40,220,0.18) 0%,rgba(60,20,150,0.08) 40%,transparent 70%)',borderRadius:'50%',animation:'galaxySpin 40s linear infinite'}}></div>
              <div style={{position:'absolute',width:180,height:180,right:'8%',top:'30%',background:'radial-gradient(circle,rgba(40,100,220,0.15) 0%,rgba(20,60,160,0.06) 40%,transparent 70%)',borderRadius:'50%',animation:'galaxySpin 55s linear infinite reverse'}}></div>
              <div style={{position:'absolute',width:100,height:100,left:'40%',bottom:'10%',background:'radial-gradient(circle,rgba(200,40,200,0.12) 0%,transparent 70%)',borderRadius:'50%',animation:'galaxySpin 30s linear infinite'}}></div>
              <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(circle,rgba(255,255,255,0.7) 1px,transparent 1px)',backgroundSize:'30px 30px',opacity:0.15}}></div>
            </div>
            
            <div id="arena">
              <canvas ref={bgCanvasRef} id="bg-canvas"></canvas>
              <div id="nebula-arena"></div>
              <canvas ref={partCanvasRef} id="part-canvas"></canvas>
              
              {ptsAnim && <div id="pts-popup" style={{display:'block'}}>{ptsAnim.val}</div>}
              {showCombo && <div id="combo-badge" style={{display:'block'}}>{comboText}</div>}
              
              {isCalibrated && starVisible && (
                <button key={starKey} className={`star-btn ${currentTipo}`}
                  style={{
                    left: starPos.left,
                    top: starPos.top,
                    background: currentSt.bg,
                    boxShadow: `0 0 28px ${currentSt.glow}bb, 0 0 55px ${currentSt.glow}44, inset 0 2px 0 rgba(255,255,255,0.25)`,
                    color: '#fff',
                  }}
                  onClick={() => catchStar(currentTipo)}>
                  <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'1px'}}>
                    <span dangerouslySetInnerHTML={{__html: STAR_SVG[currentTipo]}}></span>
                    <span className="star-label">{currentTipo}</span>
                  </div>
                </button>
              )}

              {gameOver && (
                <div id="overlay" style={{display:'flex'}}>
                  <div id="overlay-emoji">🎉</div>
                  <h3>¡INCREÍBLE!</h3>
                  <p>
                    Puntaje: <b style={{color:'#00D4FF'}}>{score} pts</b> · Tiempo: <b style={{color:'#00D4FF'}}>{fmt(secs)}</b><br/>
                    Combo: <b style={{color:'#FFD600'}}>{combo}x</b> · Repeticiones: <b style={{color:'#FFD600'}}>{reps}</b>
                  </p>
                  <button id="btn-restart" onClick={reiniciar}>¡Jugar de nuevo! 🚀</button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ═══ DERECHA: SENSORES ═══ */}
        <div className="sens-col">
          <div id="sens-title-row">
            <span id="sens-title">Sensores cámara</span>
          </div>

          <div id="calib-badge" className={isCalibrated ? 'calibrated' : ''}>
            {isCalibrated ? `✓ Calibrado (neutro: ${neutralRod}°)` : '⚠ Sin calibrar'}
          </div>

          <div className={`sen-card ${checkExercise('azul', angles) ? 'on' : ''}`}>
            <div className="sen-head">
              <span className="sen-label">🦵 Rodilla izq</span>
              <span className="sen-val" style={{color:'#00D4FF'}}>
                {angles.rodIzq != null ? `${angles.rodIzq}° Δ${dRi}` : '--'}
              </span>
            </div>
            <div className="sen-bar-bg"><div className="sen-bar" style={{width: `${Math.min(100, Math.max(0, dRi)/60*100)}%`, background: 'linear-gradient(90deg,#00D4FF,#7B4FE0)'}}></div></div>
            <div className="sen-sub">Δ desde neutro (umbral: flexión)</div>
          </div>

          <div className="sen-card">
            <div className="sen-head">
              <span className="sen-label">🦵 Rodilla der</span>
              <span className="sen-val" style={{color:'#00D4FF'}}>
                {angles.rodDer != null ? `${angles.rodDer}° Δ${dRd}` : '--'}
              </span>
            </div>
            <div className="sen-bar-bg"><div className="sen-bar" style={{width: `${Math.min(100, Math.max(0, dRd)/60*100)}%`, background: 'linear-gradient(90deg,#00D4FF,#7B4FE0)'}}></div></div>
            <div className="sen-sub">Δ desde neutro</div>
          </div>

          <div className={`sen-card ${checkExercise('amarilla', angles) ? 'on' : ''}`}>
            <div className="sen-head">
              <span className="sen-label">↔ Cadera izq</span>
              <span className="sen-val" style={{color:'#FFD600'}}>
                {angles.cadIzq != null ? `${angles.cadIzq}° sep ${Math.round(sepDelta*100)}%` : '--'}
              </span>
            </div>
            <div className="sen-bar-bg"><div className="sen-bar" style={{width: `${Math.min(100, Math.max(0, dCi)/40*100)}%`, background: 'linear-gradient(90deg,#FFD600,#FF8C00)'}}></div></div>
            <div className="sen-sub">Δ desde neutro (umbral: abducción)</div>
          </div>

          <div className={`sen-card ${coord > 70 ? 'on' : ''}`}>
            <div className="sen-head">
              <span className="sen-label">✦ Coord. bilateral</span>
              <span className="sen-val" style={{color:'#C084FC'}}>{angles.rodIzq != null ? `${coord}%` : '--'}</span>
            </div>
            <div className="sen-bar-bg"><div className="sen-bar" style={{width: `${coord}%`, background: 'linear-gradient(90deg,#C084FC,#FF4FA3)'}}></div></div>
          </div>

          <div className="sen-card">
            <div className="sen-head">
              <span className="sen-label">🔄 Reps</span>
              <span className="sen-val" style={{color:'#00E676',fontSize:'18px'}}>{reps}</span>
            </div>
          </div>

          <div id="thr-card">
            <b>Umbrales activos:</b>
            Flexión: <span style={{color:'#00D4FF'}}>{thresholds ? `<${Math.round(thresholds.flexion)}°` : '--'}</span><br/>
            Extensión: <span style={{color:'#00E676'}}>{thresholds ? 'pierna recta al frente' : '--'}</span><br/>
            Cadera: <span style={{color:'#FFD600'}}>{thresholds ? `abducir pierna +12%` : '--'}</span>
          </div>

          {/* Astronauta SVG decorativo */}
          <div id="deco-astronaut">
            <svg style={{width:130,height:160,animation:'astroFloat 4s ease-in-out infinite alternate',filter:'drop-shadow(0 4px 20px rgba(80,120,255,0.5))'}} viewBox="0 0 130 170">
              <ellipse cx="65" cy="160" rx="55" ry="12" fill="#2A3A8A" opacity=".5"/>
              <rect x="30" y="80" width="70" height="65" rx="20" fill="white"/>
              <rect x="30" y="80" width="70" height="65" rx="20" fill="url(#suiteGrad)" opacity=".3"/>
              <defs>
                <radialGradient id="suiteGrad" cx="30%" cy="30%">
                  <stop offset="0%" stop-color="white" stop-opacity=".8"/>
                  <stop offset="100%" stop-color="#8090C0" stop-opacity=".2"/>
                </radialGradient>
              </defs>
              <rect x="44" y="95" width="42" height="28" rx="6" fill="#3A80FF" opacity=".85"/>
              <rect x="48" y="99" width="12" height="7" rx="2" fill="#00E676"/>
              <rect x="63" y="99" width="7" height="7" rx="2" fill="#FFD600"/>
              <rect x="73" y="99" width="7" height="7" rx="2" fill="#FF5555"/>
              <rect x="48" y="110" width="28" height="4" rx="2" fill="rgba(255,255,255,0.3)"/>
              <rect x="36" y="135" width="22" height="35" rx="10" fill="white"/>
              <rect x="72" y="135" width="22" height="35" rx="10" fill="white"/>
              <ellipse cx="47" cy="168" rx="14" ry="7" fill="#222A60"/>
              <ellipse cx="83" cy="168" rx="14" ry="7" fill="#222A60"/>
              <rect x="8" y="83" width="26" height="18" rx="9" fill="white" transform="rotate(30,8,83)"/>
              <rect x="96" y="83" width="26" height="18" rx="9" fill="white" transform="rotate(-30,122,83)"/>
              <circle cx="18" cy="112" r="9" fill="#3A80FF"/>
              <circle cx="112" cy="112" r="9" fill="#3A80FF"/>
              <circle cx="65" cy="55" r="36" fill="white"/>
              <circle cx="65" cy="55" r="36" fill="url(#helmetGrad)" opacity=".15"/>
              <defs>
                <radialGradient id="helmetGrad" cx="35%" cy="30%">
                  <stop offset="0%" stop-color="white"/>
                  <stop offset="100%" stop-color="#6080C0"/>
                </radialGradient>
              </defs>
              <ellipse cx="65" cy="55" rx="26" ry="24" fill="#1A3A8A"/>
              <ellipse cx="65" cy="55" rx="26" ry="24" fill="url(#visorGrad)"/>
              <defs>
                <radialGradient id="visorGrad" cx="35%" cy="30%">
                  <stop offset="0%" stop-color="#6090FF" stop-opacity=".8"/>
                  <stop offset="100%" stop-color="#0A1A5A" stop-opacity=".9"/>
                </radialGradient>
              </defs>
              <circle cx="57" cy="52" r="5" fill="white"/>
              <circle cx="73" cy="52" r="5" fill="white"/>
              <circle cx="58" cy="53" r="3" fill="#1A2A6A"/>
              <circle cx="74" cy="53" r="3" fill="#1A2A6A"/>
              <circle cx="57" cy="51" r="1.2" fill="white"/>
              <circle cx="73" cy="51" r="1.2" fill="white"/>
              <path d="M55 63 Q65 71 75 63" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
              <ellipse cx="50" cy="62" rx="6" ry="4" fill="#FF8080" opacity=".5"/>
              <ellipse cx="80" cy="62" rx="6" ry="4" fill="#FF8080" opacity=".5"/>
              <ellipse cx="51" cy="38" rx="10" ry="7" fill="white" opacity=".25" transform="rotate(-20,51,38)"/>
              <ellipse cx="75" cy="43" rx="5" ry="3" fill="white" opacity=".15"/>
              <line x1="65" y1="19" x2="65" y2="8" stroke="white" stroke-width="3" stroke-linecap="round"/>
              <circle cx="65" cy="6" r="4" fill="#FF4FA3"/>
              <circle cx="65" cy="6" r="2" fill="#FFB0D0"/>
              <rect x="25" y="85" width="12" height="35" rx="5" fill="#D0D8F0"/>
              <rect x="93" y="85" width="12" height="35" rx="5" fill="#D0D8F0"/>
              <polygon points="115,20 119,32 131,32 122,40 125,52 115,44 105,52 108,40 99,32 111,32" fill="#FFD600" opacity=".9"/>
            </svg>
          </div>
        </div>

      </div>{/* fin main-grid */}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800;900&display=swap');
        
        .cazador-estrellas-wrapper {
          --navy:    #0B0E2D;
          --navy2:   #111440;
          --panel:   #151847;
          --panel2:  #1C2160;
          --border:  #2D3580;
          --teal:    #00D4FF;
          --purple:  #7B4FE0;
          --pink:    #FF4FA3;
          --yellow:  #FFD600;
          --orange:  #FF8C00;
          --green:   #00E676;
          --text:    #E8F4FF;
          --muted:   rgba(200,220,255,0.55);
          
          background:
            radial-gradient(ellipse 800px 500px at 15% 20%, rgba(80,40,180,0.35) 0%, transparent 60%),
            radial-gradient(ellipse 600px 400px at 85% 75%, rgba(40,80,200,0.30) 0%, transparent 60%),
            radial-gradient(ellipse 400px 300px at 50% 50%, rgba(100,20,150,0.20) 0%, transparent 70%),
            linear-gradient(160deg, #08091E 0%, #0D1035 40%, #0A0C28 100%);
          border: none;
          border-radius: 0;
          padding: 8px 12px 8px;
          position: relative;
          overflow: hidden;
          font-family: 'Nunito', sans-serif;
          color: var(--text);
          box-shadow: none;
          margin-top: 0;
          height: 100vh;
          max-height: 100vh;
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        /* ═════ CABECERA / TÍTULO ═════ */
        .cazador-estrellas-wrapper #header {
          text-align: center;
          position: relative;
          padding: 4px 0;
          flex-shrink: 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          z-index: 20;
        }
        .cazador-estrellas-wrapper #header-deco-l {
          padding-left: 4px;
        }
        .cazador-estrellas-wrapper #header-deco-r {
          padding-right: 4px;
        }
        .cazador-estrellas-wrapper #game-title {
          font-family: 'Fredoka One', cursive;
          font-size: clamp(20px, 2.5vw, 30px);
          background: linear-gradient(135deg, #FFE566 0%, #FFB800 40%, #FF8C00 70%, #FF5500 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: 1px;
          filter: drop-shadow(0 2px 10px rgba(255, 180, 0, 0.4));
          display: inline-block;
          margin: 0;
        }
        .cazador-estrellas-wrapper #title-icon {
          font-size: clamp(18px, 2.3vw, 26px);
          vertical-align: middle;
          margin-right: 8px;
          display: inline-block;
        }
        .cazador-estrellas-wrapper #subtitle {
          font-size: 10px;
          color: rgba(160, 200, 255, 0.6);
          letter-spacing: 0.5px;
          margin-top: 1px;
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          white-space: nowrap;
        }

        /* Botón de salida glassmorphism */
        .cazador-estrellas-wrapper .cbtn-exit {
          background: rgba(255, 85, 85, 0.15);
          border: 1px solid rgba(255, 85, 85, 0.35);
          color: #ff9999;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 12px;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .cazador-estrellas-wrapper .cbtn-exit:hover {
          background: rgba(255, 85, 85, 0.3);
          box-shadow: 0 0 12px rgba(255, 85, 85, 0.35);
          transform: translateY(-1px);
        }

        .cazador-estrellas-wrapper *, .cazador-estrellas-wrapper *::before, .cazador-estrellas-wrapper *::after {
          box-sizing: border-box;
        }

        /* LAYOUT GRID */
        .cazador-estrellas-wrapper .main-grid {
          display: grid;
          grid-template-columns: 290px 1fr 210px;
          gap: 12px;
          width: 100%;
          position: relative;
          z-index: 10;
          flex: 1;
          min-height: 0;
          overflow: hidden;
        }

        .cazador-estrellas-wrapper .cam-col {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-height: 0;
          overflow-y: auto;
        }

        .cazador-estrellas-wrapper .panel {
          background: linear-gradient(160deg,rgba(21,24,71,0.95),rgba(18,20,60,0.95));
          border: 1.5px solid var(--border);
          border-radius: 20px;
          overflow: hidden;
          backdrop-filter: blur(12px);
          box-shadow: 0 8px 32px rgba(0,0,30,0.5), inset 0 1px 0 rgba(255,255,255,0.06);
        }

        .cazador-estrellas-wrapper .panel-header {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border-bottom: 1px solid rgba(80,100,200,0.25);
          background: rgba(255,255,255,0.03);
        }

        .cazador-estrellas-wrapper .panel-header-icon {
          font-size: 15px;
        }

        .cazador-estrellas-wrapper .panel-header-text {
          font-size: 11px;
          font-weight: 800;
          color: rgba(180,210,255,0.8);
          text-transform: uppercase;
          letter-spacing: 1.2px;
        }

        /* VIDEO feed */
        .cazador-estrellas-wrapper #video-wrap {
          position: relative;
          background: #000;
          aspect-ratio: 4/3;
          overflow: hidden;
        }

        .cazador-estrellas-wrapper #cam-status {
          position: absolute;
          bottom: 10px;
          left: 50%;
          transform: translateX(-50%);
          padding: 4px 12px;
          border-radius: 30px;
          font-size: 10px;
          font-weight: 700;
          white-space: nowrap;
          backdrop-filter: blur(8px);
          border: 1.5px solid rgba(255,255,255,0.15);
          background: rgba(0,0,20,0.75);
          transition: all .3s;
          z-index: 15;
        }

        .cazador-estrellas-wrapper #cam-status.active {
          color: #00E676;
          border-color: rgba(0,230,118,0.4);
          background: rgba(0,30,15,0.8);
        }

        .cazador-estrellas-wrapper #cam-status.loading {
          color: #FFD600;
          border-color: rgba(255,214,0,0.4);
        }

        .cazador-estrellas-wrapper #cam-status.off {
          color: rgba(200,220,255,0.5);
        }

        .cazador-estrellas-wrapper #cam-status.error {
          color: #FF6B6B;
          border-color: rgba(255,80,80,0.45);
          background: rgba(45,0,0,0.82);
        }

        /* CAM GUIDE */
        .cazador-estrellas-wrapper #cam-guide {
          position: absolute;
          inset: 0;
          z-index: 8;
          pointer-events: none;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 14px;
          background: rgba(0,0,20,0);
          transition: background .25s ease;
        }

        .cazador-estrellas-wrapper #cam-guide.guide-bg {
          background: rgba(0,0,20,0.68);
        }

        .cazador-estrellas-wrapper #cam-guide-box {
          width: 100%;
          max-width: 230px;
          padding: 12px;
          border-radius: 16px;
          background: rgba(5,8,32,0.78);
          border: 1.5px solid rgba(255,255,255,0.12);
          box-shadow: 0 10px 28px rgba(0,0,30,0.45);
          backdrop-filter: blur(8px);
        }

        .cazador-estrellas-wrapper #cam-guide-icon {
          font-size: 28px;
          line-height: 1;
          margin-bottom: 6px;
        }

        .cazador-estrellas-wrapper #cam-guide-text {
          font-size: 12px;
          font-weight: 900;
          color: #E8F4FF;
          line-height: 1.35;
          text-shadow: 0 2px 8px rgba(0,0,0,.7);
        }

        .cazador-estrellas-wrapper #cam-guide-text.good { color: #00E676; }
        .cazador-estrellas-wrapper #cam-guide-text.warn { color: #FFD600; }
        .cazador-estrellas-wrapper #cam-guide-text.error { color: #FF7070; }

        .cazador-estrellas-wrapper #cam-guide-sub {
          font-size: 9.5px;
          font-weight: 700;
          color: rgba(220,235,255,.72);
          margin-top: 4px;
          line-height: 1.35;
        }

        .cazador-estrellas-wrapper #cam-stability {
          height: 4px;
          width: 0%;
          border-radius: 10px;
          margin-top: 8px;
          background: linear-gradient(90deg,#00D4FF,#00E676,#FFD600);
          transition: width .1s ease;
        }

        /* CAM BUTTONS */
        .cazador-estrellas-wrapper #cam-btns {
          display: flex;
          gap: 6px;
          padding: 8px;
        }

        .cazador-estrellas-wrapper .cbtn {
          flex: 1;
          border: none;
          border-radius: 12px;
          padding: 8px 4px;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          font-family: 'Fredoka One', cursive;
          letter-spacing: .5px;
          position: relative;
          overflow: hidden;
          transition: transform .15s, box-shadow .15s;
        }

        .cazador-estrellas-wrapper .cbtn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(255,255,255,0.15) 0%, transparent 100%);
          border-radius: inherit;
        }

        .cazador-estrellas-wrapper .cbtn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }

        .cazador-estrellas-wrapper .cbtn:disabled {
          opacity: .35;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        .cazador-estrellas-wrapper .cbtn-start {
          background: linear-gradient(160deg,#00C853,#00E676);
          color: #003820;
        }

        .cazador-estrellas-wrapper .cbtn-calib {
          background: linear-gradient(160deg,#6A1FD6,#9B59F5);
          color: #fff;
        }

        .cazador-estrellas-wrapper .cbtn-stop {
          background: linear-gradient(160deg,#C62828,#EF5350);
          color: #fff;
          flex: 0 0 auto;
          width: 36px;
        }

        /* ANGULOS DETECTADOS */
        .cazador-estrellas-wrapper #angulos-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px;
          padding: 8px;
        }

        .cazador-estrellas-wrapper .ang-card {
          background: rgba(0,0,40,0.4);
          border: 1.5px solid rgba(45,53,128,0.6);
          border-radius: 10px;
          padding: 6px 8px;
          transition: all .25s;
        }

        .cazador-estrellas-wrapper .ang-card.activo {
          border-color: rgba(0,212,255,0.5);
          background: rgba(0,100,150,0.2);
          box-shadow: 0 0 10px rgba(0,212,255,0.15);
        }

        .cazador-estrellas-wrapper .ang-card.alerta {
          border-color: rgba(255,214,0,0.5);
          background: rgba(100,80,0,0.2);
        }

        .cazador-estrellas-wrapper .ang-label {
          font-size: 8px;
          font-weight: 700;
          color: var(--muted);
          margin-bottom: 2px;
          text-transform: uppercase;
          letter-spacing: .5px;
        }

        .cazador-estrellas-wrapper .ang-val {
          font-family: 'Fredoka One', cursive;
          font-size: 15px;
          color: var(--teal);
        }

        .cazador-estrellas-wrapper .ang-bar-bg {
          background: rgba(0,0,60,0.5);
          border-radius: 4px;
          height: 3px;
          margin-top: 4px;
          overflow: hidden;
        }

        .cazador-estrellas-wrapper .ang-bar-fill {
          height: 100%;
          border-radius: 4px;
          background: linear-gradient(90deg,#00D4FF,#7B4FE0);
          transition: width .2s;
        }

        /* ═══ CENTRO: JUEGO ═══ */
        .cazador-estrellas-wrapper .game-col {
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex: 1;
          min-height: 0;
        }

        .cazador-estrellas-wrapper #hud {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr auto;
          gap: 6px;
          background: linear-gradient(160deg,rgba(21,24,71,0.95),rgba(18,20,60,0.95));
          border: 1.5px solid var(--border);
          border-radius: 16px;
          padding: 6px;
          box-shadow: 0 8px 32px rgba(0,0,30,0.5), inset 0 1px 0 rgba(255,255,255,0.06);
        }

        .cazador-estrellas-wrapper .hud-card {
          background: rgba(0,0,50,0.45);
          border: 1.5px solid rgba(80,100,200,0.3);
          border-radius: 10px;
          padding: 4px 6px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .cazador-estrellas-wrapper .hud-icon {
          font-size: 14px;
          display: block;
          margin-bottom: 1px;
        }

        .cazador-estrellas-wrapper .hud-val {
          font-family: 'Fredoka One', cursive;
          font-size: 16px;
          color: var(--yellow);
          line-height: 1;
          display: block;
        }

        .cazador-estrellas-wrapper #lvl-card {
          background: linear-gradient(160deg,rgba(255,180,0,0.15),rgba(255,100,0,0.10));
          border: 1.5px solid rgba(255,180,0,0.45);
          border-radius: 12px;
          padding: 6px 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 15px rgba(255,180,0,0.15);
        }

        .cazador-estrellas-wrapper #lvl-val {
          font-family: 'Fredoka One', cursive;
          font-size: 16px;
          color: var(--yellow);
          white-space: nowrap;
        }

        .cazador-estrellas-wrapper #timer-wrap {
          height: 5px;
          border-radius: 4px;
          background: rgba(0,0,60,0.5);
          overflow: hidden;
          border: 1px solid rgba(80,100,200,0.2);
        }

        .cazador-estrellas-wrapper #timer-bar {
          height: 100%;
          border-radius: 4px;
          transition: width .1s linear, background .4s;
          width: 100%;
        }

        .cazador-estrellas-wrapper #hint-box {
          text-align: center;
          font-size: 12px;
          font-weight: 800;
          color: rgba(200,230,255,0.9);
          text-shadow: 0 0 20px rgba(0,200,255,0.4);
          min-height: 18px;
          letter-spacing: .3px;
        }

        /* ARENA */
        .cazador-estrellas-wrapper #arena-outer {
          border-radius: 20px;
          overflow: hidden;
          border: 2px solid var(--border);
          box-shadow: 0 0 0 1px rgba(0,200,255,0.1), 0 20px 60px rgba(0,0,40,0.7), inset 0 0 60px rgba(0,0,80,0.3);
          position: relative;
          background: #050820;
          flex: 1;
          min-height: 0;
          display: flex;
          flex-direction: column;
        }

        .cazador-estrellas-wrapper #arena-galaxies {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }

        .cazador-estrellas-wrapper #arena {
          position: relative;
          flex: 1;
          overflow: hidden;
          cursor: crosshair;
          z-index: 2;
        }

        .cazador-estrellas-wrapper #bg-canvas, 
        .cazador-estrellas-wrapper #part-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .cazador-estrellas-wrapper #bg-canvas { z-index: 0; }
        .cazador-estrellas-wrapper #part-canvas { z-index: 20; }

        .cazador-estrellas-wrapper #nebula-arena {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 1;
          background:
            radial-gradient(ellipse 260px 180px at 25% 45%, rgba(80,40,200,0.12) 0%, transparent 70%),
            radial-gradient(ellipse 220px 160px at 78% 55%, rgba(120,40,220,0.10) 0%, transparent 70%);
        }

        /* POPUPS */
        .cazador-estrellas-wrapper #pts-popup {
          position: absolute;
          top: 35%;
          left: 42%;
          font-family: 'Fredoka One', cursive;
          font-size: 32px;
          color: #FFD600;
          text-shadow: 0 0 20px rgba(255,214,0,0.8), 0 2px 0 rgba(0,0,0,0.5);
          pointer-events: none;
          z-index: 30;
          display: none;
          animation: ptsRise .85s cubic-bezier(.2,.8,.2,1) forwards;
        }

        .cazador-estrellas-wrapper #combo-badge {
          position: absolute;
          top: 12px;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'Fredoka One', cursive;
          font-size: 20px;
          background: linear-gradient(135deg,#FF4FA3,#FF8C00);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 0 12px rgba(255,80,160,0.7));
          pointer-events: none;
          z-index: 30;
          display: none;
          animation: comboAnim .7s cubic-bezier(.2,.8,.2,1) forwards;
        }

        /* STAR BUTTON */
        .cazador-estrellas-wrapper .star-btn {
          position: absolute;
          width: 82px;
          height: 82px;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 5;
          outline: none;
          border: 3px solid rgba(255,255,255,0.5);
          animation: starEnter .4s cubic-bezier(.175,.885,.32,1.5) forwards,
                     starFloat 2.2s .4s ease-in-out infinite alternate;
          filter: drop-shadow(0 0 16px currentColor);
        }

        .cazador-estrellas-wrapper .star-btn.dorada {
          animation: starEnter .4s cubic-bezier(.175,.885,.32,1.5) forwards,
                     starFloat 1.6s .4s ease-in-out infinite alternate,
                     starGlowDorada 1.2s .4s ease-in-out infinite alternate !important;
        }

        .cazador-estrellas-wrapper .star-btn:hover {
          transform: scale(1.15) !important;
          filter: brightness(1.2) drop-shadow(0 0 24px currentColor);
        }

        .cazador-estrellas-wrapper .star-btn:active {
          transform: scale(.88) !important;
        }

        .cazador-estrellas-wrapper .star-label {
          font-size: 8.5px;
          margin-top: -2px;
          font-weight: 900;
          text-shadow: 0 1px 4px rgba(0,0,0,.8);
          letter-spacing: .5px;
          text-transform: uppercase;
        }

        /* OVERLAY FIN */
        .cazador-estrellas-wrapper #overlay {
          display: none;
          position: absolute;
          inset: 0;
          background: rgba(5,8,32,0.94);
          z-index: 40;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 20px;
          border-radius: 18px;
          backdrop-filter: blur(4px);
        }

        .cazador-estrellas-wrapper #overlay-emoji {
          font-size: 52px;
          margin-bottom: 8px;
          animation: bounceIn .6s cubic-bezier(.175,.885,.32,1.5);
        }

        .cazador-estrellas-wrapper #overlay h3 {
          font-family: 'Fredoka One', cursive;
          font-size: 26px;
          color: var(--yellow);
          margin-bottom: 8px;
          text-shadow: 0 0 20px rgba(255,214,0,0.5);
        }

        .cazador-estrellas-wrapper #overlay p {
          font-size: 12px;
          color: rgba(180,210,255,0.75);
          line-height: 1.8;
          margin-bottom: 4px;
        }

        .cazador-estrellas-wrapper #btn-restart {
          margin-top: 12px;
          background: linear-gradient(160deg,#FFB800,#FF6B00);
          color: #2A1000;
          border: none;
          border-radius: 16px;
          padding: 10px 24px;
          font-size: 15px;
          font-weight: 900;
          font-family: 'Fredoka One', cursive;
          cursor: pointer;
          box-shadow: 0 5px 18px rgba(255,140,0,0.4);
          transition: transform .15s, box-shadow .15s;
        }

        .cazador-estrellas-wrapper #btn-restart:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(255,140,0,0.5);
        }

        /* ═══ DERECHA: SENSORES ═══ */
        .cazador-estrellas-wrapper .sens-col {
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-height: 0;
          overflow-y: auto;
        }

        .cazador-estrellas-wrapper #sens-title-row {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .cazador-estrellas-wrapper #sens-title {
          font-size: 11px;
          font-weight: 800;
          color: rgba(180,210,255,0.8);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .cazador-estrellas-wrapper #calib-badge {
          font-size: 9.5px;
          font-weight: 700;
          border-radius: 20px;
          padding: 4px 8px;
          text-align: center;
          background: linear-gradient(135deg,rgba(255,180,0,0.12),rgba(255,100,0,0.08));
          border: 1.5px solid rgba(255,180,0,0.3);
          color: rgba(255,200,80,0.9);
          transition: all .3s;
        }

        .cazador-estrellas-wrapper #calib-badge.calibrated {
          background: linear-gradient(135deg,rgba(0,200,83,0.12),rgba(0,150,60,0.08));
          border-color: rgba(0,200,83,0.35);
          color: rgba(80,255,150,0.9);
        }

        .cazador-estrellas-wrapper .sen-card {
          background: linear-gradient(160deg,rgba(15,18,55,0.9),rgba(12,15,45,0.9));
          border: 1.5px solid rgba(45,53,128,0.5);
          border-radius: 12px;
          padding: 8px 10px;
          transition: all .2s;
          position: relative;
          overflow: hidden;
        }

        .cazador-estrellas-wrapper .sen-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent);
        }

        .cazador-estrellas-wrapper .sen-card.on {
          border-color: rgba(0,220,130,0.4);
          background: linear-gradient(160deg,rgba(0,40,25,0.6),rgba(0,30,20,0.5));
          box-shadow: 0 0 14px rgba(0,200,100,0.12);
        }

        .cazador-estrellas-wrapper .sen-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 4px;
        }

        .cazador-estrellas-wrapper .sen-label {
          font-size: 10px;
          font-weight: 800;
          color: rgba(180,210,255,0.8);
        }

        .cazador-estrellas-wrapper .sen-val {
          font-family: 'Fredoka One', cursive;
          font-size: 11px;
        }

        .cazador-estrellas-wrapper .sen-bar-bg {
          background: rgba(0,0,50,0.6);
          border-radius: 4px;
          height: 4px;
          overflow: hidden;
        }

        .cazador-estrellas-wrapper .sen-bar {
          height: 100%;
          border-radius: 4px;
          transition: width .2s;
        }

        .cazador-estrellas-wrapper .sen-sub {
          font-size: 8px;
          color: rgba(150,180,255,0.35);
          margin-top: 3px;
        }

        .cazador-estrellas-wrapper #thr-card {
          background: linear-gradient(160deg,rgba(15,18,55,0.9),rgba(12,15,45,0.9));
          border: 1.5px solid rgba(45,53,128,0.4);
          border-radius: 12px;
          padding: 8px 10px;
          font-size: 9px;
          color: rgba(150,180,255,0.5);
          line-height: 1.8;
        }

        .cazador-estrellas-wrapper #thr-card b {
          color: rgba(200,220,255,0.7);
          display: block;
          margin-bottom: 2px;
        }

        .cazador-estrellas-wrapper #deco-astronaut {
          position: relative;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: flex-end;
          margin-top: auto;
          pointer-events: none;
          flex-shrink: 0;
        }

        /* OVERLAYS CALIBRACION & REFERENCIA */
        .cazador-estrellas-wrapper .full-overlay {
          display: none;
          position: absolute;
          inset: 0;
          z-index: 200;
          background: rgba(4,6,28,0.95);
          backdrop-filter: blur(10px);
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 20px;
          gap: 10px;
          border-radius: 20px;
        }

        .cazador-estrellas-wrapper .full-overlay.show {
          display: flex;
        }

        .cazador-estrellas-wrapper .overlay-title {
          font-family: 'Fredoka One', cursive;
          font-size: 24px;
          color: var(--yellow);
          text-shadow: 0 0 15px rgba(255,214,0,0.5);
        }

        .cazador-estrellas-wrapper .overlay-desc {
          font-size: 12px;
          color: rgba(200,230,255,0.75);
          max-width: 400px;
          line-height: 1.6;
        }

        .cazador-estrellas-wrapper .overlay-steps {
          font-size: 11px;
          color: rgba(180,210,255,0.65);
          width: 100%;
          max-width: 380px;
          text-align: left;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(80,100,200,0.2);
          border-radius: 12px;
          padding: 10px 14px;
          line-height: 1.9;
        }

        .cazador-estrellas-wrapper .overlay-countdown {
          font-family: 'Fredoka One', cursive;
          font-size: 44px;
          color: var(--teal);
          text-shadow: 0 0 20px rgba(0,212,255,0.6);
          animation: countPulse .5s ease-in-out infinite alternate;
        }

        .cazador-estrellas-wrapper .overlay-hint {
          font-size: 9.5px;
          color: rgba(150,180,255,0.4);
        }

        .cazador-estrellas-wrapper #calib-progress-wrap {
          width: 240px;
          background: rgba(255,255,255,0.08);
          border-radius: 8px;
          height: 6px;
          overflow: hidden;
        }

        .cazador-estrellas-wrapper #calib-progress {
          height: 100%;
          border-radius: 8px;
          background: linear-gradient(90deg,#00D4FF,#7B4FE0,#FF4FA3);
          transition: width .1s;
        }

        .cazador-estrellas-wrapper #calib-counter-text {
          font-family: 'Fredoka One', cursive;
          font-size: 36px;
          color: var(--teal);
          text-shadow: 0 0 15px rgba(0,212,255,0.6);
        }

        .cazador-estrellas-wrapper #calib-hint-text {
          font-size: 10px;
          color: rgba(150,180,255,0.4);
        }

        /* FOOTER BAR */
        .cazador-estrellas-wrapper #footer-bar {
          background: linear-gradient(90deg,rgba(15,18,60,0.95),rgba(12,15,50,0.95));
          border: 1.5px solid rgba(45,53,128,0.4);
          border-radius: 12px;
          padding: 8px 14px;
          display: flex;
          align-items: flex-start;
          gap: 10px;
          box-shadow: 0 4px 20px rgba(0,0,30,0.4);
          margin-top: 10px;
          width: 100%;
          z-index: 10;
          position: relative;
        }

        .cazador-estrellas-wrapper #footer-icon {
          font-size: 24px;
          flex-shrink: 0;
          animation: rocketLaunch 3s ease-in-out infinite;
        }

        .cazador-estrellas-wrapper #footer-text {
          font-size: 10px;
          color: rgba(180,210,255,0.6);
          line-height: 1.6;
        }

        .cazador-estrellas-wrapper #footer-text b {
          color: rgba(220,240,255,0.85);
        }

        /* ANIMATIONS KEYFRAMES */
        @keyframes starEnter { from{transform:scale(0) rotate(-200deg);opacity:0;} to{transform:scale(1) rotate(0deg);opacity:1;} }
        @keyframes starFloat { from{transform:translateY(0) rotate(-4deg);} to{transform:translateY(-16px) rotate(4deg);} }
        @keyframes starGlowDorada { from{box-shadow:0 0 25px rgba(255,214,0,.9),0 0 50px rgba(255,140,0,.4),inset 0 0 15px rgba(255,255,255,0.1);} to{box-shadow:0 0 45px rgba(255,214,0,1),0 0 90px rgba(255,140,0,.6),inset 0 0 25px rgba(255,255,255,0.15);} }
        @keyframes ptsRise { 0%{transform:translateY(0) scale(.5);opacity:1;} 60%{transform:translateY(-32px) scale(1.4);opacity:1;} 100%{transform:translateY(-72px) scale(1);opacity:0;} }
        @keyframes comboAnim { 0%{transform:translateX(-50%) scale(.4) rotate(-10deg);opacity:1;} 60%{transform:translateX(-50%) scale(1.4) rotate(5deg);opacity:1;} 100%{transform:translateX(-50%) scale(1) rotate(0deg);opacity:0;} }
        @keyframes flashOut { 0%{opacity:1;} 100%{opacity:0;} }
        @keyframes bounceIn { from{transform:scale(0);opacity:0;} to{transform:scale(1);opacity:1;} }
        @keyframes countPulse { from{transform:scale(1);} to{transform:scale(1.05);} }
        @keyframes astroFloat { from{transform:translateY(0) rotate(-3deg);} to{transform:translateY(-10px) rotate(3deg);} }
        @keyframes rocketLaunch { 0%,100%{transform:translateY(0) rotate(-10deg);} 50%{transform:translateY(-4px) rotate(-10deg);} }
        @keyframes galaxySpin { from{transform:rotate(0deg);} to{transform:rotate(360deg);} }

        @media (max-width: 950px) {
          .cazador-estrellas-wrapper .main-grid {
            grid-template-columns: 1fr;
          }
          .cazador-estrellas-wrapper #deco-astronaut {
            display: none;
          }
        }
      `}</style>

    </div>
  );
}


// ══════════════════════════════════════════════════════════════════════
// OTROS JUEGOS
// ══════════════════════════════════════════════════════════════════════
const OTROS = [
  {titulo:'Equilibrio Espacial',   desc:'Controla una nave espacial manteniendo equilibrio en una plataforma de fuerzas. Trabaja control postural y estabilización del tronco.', color:'#7B5EA7',emoji:'🚀',terapia:'Control postural',     nivel:'Intermedio',sensores:'Plataforma fuerza · IMU tronco'},
  {titulo:'El Gran Explorador',    desc:'Un personaje recorre mundos mientras el niño practica el patrón correcto de marcha. Cada pisada perfecta abre nuevas áreas del mapa.',  color:'#F5A623',emoji:'🗺️',terapia:'Reeducación de marcha', nivel:'Básico',     sensores:'FSR ×3 · Acelerómetro tobillo'},
  {titulo:'Danza de Planetas',     desc:'Dos planetas se sincronizan orbitando al ritmo de los movimientos alternos de ambas piernas del paciente.',                              color:'#69f0ae',emoji:'🪐',terapia:'Coordinación bilateral', nivel:'Avanzado',   sensores:'2× ESP32 · IMU bilateral'},
  {titulo:'Río de Músculo',        desc:'Un kayak navega un río según la intensidad de contracción muscular medida por EMG. Trabajar más fuerte acelera la corriente.',           color:'#4fc3f7',emoji:'🛶',terapia:'Activación muscular',   nivel:'Intermedio',sensores:'EMG · AD8221 amplificador'},
  {titulo:'Jardín de Movimiento',  desc:'Un jardín que florece con cada ejercicio. Las flores crecen cuando el niño realiza correctamente los movimientos de abducción.',         color:'#ff8fab',emoji:'🌸',terapia:'Abducción de cadera',   nivel:'Básico',     sensores:'Potenciómetro · IMU cadera'},
  {titulo:'Constructor de Puentes',desc:'El niño construye puentes mediante movimientos de precisión. Control motor fino de extremidades inferiores.',                            color:'#ffb347',emoji:'🏗️',terapia:'Control motor fino',     nivel:'Avanzado',   sensores:'IMU completo · Flex sensor'},
];

// ══════════════════════════════════════════════════════════════════════
// PÁGINA
// ══════════════════════════════════════════════════════════════════════
export default function Juegos({ setActivePage, currentUser }) {
  return (
    <div style={p.page}>
      <CazadorEstrellas setActivePage={setActivePage} currentUser={currentUser}/>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════
// ESTILOS
// ══════════════════════════════════════════════════════════════════════
const g = {
  wsBar:{display:'flex',alignItems:'center',gap:10,flexWrap:'wrap',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:10,padding:'8px 14px',marginBottom:12,fontSize:12,color:'rgba(232,237,245,0.6)'},
  wsDot:(st)=>({width:9,height:9,borderRadius:'50%',flexShrink:0,background:st==='connected'?'#4f4':st==='error'?'#fa4':'#f44',animation:st==='connected'?'pulse 1.5s infinite':'none'}),
  wsText:{fontSize:12},
  wsHint:{fontSize:11,color:'rgba(232,237,245,0.35)',marginLeft:'auto'},
  code:{background:'rgba(255,255,255,0.08)',borderRadius:4,padding:'2px 6px',fontFamily:'Courier New',fontSize:11},
  layout:{display:'flex',gap:12},
  arenaWrap:{flex:1,minWidth:0,background:'radial-gradient(ellipse at 50% 30%,#1a0850 0%,#060D1F 100%)',borderRadius:18,overflow:'hidden',border:'2px solid rgba(255,255,255,0.07)',boxShadow:'0 20px 60px rgba(0,0,0,0.5)'},
  hud:{display:'flex',gap:6,padding:'10px 12px',alignItems:'center'},
  hb:{flex:1,background:'rgba(255,255,255,0.08)',border:'1px solid rgba(255,255,255,0.12)',borderRadius:8,padding:'5px 8px',fontSize:12,fontWeight:600,textAlign:'center',color:'#fff'},
  hbVal:{fontFamily:'Syne,sans-serif',fontSize:16,color:'#ffd700'},
  lvl:{background:'rgba(255,215,0,0.15)',border:'1px solid rgba(255,215,0,0.3)',color:'#ffd700',borderRadius:8,padding:'5px 10px',fontSize:12,fontWeight:700,whiteSpace:'nowrap'},
  timerWrap:{padding:'0 12px 5px'},
  timerBg:{background:'rgba(255,255,255,0.08)',borderRadius:4,height:4},
  timerBar:{height:4,borderRadius:4,transition:'width 0.1s linear,background 0.5s'},
  hint:{textAlign:'center',fontSize:12,fontWeight:600,color:'rgba(232,237,245,0.8)',padding:'3px 12px 7px',minHeight:26,textShadow:'0 1px 6px rgba(0,0,0,0.8)'},
  arena:{position:'relative',height:300,overflow:'hidden',cursor:'crosshair'},
  bgCanvas:{position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none',zIndex:0},
  nebula:{position:'absolute',inset:0,pointerEvents:'none',zIndex:1,background:'radial-gradient(ellipse 300px 200px at 20% 40%,rgba(100,50,255,0.07) 0%,transparent 70%),radial-gradient(ellipse 250px 180px at 80% 60%,rgba(50,150,255,0.05) 0%,transparent 70%)'},
  partCanvas:{position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none',zIndex:20},
  ptsPopup:{position:'absolute',top:'40%',left:'45%',fontFamily:'Syne,sans-serif',fontSize:32,fontWeight:800,color:'#ffd700',textShadow:'0 0 16px gold',pointerEvents:'none',zIndex:30,animation:'ptsRise 0.8s forwards'},
  comboBadge:{position:'absolute',top:10,left:'50%',fontFamily:'Syne,sans-serif',fontSize:24,fontWeight:800,color:'#ff6b6b',textShadow:'0 0 16px rgba(255,100,100,0.8)',pointerEvents:'none',zIndex:30,animation:'comboAnim 0.7s forwards'},
  star:{position:'absolute',width:80,height:80,borderRadius:'50%',border:'3px solid rgba(255,255,255,0.45)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',cursor:'pointer',zIndex:5,color:'#fff',fontWeight:800,transition:'transform 0.1s',outline:'none'},
  overlay:{position:'absolute',inset:0,background:'rgba(5,2,20,0.93)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:40},
  overlayBox:{textAlign:'center',padding:'20px'},
  overlayTitle:{fontFamily:'Syne,sans-serif',fontSize:28,color:'#ffd700',marginBottom:10},
  overlaySub:{fontSize:13,color:'rgba(232,237,245,0.6)',lineHeight:1.8,marginBottom:6},
  restartBtn:{marginTop:16,background:'#ffd700',color:'#1a0a00',border:'none',borderRadius:12,padding:'12px 30px',fontSize:15,fontWeight:800,fontFamily:'Syne,sans-serif',cursor:'pointer',boxShadow:'0 4px 20px rgba(255,210,0,0.4)'},
  sensorPanel:{width:220,flexShrink:0,display:'flex',flexDirection:'column',gap:7},
  panelTitle:{color:'rgba(232,237,245,0.35)',fontSize:10,fontWeight:700,textTransform:'uppercase',letterSpacing:1,paddingBottom:2},
  senCard:(active)=>({background:active?'rgba(100,255,160,0.06)':'rgba(255,255,255,0.04)',border:active?'1px solid rgba(100,255,160,0.25)':'1px solid rgba(255,255,255,0.07)',borderRadius:10,padding:'8px 10px',transition:'all 0.2s'}),
  senHeader:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:5},
  senLabel:{fontSize:11,fontWeight:600,color:'rgba(232,237,245,0.65)'},
  senVal:{fontSize:11,fontWeight:700},
  senBarBg:{background:'rgba(0,0,0,0.4)',borderRadius:3,height:4},
  senBarFill:{height:4,borderRadius:3,transition:'width 0.18s'},
  senSub:{fontSize:9,color:'rgba(232,237,245,0.3)',marginTop:4},
  fsrRow:{display:'flex',alignItems:'center',gap:5,marginBottom:2},
  fsrLabel:{fontSize:9,color:'rgba(232,237,245,0.35)',width:46},
  fsrBg:{flex:1,background:'rgba(0,0,0,0.4)',borderRadius:3,height:3},
  fsrFill:{height:3,borderRadius:3,background:'#69f0ae',transition:'width 0.18s'},
  fsrVal:{fontSize:9,color:'rgba(232,237,245,0.4)',width:30,textAlign:'right'},
  jsonBox:{background:'rgba(0,0,0,0.3)',border:'1px solid rgba(255,255,255,0.06)',borderRadius:8,padding:'7px 10px'},
  jsonSummary:{fontSize:10,color:'rgba(232,237,245,0.3)',cursor:'pointer'},
  jsonPre:{fontSize:9,color:'#9CDCFE',fontFamily:'Courier New',marginTop:6,whiteSpace:'pre-wrap',maxHeight:80,overflowY:'auto'},
  instrBox:{marginTop:10,fontSize:11,color:'rgba(232,237,245,0.35)',lineHeight:1.7,background:'rgba(255,255,255,0.02)',border:'1px solid rgba(255,255,255,0.05)',borderRadius:10,padding:'10px 14px'},
};

const p = {
  page:{paddingTop:0,paddingBottom:0,background:'#0B0E2D',height:'100vh',width:'100vw',overflow:'hidden'},
  container:{maxWidth:1100,margin:'0 auto',padding:'0 24px'},
  header:{textAlign:'center',marginBottom:48},
  tag:{display:'inline-block',background:'rgba(10,191,188,0.1)',border:'1px solid rgba(10,191,188,0.2)',color:'#0ABFBC',borderRadius:20,padding:'5px 14px',fontSize:12,fontWeight:600,marginBottom:16},
  title:{fontSize:'clamp(28px,4vw,44px)',fontWeight:800,marginBottom:14},
  sub:{fontSize:16,color:'rgba(232,237,245,0.55)',maxWidth:500,margin:'0 auto',lineHeight:1.7},
  mainSection:{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:24,padding:'28px',marginBottom:64},
  mainHeader:{marginBottom:20},
  mainTag:{display:'inline-block',background:'rgba(10,191,188,0.12)',border:'1px solid rgba(10,191,188,0.25)',color:'#0ABFBC',borderRadius:20,padding:'4px 12px',fontSize:11,fontWeight:700,marginBottom:8},
  mainTitle:{fontSize:26,fontWeight:800,fontFamily:'Syne,sans-serif',marginBottom:8},
  mainDesc:{fontSize:14,color:'rgba(232,237,245,0.55)',lineHeight:1.7,maxWidth:620,marginBottom:14},
  pills:{display:'flex',gap:8,flexWrap:'wrap'},
  pill:{background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:20,padding:'4px 10px',fontSize:11,color:'rgba(232,237,245,0.6)'},
  otrosHeader:{marginBottom:24},
  otrosTitle:{fontSize:24,fontWeight:800,fontFamily:'Syne,sans-serif',marginBottom:8},
  otrosSub:{fontSize:14,color:'rgba(232,237,245,0.4)'},
  grid:{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:16},
  card:{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.07)',borderRadius:18,overflow:'hidden'},
  cardTop:(c)=>({height:100,background:`radial-gradient(ellipse at 30% 50%,${c}20 0%,transparent 70%),linear-gradient(135deg,#0B1630,#060D1F)`,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 20px',borderBottom:'1px solid rgba(255,255,255,0.06)'}),
  proximoBadge:{background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:20,padding:'4px 10px',fontSize:10,fontWeight:600,color:'rgba(232,237,245,0.4)'},
  cardBody:{padding:'18px 20px'},
  cardTerapia:(c)=>({fontSize:10,fontWeight:700,color:c,textTransform:'uppercase',letterSpacing:0.5,marginBottom:6}),
  cardTitle:{fontSize:17,fontWeight:800,fontFamily:'Syne,sans-serif',marginBottom:8},
  cardDesc:{fontSize:13,color:'rgba(232,237,245,0.5)',lineHeight:1.65,marginBottom:14},
  cardMeta:{display:'flex',flexDirection:'column',gap:5,marginBottom:14},
  nivelBadge:(n)=>({display:'inline-block',fontSize:10,fontWeight:700,color:n==='Básico'?'#69f0ae':n==='Intermedio'?'#ffb74d':'#c4b5fd',background:n==='Básico'?'rgba(105,240,174,0.1)':n==='Intermedio'?'rgba(255,183,77,0.1)':'rgba(196,181,253,0.1)',borderRadius:20,padding:'3px 8px',width:'fit-content'}),
  cardSens:{fontSize:10,color:'rgba(232,237,245,0.3)'},
  lockedBtn:{width:'100%',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.07)',color:'rgba(232,237,245,0.3)',borderRadius:10,padding:'10px',fontSize:13,fontWeight:600,cursor:'not-allowed',fontFamily:'Plus Jakarta Sans,sans-serif'},
};
