import React, { useState } from 'react';

const TERAPIAS = [
  {
    id: 'hipotonia',
    color: '#0ABFBC',
    emoji: '🦵',
    titulo: 'Hipotonía infantil',
    subtitulo: 'Miembros inferiores',
    desc: 'La hipotonía es una condición donde los músculos tienen menor tono del normal, dificultando el movimiento, el equilibrio y la marcha. Es especialmente prevalente en niños de 2 a 8 años y puede afectar su desarrollo motor.',
    ejercicios: ['Flexión de rodilla', 'Marcha correcta (talón → metatarso → dedos)', 'Abducción de cadera', 'Activación del cuádriceps', 'Coordinación bilateral'],
    sensores: ['IMU + Flex sensor (rodilla)', 'FSR ×3 (pisada)', 'Potenciómetro (cadera)', 'EMG + AD8221 (músculo)'],
    juego: 'El Cazador de Estrellas',
    duracion: '30-45 min por sesión',
    frecuencia: '3-4 veces por semana',
  },
  {
    id: 'equilibrio',
    color: '#7B5EA7',
    emoji: '⚖️',
    titulo: 'Trastornos del equilibrio',
    subtitulo: 'Control postural',
    desc: 'Los trastornos del equilibrio en niños afectan su capacidad para mantener una postura estable. La terapia mediante videojuegos de balanceo activa el sistema vestibular y propioceptivo de forma natural.',
    ejercicios: ['Control de centro de gravedad', 'Reacciones de equilibrio', 'Transferencia de peso', 'Estabilización en un pie'],
    sensores: ['Plataforma de fuerza', 'IMU de tronco', 'Sensores de presión plantar'],
    juego: 'Equilibrio Espacial',
    duracion: '20-30 min por sesión',
    frecuencia: '4-5 veces por semana',
  },
  {
    id: 'marcha',
    color: '#F5A623',
    emoji: '👣',
    titulo: 'Reeducación de la marcha',
    subtitulo: 'Patrón de pisada',
    desc: 'El pie equino y otras alteraciones del patrón de marcha pueden corregirse tempranamente. Nuestro sistema analiza cada fase del ciclo de marcha y gamifica los ejercicios de corrección postural.',
    ejercicios: ['Ciclo completo de marcha', 'Apoyo de talón', 'Despegue de puntas', 'Cadencia y ritmo'],
    sensores: ['FSR talón, metatarso y dedos', 'Acelerómetro de tobillo', 'IMU de rodilla'],
    juego: 'El Gran Explorador',
    duracion: '40-50 min por sesión',
    frecuencia: '3 veces por semana',
  },
  {
    id: 'coordinacion',
    color: '#69f0ae',
    emoji: '🤝',
    titulo: 'Coordinación motora',
    subtitulo: 'Motricidad gruesa',
    desc: 'La coordinación bilateral y el control motor fino son fundamentales para el desarrollo. Los juegos de coordinación trabajan simultáneamente ambos hemisferios cerebrales mediante movimientos alternos y sincrónicos.',
    ejercicios: ['Movimientos alternos de piernas', 'Sincronización bilateral', 'Ritmo motor', 'Reacción a estímulos visuales'],
    sensores: ['2× ESP32 sincronizados', 'IMU bilateral', 'Tiempo de reacción'],
    juego: 'Danza de Planetas',
    duracion: '25-35 min por sesión',
    frecuencia: '4 veces por semana',
  },
];

