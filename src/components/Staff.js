import React, { useState } from 'react';

const STAFF = [
  {
    nombre: 'Dra. Carmen Valdivia',
    cargo: 'Directora Clínica · Fisioterapeuta Pediátrica',
    especialidad: 'Hipotonía y desarrollo motor infantil',
    exp: '14 años de experiencia',
    universidad: 'Universidad Peruana Cayetano Heredia',
    bio: 'Especialista en trastornos del tono muscular en niños. Lidera el diseño de los protocolos de terapia integrada con tecnología VR. Pionera en gamificación terapéutica en el Perú.',
    areas: ['Hipotonía infantil', 'Parálisis cerebral', 'Desarrollo motor', 'Terapia VR'],
    color: '#0ABFBC',
    inicial: 'CV',
  },
  {
    nombre: 'Dr. Rodrigo Mendoza',
    cargo: 'Fisioterapeuta Neurológico',
    especialidad: 'Neurorrehabilitación y coordinación motora',
    exp: '10 años de experiencia',
    universidad: 'Universidad Nacional Mayor de San Marcos',
    bio: 'Experto en neurorrehabilitación pediátrica. Desarrolla los programas de coordinación bilateral y trabaja junto al equipo de ingeniería para calibrar los algoritmos de detección de movimiento.',
    areas: ['Coordinación bilateral', 'Trastornos neuromotores', 'Calibración EMG', 'Evaluación funcional'],
    color: '#7B5EA7',
    inicial: 'RM',
  },
  {
    nombre: 'Lic. Sofía Quispe',
    cargo: 'Fisioterapeuta Musculoesquelética',
    especialidad: 'Biomecánica y reeducación de marcha',
    exp: '8 años de experiencia',
    universidad: 'Universidad Privada de Tacna',
    bio: 'Especialista en análisis de marcha y corrección postural. Diseña los niveles de dificultad del juego "El Cazador de Estrellas" en coordinación con el equipo de desarrollo de Tecsup.',
    areas: ['Análisis de marcha', 'Pie equino', 'Corrección postural', 'Biomecánica infantil'],
    color: '#F5A623',
    inicial: 'SQ',
  },
  {
    nombre: 'Lic. Marcos Huanca',
    cargo: 'Ingeniero Biomédico · Asesor técnico',
    especialidad: 'Sensores y procesamiento de señales',
    exp: '6 años de experiencia',
    universidad: 'Tecsup · Universidad de Ingeniería',
    bio: 'Responsable de la integración entre los sensores ESP32 y el sistema de juego. Diseñó el protocolo de comunicación WebSocket y los umbrales de detección para cada ejercicio.',
    areas: ['ESP32 y Arduino', 'Sensores EMG e IMU', 'WebSocket', 'Procesamiento de señales'],
    color: '#69f0ae',
    inicial: 'MH',
  },
  {
    nombre: 'Dra. Patricia Flores',
    cargo: 'Psicóloga Infantil',
    especialidad: 'Motivación y adherencia terapéutica',
    exp: '9 años de experiencia',
    universidad: 'Pontificia Universidad Católica del Perú',
    bio: 'Garantiza que el diseño de los juegos mantenga la motivación del niño sesión a sesión. Define las mecánicas de recompensa, progresión y personalización del personaje.',
    areas: ['Psicología del juego', 'Adherencia terapéutica', 'Diseño de recompensas', 'Evaluación conductual'],
    color: '#ff8fab',
    inicial: 'PF',
  },
];

