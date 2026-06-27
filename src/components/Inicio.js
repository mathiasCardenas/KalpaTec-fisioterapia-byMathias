import React, { useEffect, useRef } from 'react';

const STATS = [
  { num: '95%', label: 'Tasa de mejoría clínica' },
  { num: '200+', label: 'Pacientes tratados' },
  { num: '8',    label: 'Juegos terapéuticos' },
  { num: '5',    label: 'Especialistas certificados' },
];

const FEATURES = [
  {
    icon: '🎮',
    title: 'Terapia gamificada',
    desc: 'Convertimos ejercicios clínicos en experiencias de juego inmersivas. El paciente se divierte sin darse cuenta de que está en terapia.',
  },
  {
    icon: '📡',
    title: 'Sensores en tiempo real',
    desc: 'Dispositivos ESP32 con sensores biométricos monitorean cada movimiento y envían datos al juego al instante.',
  },
  {
    icon: '📊',
    title: 'Seguimiento clínico',
    desc: 'El fisioterapeuta ve métricas de cada sesión: repeticiones, rangos articulares, activación muscular y progreso semanal.',
  },
  {
    icon: '👶',
    title: 'Diseñado para niños',
    desc: 'Enfocados en hipotonía infantil. Colores, personajes y mecánicas adaptadas para captar la atención de niños de 3 a 10 años.',
  },
];

