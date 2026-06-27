import React, { useState } from 'react';

const FAQS = [
  { q:'¿A qué edad se puede comenzar la terapia?', a:'Trabajamos con niños desde los 2 años. Cuanto antes se inicia la intervención, mejores son los resultados a largo plazo.' },
  { q:'¿Necesito traer algún equipo?', a:'No. Todo el equipo (sensores ESP32, visor VR y dispositivo) es proporcionado por nuestra clínica. Solo necesitas traer al paciente.' },
  { q:'¿El médico puede ver las sesiones en tiempo real?', a:'Sí. El panel del fisioterapeuta muestra todos los datos de sensores en vivo y genera un reporte automático al terminar cada sesión.' },
  { q:'¿Cuántas sesiones son necesarias?', a:'Depende de la condición. Para hipotonía moderada, generalmente se observan mejoras significativas entre la 8va y 12va sesión.' },
  { q:'¿Está disponible de forma presencial y online?', a:'Por ahora solo trabajamos de forma presencial ya que se requiere el dispositivo físico con los sensores. Estamos desarrollando una versión remota.' },
];

export default function Contacto() {
  const [form, setForm] = useState({ nombre:'', email:'', telefono:'', motivo:'', mensaje:'' });
  const [enviado, setEnviado] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);

  const handle = (k, v) => setForm(f => ({...f, [k]:v}));

  const enviar = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <div style={s.page}>
      <div style={s.container}>

        <div style={s.header}>
          <div style={s.tag}>Estamos aquí</div>
          <h1 style={s.title}>Contáctanos</h1>
          <p style={s.sub}>¿Tienes preguntas sobre el programa? ¿Quieres agendar una evaluación inicial? Escríbenos y te respondemos en menos de 24 horas.</p>
        </div>

        <div style={s.layout} className="contacto-layout">

          {/* ── FORMULARIO ── */}
          <div style={s.formSection}>
            {!enviado ? (
              <form onSubmit={enviar} style={s.form}>
                <h2 style={s.formTitle}>Envíanos un mensaje</h2>

                <div style={s.row} className="contacto-row">
                  <div style={s.field}>
                    <label style={s.label}>Nombre completo *</label>
                    <input style={s.input} placeholder="Ej. María García"
                      value={form.nombre} onChange={e=>handle('nombre',e.target.value)} required/>
                  </div>
                  <div style={s.field}>
                    <label style={s.label}>Correo electrónico *</label>
                    <input style={s.input} type="email" placeholder="correo@ejemplo.com"
                      value={form.email} onChange={e=>handle('email',e.target.value)} required/>
                  </div>
                </div>

                <div style={s.row} className="contacto-row">
                  <div style={s.field}>
                    <label style={s.label}>Teléfono / WhatsApp</label>
                    <input style={s.input} placeholder="+51 999 999 999"
                      value={form.telefono} onChange={e=>handle('telefono',e.target.value)}/>
                  </div>
                  <div style={s.field}>
                    <label style={s.label}>Motivo de consulta *</label>
                    <select style={s.input} value={form.motivo} onChange={e=>handle('motivo',e.target.value)} required>
                      <option value="">Selecciona...</option>
                      <option>Evaluación inicial para mi hijo/a</option>
                      <option>Información sobre terapias</option>
                      <option>Costo y disponibilidad</option>
                      <option>Colaboración o investigación</option>
                      <option>Otro</option>
                    </select>
                  </div>
                </div>

                <div style={s.field}>
                  <label style={s.label}>Mensaje *</label>
                  <textarea style={{...s.input, ...s.textarea}}
                    placeholder="Cuéntanos sobre la situación del paciente, edad, diagnóstico previo (si lo hay) o cualquier pregunta que tengas..."
                    value={form.mensaje} onChange={e=>handle('mensaje',e.target.value)} required/>
                </div>

                <button type="submit" style={s.submitBtn}>
                  Enviar mensaje
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{marginLeft:8}}>
                    <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/>
                  </svg>
                </button>
              </form>
            ) : (
              <div style={s.success}>
                <div style={s.successIcon}>✅</div>
                <h3 style={s.successTitle}>¡Mensaje enviado!</h3>
                <p style={s.successText}>Gracias, {form.nombre}. Te contactaremos a {form.email} en menos de 24 horas hábiles.</p>
                <button style={s.resetBtn} onClick={()=>{ setEnviado(false); setForm({nombre:'',email:'',telefono:'',motivo:'',mensaje:''}); }}>
                  Enviar otro mensaje
                </button>
              </div>
            )}
          </div>

          {/* ── INFO ── */}
          <div style={s.infoSection}>
            <div style={s.infoCard}>
              <h3 style={s.infoTitle}>Información de contacto</h3>
              {[
                { icon:'📍', label:'Dirección', val:'Av. Industrial 1234, Ate Vitarte · Lima, Perú' },
                { icon:'📞', label:'Teléfono', val:'+51 (1) 123-4567' },
                { icon:'📧', label:'Email', val:'contacto@neuromove.pe' },
                { icon:'⏰', label:'Horario', val:'Lun–Vie 8am–6pm · Sáb 9am–1pm' },
              ].map((item,i) => (
                <div key={i} style={s.infoRow}>
                  <span style={s.infoIcon}>{item.icon}</span>
                  <div>
                    <div style={s.infoLabel}>{item.label}</div>
                    <div style={s.infoVal}>{item.val}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={s.infoCard}>
              <h3 style={s.infoTitle}>Redes sociales</h3>
              {[
                { icon:'📘', nombre:'Facebook', handle:'/NeuroMovePe' },
                { icon:'📸', nombre:'Instagram', handle:'@neuromove.pe' },
                { icon:'💼', nombre:'LinkedIn', handle:'NeuroMove Perú' },
              ].map((r,i) => (
                <div key={i} style={s.socialRow}>
                  <span style={{fontSize:20}}>{r.icon}</span>
                  <div>
                    <div style={s.socialNom}>{r.nombre}</div>
                    <div style={s.socialHandle}>{r.handle}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mapa placeholder */}
            <div style={s.mapPlaceholder}>
              <div style={s.mapOverlay}>
                <span style={{fontSize:32}}>📍</span>
                <p style={{fontSize:13, color:'rgba(232,237,245,0.5)', marginTop:8}}>Lima, Perú</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div style={s.faqSection}>
          <h2 style={s.faqTitle}>Preguntas frecuentes</h2>
          <div style={s.faqList}>
            {FAQS.map((f, i) => (
              <div key={i} style={s.faqItem(faqOpen===i)} onClick={() => setFaqOpen(faqOpen===i?null:i)}>
                <div style={s.faqQ}>
                  <span>{f.q}</span>
                  <span style={s.faqArrow(faqOpen===i)}>{faqOpen===i?'▲':'▼'}</span>
                </div>
                {faqOpen===i && <div style={s.faqA}>{f.a}</div>}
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
  sub: { fontSize:16, color:'rgba(232,237,245,0.55)', maxWidth:520, margin:'0 auto', lineHeight:1.7 },

  layout: { display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:24, marginBottom:80 },

  formSection: {
    background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)',
    borderRadius:20, padding:'32px 28px',
  },
  form: { display:'flex', flexDirection:'column', gap:20 },
  formTitle: { fontSize:20, fontWeight:700, fontFamily:'Syne', marginBottom:4 },
  row: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 },
  field: { display:'flex', flexDirection:'column', gap:7 },
  label: { fontSize:12, fontWeight:600, color:'rgba(232,237,245,0.6)', letterSpacing:0.3 },
  input: {
    background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)',
    borderRadius:10, padding:'11px 14px', fontSize:14,
    color:'#E8EDF5', fontFamily:'Plus Jakarta Sans, sans-serif',
    outline:'none', transition:'border-color 0.2s',
    WebkitAppearance:'none',
  },
  textarea: { minHeight:110, resize:'vertical' },
  submitBtn: {
    display:'inline-flex', alignItems:'center', justifyContent:'center',
    background:'#0ABFBC', color:'#060D1F', border:'none',
    borderRadius:12, padding:'14px 24px', fontSize:15, fontWeight:700,
    cursor:'pointer', boxShadow:'0 4px 20px rgba(10,191,188,0.3)',
    fontFamily:'Plus Jakarta Sans, sans-serif',
  },

  success: { textAlign:'center', padding:'40px 20px' },
  successIcon: { fontSize:56, marginBottom:16 },
  successTitle: { fontSize:24, fontWeight:800, fontFamily:'Syne', marginBottom:10, color:'#0ABFBC' },
  successText: { fontSize:14, color:'rgba(232,237,245,0.6)', lineHeight:1.7, marginBottom:24 },
  resetBtn: {
    background:'transparent', border:'1px solid rgba(255,255,255,0.15)',
    color:'rgba(232,237,245,0.7)', borderRadius:10, padding:'10px 20px',
    fontSize:13, cursor:'pointer', fontFamily:'Plus Jakarta Sans, sans-serif',
  },

  infoSection: { display:'flex', flexDirection:'column', gap:14 },
  infoCard: {
    background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)',
    borderRadius:16, padding:'20px 20px',
  },
  infoTitle: { fontSize:15, fontWeight:700, fontFamily:'Syne', marginBottom:16, color:'rgba(232,237,245,0.8)' },
  infoRow: { display:'flex', alignItems:'flex-start', gap:12, marginBottom:14 },
  infoIcon: { fontSize:18, flexShrink:0, marginTop:1 },
  infoLabel: { fontSize:10, color:'rgba(232,237,245,0.35)', textTransform:'uppercase', letterSpacing:0.5, marginBottom:2 },
  infoVal: { fontSize:13, color:'rgba(232,237,245,0.7)', lineHeight:1.5 },

  socialRow: { display:'flex', alignItems:'center', gap:12, marginBottom:12 },
  socialNom: { fontSize:13, fontWeight:600, color:'rgba(232,237,245,0.8)' },
  socialHandle: { fontSize:12, color:'#0ABFBC' },

  mapPlaceholder: {
    background:'rgba(10,191,188,0.04)', border:'1px solid rgba(10,191,188,0.15)',
    borderRadius:14, height:100,
    display:'flex', alignItems:'center', justifyContent:'center',
  },
  mapOverlay: { textAlign:'center' },

  faqSection: { },
  faqTitle: { fontSize:26, fontWeight:800, fontFamily:'Syne', marginBottom:24 },
  faqList: { display:'flex', flexDirection:'column', gap:8 },
  faqItem: (open) => ({
    background: open ? 'rgba(10,191,188,0.06)' : 'rgba(255,255,255,0.04)',
    border: open ? '1px solid rgba(10,191,188,0.2)' : '1px solid rgba(255,255,255,0.08)',
    borderRadius:12, padding:'16px 18px', cursor:'pointer', transition:'all 0.2s',
  }),
  faqQ: { display:'flex', justifyContent:'space-between', alignItems:'center', gap:12,
    fontSize:14, fontWeight:600, color:'rgba(232,237,245,0.85)' },
  faqArrow: (open) => ({ color:open?'#0ABFBC':'rgba(232,237,245,0.3)', fontSize:11, flexShrink:0 }),
  faqA: { fontSize:13, color:'rgba(232,237,245,0.55)', lineHeight:1.75, marginTop:12 },
};