const EQUIPOS = [
  { nombre: 'Equipo Videojuego VR', desc: 'Desarrolla el motor del juego en HTML/JS con WebSocket, responsable de la experiencia visual y la lógica de ejercicios.', color: '#0ABFBC', icon: '🎮' },
  { nombre: 'Equipo Hardware', desc: 'Diseña y programa los ESP32 con los sensores IMU, FSR, EMG y el servo de resistencia. Envía datos por Bluetooth.', color: '#7B5EA7', icon: '🔧' },
  { nombre: 'Equipo Scanner 3D', desc: 'Escanea y modela los activos visuales del entorno VR: escenarios, personajes y efectos visuales para el juego.', color: '#F5A623', icon: '📡' },
  { nombre: 'Equipo Integración', desc: 'Coordina la comunicación entre hardware y software. Asegura que el sistema funcione de punta a punta sin interrupciones.', color: '#69f0ae', icon: '🔗' },
];

export default function Staff() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={s.page}>
      <div style={s.container}>

        <div style={s.header}>
          <div style={s.tag}>Nuestro equipo</div>
          <h1 style={s.title}>Staff médico y técnico</h1>
          <p style={s.sub}>Un equipo multidisciplinario de fisioterapeutas, ingenieros y psicólogos trabaja junto para que cada sesión sea efectiva y motivadora.</p>
        </div>

        {/* Grid de staff */}
        <div style={s.grid}>
          {STAFF.map((m, i) => (
            <div key={i} style={s.card(selected===i, m.color)}
              onClick={() => setSelected(selected===i ? null : i)}>
              <div style={s.cardTop}>
                <div style={s.avatar(m.color)}>
                  <span style={s.avatarText}>{m.inicial}</span>
                  <div style={s.avatarRing(m.color)}/>
                </div>
                <div style={s.cardInfo}>
                  <h3 style={s.nombre}>{m.nombre}</h3>
                  <p style={s.cargo}>{m.cargo}</p>
                  <span style={s.expBadge(m.color)}>{m.exp}</span>
                </div>
              </div>

              {/* Expandido */}
              {selected === i && (
                <div style={s.expanded}>
                  <div style={s.divider(m.color)}/>
                  <p style={s.bio}>{m.bio}</p>
                  <div style={s.metaRow}>
                    <div style={s.metaItem}>
                      <span style={s.metaLabel}>🎓 Formación</span>
                      <span style={s.metaVal}>{m.universidad}</span>
                    </div>
                    <div style={s.metaItem}>
                      <span style={s.metaLabel}>🔬 Especialidad</span>
                      <span style={s.metaVal}>{m.especialidad}</span>
                    </div>
                  </div>
                  <div style={s.areas}>
                    {m.areas.map((a,j) => (
                      <span key={j} style={s.areaPill(m.color)}>{a}</span>
                    ))}
                  </div>
                </div>
              )}

              <div style={s.expandHint}>
                {selected===i ? '▲ Cerrar' : '▼ Ver más'}
              </div>
            </div>
          ))}
        </div>

        {/* Equipos Tecsup */}
        <div style={s.tecsupSection}>
          <div style={s.sectionHead}>
            <div style={s.tag}>Proyecto Tecsup 2026</div>
            <h2 style={s.subtitle}>Equipos de desarrollo</h2>
            <p style={s.sub}>El sistema completo es desarrollado por 4 equipos de estudiantes de Tecsup, cada uno con un rol específico en el proyecto.</p>
          </div>
          <div style={s.equiposGrid}>
            {EQUIPOS.map((eq, i) => (
              <div key={i} style={s.equipoCard(eq.color)}>
                <div style={s.equipoIcon}>{eq.icon}</div>
                <h3 style={s.equipoNombre(eq.color)}>{eq.nombre}</h3>
                <p style={s.equipoDesc}>{eq.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

const s = {
  page: { paddingTop:100, paddingBottom:80, minHeight:'100vh' },
  container: { maxWidth:1100, margin:'0 auto', padding:'0 24px' },
  header: { textAlign:'center', marginBottom:56 },
  tag: {
    display:'inline-block', background:'rgba(10,191,188,0.1)',
    border:'1px solid rgba(10,191,188,0.2)', color:'#0ABFBC',
    borderRadius:20, padding:'5px 14px', fontSize:12, fontWeight:600, marginBottom:16,
  },
  title: { fontSize:'clamp(28px,4vw,44px)', fontWeight:800, marginBottom:14 },
  subtitle: { fontSize:'clamp(22px,3vw,34px)', fontWeight:800, marginBottom:14 },
  sub: { fontSize:16, color:'rgba(232,237,245,0.55)', maxWidth:540, margin:'0 auto', lineHeight:1.7 },

  grid: {
    display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))',
    gap:16, marginBottom:80,
  },
  card: (open, color) => ({
    background: open ? `rgba(${hexToRgb(color)},0.06)` : 'rgba(255,255,255,0.04)',
    border: open ? `1px solid ${color}40` : '1px solid rgba(255,255,255,0.08)',
    borderRadius:18, padding:'22px 22px 12px',
    cursor:'pointer', transition:'all 0.25s',
    boxShadow: open ? `0 8px 32px ${color}18` : 'none',
  }),
  cardTop: { display:'flex', alignItems:'center', gap:16, marginBottom:12 },
  avatar: (color) => ({
    width:56, height:56, borderRadius:'50%', flexShrink:0,
    background:`linear-gradient(135deg, ${color}44, ${color}22)`,
    border:`2px solid ${color}60`,
    display:'flex', alignItems:'center', justifyContent:'center',
    position:'relative',
  }),
  avatarText: { fontFamily:'Syne', fontSize:18, fontWeight:800, color:'#E8EDF5' },
  avatarRing: (color) => ({
    position:'absolute', inset:-4, borderRadius:'50%',
    border:`1px solid ${color}30`,
  }),
  cardInfo: { flex:1, minWidth:0 },
  nombre: { fontSize:16, fontWeight:700, fontFamily:'Syne', marginBottom:3, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' },
  cargo: { fontSize:11, color:'rgba(232,237,245,0.5)', lineHeight:1.5, marginBottom:6 },
  expBadge: (color) => ({
    display:'inline-block', fontSize:10, fontWeight:700,
    color:color, background:`${color}18`, borderRadius:20, padding:'2px 8px',
  }),

  expanded: { marginTop:4 },
  divider: (color) => ({ height:1, background:`linear-gradient(90deg, ${color}40, transparent)`, margin:'12px 0' }),
  bio: { fontSize:13, color:'rgba(232,237,245,0.6)', lineHeight:1.75, marginBottom:14 },
  metaRow: { display:'flex', flexDirection:'column', gap:8, marginBottom:14 },
  metaItem: { display:'flex', flexDirection:'column', gap:2 },
  metaLabel: { fontSize:10, color:'rgba(232,237,245,0.35)', textTransform:'uppercase', letterSpacing:0.5 },
  metaVal: { fontSize:13, color:'rgba(232,237,245,0.75)', fontWeight:500 },
  areas: { display:'flex', flexWrap:'wrap', gap:6, marginBottom:4 },
  areaPill: (color) => ({
    fontSize:10, fontWeight:600, color:color,
    background:`${color}15`, border:`1px solid ${color}30`,
    borderRadius:20, padding:'3px 10px',
  }),
  expandHint: {
    textAlign:'center', fontSize:10, color:'rgba(232,237,245,0.25)',
    marginTop:10, letterSpacing:0.5,
  },

  tecsupSection: { },
  sectionHead: { textAlign:'center', marginBottom:40 },
  equiposGrid: {
    display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:14,
  },
  equipoCard: (color) => ({
    background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)',
    borderRadius:16, padding:'22px 20px',
    borderTop:`3px solid ${color}`,
  }),
  equipoIcon: { fontSize:28, marginBottom:10 },
  equipoNombre: (color) => ({ fontSize:15, fontWeight:700, fontFamily:'Syne', color, marginBottom:8 }),
  equipoDesc: { fontSize:13, color:'rgba(232,237,245,0.5)', lineHeight:1.65 },
};

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `${r},${g},${b}`;
}