export default function Inicio({ setActivePage }) {
  const heroRef = useRef(null);

  // Parallax suave en el hero
  useEffect(() => {
    const onMove = (e) => {
      if (!heroRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      heroRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div style={s.page}>

      {/* ── HERO ── */}
      <section style={s.hero} className="hero-section">
        {/* Fondo animado */}
        <div style={s.heroBg}>
          <div style={s.orb1}/>
          <div style={s.orb2}/>
          <div style={s.orb3}/>
          <div style={s.grid}/>
        </div>

        <div style={s.heroContent} ref={heroRef} className="hero-content">
          <div style={s.badge}>
            <span style={s.badgeDot}/>
            Proyecto Tecsup 2026 · Fisioterapia Pediátrica
          </div>

          <h1 style={s.heroTitle} className="hero-title">
            Rehabilitación que<br/>
            <span style={s.heroGradient}>se siente como jugar</span>
          </h1>

          <p style={s.heroSub}>
            Combinamos sensores biomédicos, videojuegos y cámara web para
            transformar la fisioterapia de niños con hipotonía en una experiencia
            que quieren repetir cada día.
          </p>

          <div style={s.heroCtas}>
            <button style={s.ctaPrimary} onClick={() => setActivePage('juegos')}>
              Ver juegos terapéuticos
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{marginLeft:8}}>
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button style={s.ctaSecondary} onClick={() => setActivePage('terapias')}>
              Conocer terapias
            </button>
          </div>
        </div>

        {/* Tarjeta flotante */}
        <div style={s.heroCard} className="hero-card">
          <div style={s.heroCardInner}>
            <div style={s.gamePreview}>
              <div style={s.gpStar('azul', '20%', '25%')}/>
              <div style={s.gpStar('verde', '65%', '40%')}/>
              <div style={s.gpStar('dorada', '40%', '60%')}/>
              <div style={s.gpStar('naranja', '75%', '70%')}/>
            </div>
            <div style={s.cardInfo}>
              <div style={s.cardLabel}>Sesión en curso</div>
              <div style={s.cardTitle}>El Cazador de Estrellas</div>
              <div style={s.cardStats}>
                <div style={s.cStat}><span style={s.cNum}>8</span><span style={s.cLab}>Estrellas</span></div>
                <div style={s.cDivider}/>
                <div style={s.cStat}><span style={s.cNum}>5</span><span style={s.cLab}>Sensores</span></div>
                <div style={s.cDivider}/>
                <div style={s.cStat}><span style={s.cNum}>3</span><span style={s.cLab}>Ejercicios</span></div>
              </div>
            </div>
          </div>
        </div>

        <div style={s.scrollHint}>
          <div style={s.scrollLine}/>
          <span style={s.scrollText}>Explorar</span>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={s.statsSection}>
        <div style={s.statsGrid}>
          {STATS.map((st, i) => (
            <div key={i} style={s.statCard}>
              <div style={s.statNum}>{st.num}</div>
              <div style={s.statLabel}>{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SOBRE EL PROYECTO ── */}
      <section style={s.section}>
        <div style={s.container}>
          <div style={s.sectionHead}>
            <div style={s.tag}>¿Qué es KalpaTec?</div>
            <h2 style={s.sectionTitle}>Tecnología al servicio<br/>de la recuperación</h2>
            <p style={s.sectionSub}>
              KalpaTec es un sistema integrado de fisioterapia desarrollado por estudiantes de Tecsup.
              Combinamos hardware de sensores ESP32, procesamiento en tiempo real y videojuegos
              diseñados clínicamente para tratar la hipotonía muscular en niños.
            </p>
          </div>

          <div style={s.featGrid}>
            {FEATURES.map((f, i) => (
              <div key={i} style={s.featCard}>
                <div style={s.featIcon}>{f.icon}</div>
                <h3 style={s.featTitle}>{f.title}</h3>
                <p style={s.featDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CÓMO FUNCIONA ── */}
      <section style={s.howSection}>
        <div style={s.container}>
          <div style={s.sectionHead}>
            <div style={s.tag}>Proceso</div>
            <h2 style={s.sectionTitle}>¿Cómo funciona?</h2>
          </div>
          <div style={s.steps}>
            {[
              { n:'01', title:'Evaluación inicial', desc:'El fisioterapeuta evalúa al paciente y selecciona los ejercicios y nivel adecuado.' },
              { n:'02', title:'Colocación de sensores', desc:'Se colocan los dispositivos ESP32 en las piernas del niño. El sistema calibra automáticamente.' },
              { n:'03', title:'Sesión de juego', desc:'El niño juega frente a la cámara web. Cada movimiento correcto activa eventos en el juego.' },
              { n:'04', title:'Revisión de métricas', desc:'Al finalizar, el terapeuta revisa el reporte: repeticiones, ángulos y progreso de la sesión.' },
            ].map((step, i) => (
              <div key={i} style={s.step} className="step-card">
                <div style={s.stepNum}>{step.n}</div>
                <div style={s.stepContent}>
                  <h3 style={s.stepTitle}>{step.title}</h3>
                  <p style={s.stepDesc}>{step.desc}</p>
                </div>
                {i < 3 && <div style={s.stepArrow} className="step-arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section style={s.ctaSection}>
        <div style={s.ctaBox} className="cta-box">
          <div style={s.ctaOrb}/>
          <h2 style={s.ctaTitle}>¿Listo para conocer los juegos?</h2>
          <p style={s.ctaDesc}>Explora nuestra biblioteca de videojuegos terapéuticos y conoce cómo cada uno trabaja un grupo muscular específico.</p>
          <button style={s.ctaPrimary} onClick={() => setActivePage('juegos')}>
            Ver todos los juegos
          </button>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={s.footer}>
        <div style={s.footerInner}>
          <div style={s.footerLogo}>
            <span style={{fontFamily:'Syne',fontWeight:800,fontSize:18}}>
              Kalpa<span style={{color:'#0ABFBC'}}>Tec</span>
            </span>
            <p style={s.footerTagline}>Fisioterapia Pediátrica · Tecsup 2026</p>
          </div>
          <div style={s.footerLinks}>
            {['Inicio','Terapias','Juegos'].map(l => (
              <span key={l} style={s.footerLink}>{l}</span>
            ))}
          </div>
          <p style={s.footerCopy}>© 2026 KalpaTec — Proyecto Arduino Fisioterapia Autónoma, Tecsup</p>
        </div>
      </footer>
    </div>
  );
}

const STAR_COLORS = {
  azul:'#4fc3f7', verde:'#69f0ae', dorada:'#ffd700', naranja:'#ffb74d',
};

const s = {
  page: { paddingTop: 68 },

  // Hero
  hero: {
    minHeight: '100vh', display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', flexWrap: 'wrap', gap: 40,
    padding: '80px 48px 60px', maxWidth: 1200, margin: '0 auto',
    position: 'relative',
  },
  heroBg: {
    position: 'fixed', inset: 0, zIndex: -1, overflow: 'hidden',
    pointerEvents: 'none',
  },
  orb1: {
    position:'absolute', width:600, height:600,
    borderRadius:'50%', top:'-20%', left:'-10%',
    background:'radial-gradient(circle, rgba(10,191,188,0.12) 0%, transparent 70%)',
    animation:'float 8s ease-in-out infinite',
  },
  orb2: {
    position:'absolute', width:500, height:500,
    borderRadius:'50%', bottom:'-15%', right:'-5%',
    background:'radial-gradient(circle, rgba(123,94,167,0.1) 0%, transparent 70%)',
    animation:'float 10s ease-in-out infinite reverse',
  },
  orb3: {
    position:'absolute', width:300, height:300,
    borderRadius:'50%', top:'40%', left:'40%',
    background:'radial-gradient(circle, rgba(245,166,35,0.06) 0%, transparent 70%)',
  },
  grid: {
    position:'absolute', inset:0,
    backgroundImage:`
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
    `,
    backgroundSize:'60px 60px',
  },

  heroContent: {
    flex: '1 1 480px', maxWidth: 580,
    animation:'fadeUp 0.8s ease both',
    transition: 'transform 0.1s ease',
  },
  badge: {
    display:'inline-flex', alignItems:'center', gap:8,
    background:'rgba(10,191,188,0.1)', border:'1px solid rgba(10,191,188,0.25)',
    borderRadius:20, padding:'6px 14px',
    fontSize:12, color:'#0ABFBC', fontWeight:600, marginBottom:24,
  },
  badgeDot: {
    width:6, height:6, borderRadius:'50%', background:'#0ABFBC',
    animation:'pulse 1.5s infinite',
    display:'inline-block',
  },
  heroTitle: {
    fontSize:'clamp(36px,5vw,62px)', fontWeight:800,
    lineHeight:1.1, marginBottom:20, color:'#E8EDF5',
  },
  heroGradient: {
    background:'linear-gradient(135deg, #0ABFBC 0%, #7B5EA7 100%)',
    WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
    backgroundClip:'text',
  },
  heroSub: {
    fontSize:17, lineHeight:1.7, color:'rgba(232,237,245,0.65)',
    marginBottom:36, maxWidth:480,
  },
  heroCtas: { display:'flex', gap:12, flexWrap:'wrap' },
  ctaPrimary: {
    display:'inline-flex', alignItems:'center',
    background:'#0ABFBC', color:'#060D1F',
    border:'none', borderRadius:12, padding:'14px 24px',
    fontSize:15, fontWeight:700, cursor:'pointer',
    boxShadow:'0 4px 24px rgba(10,191,188,0.35)',
    transition:'all 0.2s',
  },
  ctaSecondary: {
    background:'rgba(255,255,255,0.06)',
    border:'1px solid rgba(255,255,255,0.12)',
    color:'rgba(232,237,245,0.8)',
    borderRadius:12, padding:'14px 24px',
    fontSize:15, fontWeight:600, cursor:'pointer',
  },

  // Hero card
  heroCard: {
    flex:'1 1 340px', maxWidth:420,
    animation:'fadeUp 1s 0.2s ease both',
  },
  heroCardInner: {
    background:'rgba(255,255,255,0.04)',
    border:'1px solid rgba(255,255,255,0.1)',
    borderRadius:24, overflow:'hidden',
    boxShadow:'0 20px 60px rgba(0,0,0,0.4)',
  },
  gamePreview: {
    height:200, background:'radial-gradient(ellipse at 50% 30%, #1a0850 0%, #060D1F 100%)',
    position:'relative', overflow:'hidden',
  },
  gpStar: (tipo, left, top) => ({
    position:'absolute', left, top,
    width:52, height:52, borderRadius:'50%',
    background: tipo==='azul'   ? 'radial-gradient(circle at 35% 35%,#a8e6ff,#1a7dc8)' :
                tipo==='verde'  ? 'radial-gradient(circle at 35% 35%,#a8ffd8,#0d8a50)' :
                tipo==='dorada' ? 'radial-gradient(circle at 35% 35%,#ffe566,#c07000)' :
                                  'radial-gradient(circle at 35% 35%,#ffd090,#c05000)',
    boxShadow:`0 0 20px ${STAR_COLORS[tipo]}66`,
    display:'flex', alignItems:'center', justifyContent:'center',
    fontSize:20, animation:`float ${2+Math.random()*1}s ease-in-out infinite alternate`,
    border:'2px solid rgba(255,255,255,0.3)',
  }),
  cardInfo: { padding:'18px 20px' },
  cardLabel: { fontSize:11, color:'#0ABFBC', fontWeight:700, letterSpacing:1, textTransform:'uppercase', marginBottom:4 },
  cardTitle: { fontSize:18, fontWeight:700, fontFamily:'Syne', marginBottom:14 },
  cardStats: { display:'flex', alignItems:'center', gap:12 },
  cStat: { display:'flex', flexDirection:'column', alignItems:'center' },
  cNum: { fontSize:20, fontWeight:800, color:'#0ABFBC', fontFamily:'Syne' },
  cLab: { fontSize:10, color:'rgba(232,237,245,0.5)', marginTop:2 },
  cDivider: { width:1, height:28, background:'rgba(255,255,255,0.1)' },

  scrollHint: {
    position:'absolute', bottom:30, left:'50%', transform:'translateX(-50%)',
    display:'flex', flexDirection:'column', alignItems:'center', gap:8,
  },
  scrollLine: {
    width:1, height:40,
    background:'linear-gradient(180deg, transparent, rgba(10,191,188,0.6))',
    animation:'float 2s infinite',
  },
  scrollText: { fontSize:10, color:'rgba(232,237,245,0.4)', letterSpacing:2, textTransform:'uppercase' },

  // Stats
  statsSection: {
    borderTop:'1px solid rgba(255,255,255,0.06)',
    borderBottom:'1px solid rgba(255,255,255,0.06)',
    background:'rgba(255,255,255,0.02)',
    padding:'48px 24px',
  },
  statsGrid: {
    maxWidth:1000, margin:'0 auto',
    display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',
    gap:24,
  },
  statCard: { textAlign:'center', padding:'16px 0' },
  statNum: { fontSize:48, fontWeight:800, fontFamily:'Syne', color:'#0ABFBC', lineHeight:1 },
  statLabel: { fontSize:14, color:'rgba(232,237,245,0.5)', marginTop:8 },

  // Sections
  section: { padding:'100px 24px' },
  container: { maxWidth:1100, margin:'0 auto' },
  sectionHead: { textAlign:'center', marginBottom:64 },
  tag: {
    display:'inline-block',
    background:'rgba(10,191,188,0.1)', border:'1px solid rgba(10,191,188,0.2)',
    color:'#0ABFBC', borderRadius:20, padding:'5px 14px',
    fontSize:12, fontWeight:600, marginBottom:16, letterSpacing:0.5,
  },
  sectionTitle: { fontSize:'clamp(28px,4vw,44px)', fontWeight:800, marginBottom:16, color:'#E8EDF5' },
  sectionSub: { fontSize:16, color:'rgba(232,237,245,0.55)', maxWidth:560, margin:'0 auto', lineHeight:1.7 },

  // Features
  featGrid: { display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:20 },
  featCard: {
    background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)',
    borderRadius:20, padding:'28px 24px',
    transition:'all 0.3s',
  },
  featIcon: { fontSize:36, marginBottom:16, display:'block' },
  featTitle: { fontSize:18, fontWeight:700, marginBottom:10, fontFamily:'Syne' },
  featDesc: { fontSize:14, color:'rgba(232,237,245,0.55)', lineHeight:1.7 },

  // How it works
  howSection: {
    padding:'100px 24px',
    background:'rgba(255,255,255,0.015)',
    borderTop:'1px solid rgba(255,255,255,0.06)',
    borderBottom:'1px solid rgba(255,255,255,0.06)',
  },
  steps: {
    display:'flex', gap:0, flexWrap:'wrap', justifyContent:'center',
    position:'relative',
  },
  step: {
    flex:'1 1 200px', maxWidth:260,
    display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center',
    padding:'0 16px', position:'relative',
  },
  stepNum: {
    fontSize:13, fontWeight:800, color:'#0ABFBC', fontFamily:'Syne',
    background:'rgba(10,191,188,0.1)', border:'1px solid rgba(10,191,188,0.25)',
    borderRadius:8, padding:'4px 10px', marginBottom:16,
  },
  stepTitle: { fontSize:17, fontWeight:700, marginBottom:8, fontFamily:'Syne' },
  stepDesc: { fontSize:13, color:'rgba(232,237,245,0.5)', lineHeight:1.6 },
  stepArrow: {
    position:'absolute', right:-12, top:8,
    fontSize:20, color:'rgba(10,191,188,0.4)',
  },

  // CTA section
  ctaSection: { padding:'80px 24px' },
  ctaBox: {
    maxWidth:700, margin:'0 auto', textAlign:'center',
    background:'rgba(10,191,188,0.06)', border:'1px solid rgba(10,191,188,0.15)',
    borderRadius:28, padding:'60px 40px', position:'relative', overflow:'hidden',
  },
  ctaOrb: {
    position:'absolute', width:300, height:300, borderRadius:'50%',
    top:'50%', left:'50%', transform:'translate(-50%,-50%)',
    background:'radial-gradient(circle, rgba(10,191,188,0.08) 0%, transparent 70%)',
    pointerEvents:'none',
  },
  ctaTitle: { fontSize:'clamp(24px,4vw,36px)', fontWeight:800, marginBottom:16 },
  ctaDesc: { fontSize:16, color:'rgba(232,237,245,0.55)', marginBottom:32, lineHeight:1.7 },

  // Footer
  footer: {
    borderTop:'1px solid rgba(255,255,255,0.06)',
    background:'rgba(0,0,0,0.3)',
    padding:'48px 24px 32px',
  },
  footerInner: {
    maxWidth:1100, margin:'0 auto',
    display:'flex', flexDirection:'column', alignItems:'center', gap:24,
  },
  footerLogo: { textAlign:'center' },
  footerTagline: { fontSize:12, color:'rgba(232,237,245,0.35)', marginTop:6 },
  footerLinks: { display:'flex', gap:24, flexWrap:'wrap', justifyContent:'center' },
  footerLink: { fontSize:13, color:'rgba(232,237,245,0.4)', cursor:'pointer' },
  footerCopy: { fontSize:11, color:'rgba(232,237,245,0.25)', textAlign:'center' },
};