export default function Terapias() {
  const [activa, setActiva] = useState(0);
  const t = TERAPIAS[activa];

  return (
    <div style={s.page}>
      <div style={s.container}>

        <div style={s.header}>
          <div style={s.tag}>Programas clínicos</div>
          <h1 style={s.title}>Terapias disponibles</h1>
          <p style={s.sub}>Cada programa está diseñado junto a fisioterapeutas especializados y validado clínicamente para su grupo de edad y condición.</p>
        </div>

        {/* Tabs */}
        <div style={s.tabs}>
          {TERAPIAS.map((t2, i) => (
            <button key={t2.id} style={s.tab(activa===i, t2.color)} onClick={() => setActiva(i)}>
              <span style={s.tabEmoji}>{t2.emoji}</span>
              <span style={s.tabLabel}>{t2.titulo}</span>
            </button>
          ))}
        </div>

        {/* Contenido */}
        <div style={s.content} className="terapias-content">
          <div style={s.left} className="terapias-left">
            <div style={s.colorBar(t.color)}/>
            <div style={s.leftInner}>
              <div style={s.terapiaTag(t.color)}>{t.subtitulo}</div>
              <h2 style={s.terapiaTitulo}>{t.titulo}</h2>
              <p style={s.terapiaDesc}>{t.desc}</p>

              <div style={s.metaRow}>
                <div style={s.metaItem}>
                  <span style={s.metaIcon}>⏱</span>
                  <div>
                    <div style={s.metaLabel}>Duración</div>
                    <div style={s.metaVal}>{t.duracion}</div>
                  </div>
                </div>
                <div style={s.metaItem}>
                  <span style={s.metaIcon}>📅</span>
                  <div>
                    <div style={s.metaLabel}>Frecuencia</div>
                    <div style={s.metaVal}>{t.frecuencia}</div>
                  </div>
                </div>
                <div style={s.metaItem}>
                  <span style={s.metaIcon}>🎮</span>
                  <div>
                    <div style={s.metaLabel}>Juego asignado</div>
                    <div style={s.metaVal}>{t.juego}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={s.right}>
            <div style={s.infoCard}>
              <h4 style={s.infoTitle}>🏃 Ejercicios terapéuticos</h4>
              <ul style={s.list}>
                {t.ejercicios.map((e, i) => (
                  <li key={i} style={s.listItem}>
                    <span style={s.listDot(t.color)}/>
                    {e}
                  </li>
                ))}
              </ul>
            </div>

            <div style={s.infoCard}>
              <h4 style={s.infoTitle}>📡 Sensores utilizados</h4>
              <ul style={s.list}>
                {t.sensores.map((e, i) => (
                  <li key={i} style={s.listItem}>
                    <span style={{...s.listDot(t.color), background:'rgba(255,255,255,0.2)'}}/>
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Aviso */}
        <div style={s.aviso}>
          <span style={s.avisoIcon}>⚕️</span>
          <p style={s.avisoText}>Todos nuestros programas son supervisados por fisioterapeutas certificados. El sistema de videojuegos es una herramienta complementaria, nunca un reemplazo de la evaluación médica profesional.</p>
        </div>
      </div>
    </div>
  );
}

const s = {
  page: { paddingTop: 100, paddingBottom: 80, minHeight:'100vh' },
  container: { maxWidth: 1100, margin:'0 auto', padding:'0 24px' },
  header: { textAlign:'center', marginBottom:56 },
  tag: {
    display:'inline-block', background:'rgba(10,191,188,0.1)',
    border:'1px solid rgba(10,191,188,0.2)', color:'#0ABFBC',
    borderRadius:20, padding:'5px 14px', fontSize:12, fontWeight:600, marginBottom:16,
  },
  title: { fontSize:'clamp(28px,4vw,44px)', fontWeight:800, marginBottom:14 },
  sub: { fontSize:16, color:'rgba(232,237,245,0.55)', maxWidth:520, margin:'0 auto', lineHeight:1.7 },

  tabs: {
    display:'flex', gap:8, flexWrap:'wrap', marginBottom:32,
    background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)',
    borderRadius:16, padding:8,
  },
  tab: (active, color) => ({
    flex:'1 1 160px', display:'flex', alignItems:'center', gap:10,
    background: active ? `${color}18` : 'transparent',
    border: active ? `1px solid ${color}40` : '1px solid transparent',
    borderRadius:10, padding:'12px 16px', cursor:'pointer',
    transition:'all 0.2s',
  }),
  tabEmoji: { fontSize:20 },
  tabLabel: { fontSize:13, fontWeight:600, color:'rgba(232,237,245,0.8)', textAlign:'left' },

  content: {
    display:'grid', gridTemplateColumns:'1fr 1fr', gap:20,
  },
  left: {
    background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)',
    borderRadius:20, overflow:'hidden', display:'flex',
  },
  colorBar: (c) => ({ width:4, background:c, flexShrink:0 }),
  leftInner: { padding:'32px 28px' },
  terapiaTag: (c) => ({
    display:'inline-block', background:`${c}20`, color:c,
    borderRadius:20, padding:'4px 12px', fontSize:11, fontWeight:700,
    textTransform:'uppercase', letterSpacing:0.5, marginBottom:12,
  }),
  terapiaTitulo: { fontSize:28, fontWeight:800, fontFamily:'Syne', marginBottom:16 },
  terapiaDesc: { fontSize:14, color:'rgba(232,237,245,0.6)', lineHeight:1.8, marginBottom:28 },

  metaRow: { display:'flex', flexDirection:'column', gap:14 },
  metaItem: { display:'flex', alignItems:'center', gap:14 },
  metaIcon: { fontSize:22, width:36, textAlign:'center' },
  metaLabel: { fontSize:10, color:'rgba(232,237,245,0.35)', textTransform:'uppercase', letterSpacing:0.5 },
  metaVal: { fontSize:14, fontWeight:600, color:'rgba(232,237,245,0.85)', marginTop:2 },

  right: { display:'flex', flexDirection:'column', gap:16 },
  infoCard: {
    background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)',
    borderRadius:16, padding:'20px 22px', flex:1,
  },
  infoTitle: { fontSize:14, fontWeight:700, marginBottom:14, color:'rgba(232,237,245,0.8)' },
  list: { listStyle:'none', display:'flex', flexDirection:'column', gap:10 },
  listItem: { display:'flex', alignItems:'center', gap:10, fontSize:13, color:'rgba(232,237,245,0.65)' },
  listDot: (c) => ({ width:7, height:7, borderRadius:'50%', background:c, flexShrink:0 }),

  aviso: {
    display:'flex', alignItems:'flex-start', gap:14, marginTop:32,
    background:'rgba(245,166,35,0.06)', border:'1px solid rgba(245,166,35,0.2)',
    borderRadius:14, padding:'18px 20px',
  },
  avisoIcon: { fontSize:22, flexShrink:0 },
  avisoText: { fontSize:13, color:'rgba(232,237,245,0.55)', lineHeight:1.7 },
};
