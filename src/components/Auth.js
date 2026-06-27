import React, { useState } from 'react';

// ── LOGIN ─────────────────────────────────────────────────────────────
export function Login({ setActivePage, setCurrentUser }) {
  const [form, setForm] = useState({ email:'', password:'' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (k,v) => setForm(f=>({...f,[k]:v}));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Error al iniciar sesión');
      }
      localStorage.setItem('currentUser', JSON.stringify(data));
      setCurrentUser(data);
      setActivePage('dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page}>
      <div style={s.bg}/>
      <div style={s.card}>

        <div style={s.logoArea}>
          <div style={s.logoIcon}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L14.5 9H22L16 13.5L18.5 20.5L12 16L5.5 20.5L8 13.5L2 9H9.5L12 2Z" fill="#0ABFBC"/>
            </svg>
          </div>
          <span style={s.logoText}>Kalpa<span style={{color:'#0ABFBC'}}>Tec</span></span>
        </div>

        <h1 style={s.title}>Bienvenido de vuelta</h1>
        <p style={s.sub}>Inicia sesión para ver el historial de tus sesiones y el progreso del paciente.</p>

        <form onSubmit={submit} style={s.form}>
          <div style={s.field}>
            <label style={s.label}>Correo electrónico</label>
            <input style={s.input} type="email" placeholder="correo@ejemplo.com"
              value={form.email} onChange={e=>handle('email',e.target.value)} required/>
          </div>
          <div style={s.field}>
            <label style={s.label}>Contraseña</label>
            <input style={s.input} type="password" placeholder="••••••••"
              value={form.password} onChange={e=>handle('password',e.target.value)} required/>
          </div>

          {error && <div style={s.error}>{error}</div>}

          <button type="submit" style={s.btn} disabled={loading}>
            {loading ? <span style={s.spinner}/> : 'Iniciar sesión'}
          </button>
        </form>

        <div style={s.roles}>
          <div style={s.rolesTitle}>Tipos de acceso</div>
          <div style={s.rolesGrid}>
            {[
              {icon:'👨‍⚕️', label:'Fisioterapeuta', desc:'Ver métricas y reportes'},
              {icon:'👪', label:'Familia', desc:'Progreso del paciente'},
              {icon:'👶', label:'Paciente', desc:'Acceso al juego'},
            ].map((r,i)=>(
              <div key={i} style={s.roleCard}>
                <span style={{fontSize:22}}>{r.icon}</span>
                <div style={s.roleLabel}>{r.label}</div>
                <div style={s.roleDesc}>{r.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <p style={s.switchText}>
          ¿No tienes cuenta?{' '}
          <button style={s.switchBtn} onClick={() => setActivePage('register')}>
            Regístrate aquí
          </button>
        </p>

        <button style={s.backBtn} onClick={() => setActivePage('inicio')}>
          ← Volver al inicio
        </button>
      </div>
    </div>
  );
}

// ── REGISTER ──────────────────────────────────────────────────────────
export function Register({ setActivePage }) {
  const [form, setForm] = useState({ nombre:'', email:'', password:'', confirm:'', rol:'', institucion:'' });
  const [step, setStep]   = useState(1);
  const [done, setDone]   = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (k,v) => setForm(f=>({...f,[k]:v}));

  const next = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError('Las contraseñas no coinciden');
      return;
    }
    setError('');
    setStep(2);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.rol) {
      setError('Por favor, selecciona tu rol');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: form.nombre,
          email: form.email,
          password: form.password,
          rol: form.rol,
          institucion: form.institucion
        })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Error al registrar el usuario');
      }
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (done) return (
    <div style={s.page}>
      <div style={s.bg}/>
      <div style={s.card}>
        <div style={{textAlign:'center', padding:'20px 0'}}>
          <div style={{fontSize:60, marginBottom:16}}>🎉</div>
          <h2 style={{fontFamily:'Syne',fontSize:26,marginBottom:10,color:'#0ABFBC'}}>¡Registro exitoso!</h2>
          <p style={{fontSize:14,color:'rgba(232,237,245,0.55)',lineHeight:1.7,marginBottom:24}}>
            Hola {form.nombre}, tu cuenta ha sido creada.<br/>Ya puedes iniciar sesión con tus credenciales.
          </p>
          <button style={s.btn} onClick={() => setActivePage('login')}>Ir a iniciar sesión</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={s.page}>
      <div style={s.bg}/>
      <div style={s.card}>

        <div style={s.logoArea}>
          <div style={s.logoIcon}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L14.5 9H22L16 13.5L18.5 20.5L12 16L5.5 20.5L8 13.5L2 9H9.5L12 2Z" fill="#0ABFBC"/>
            </svg>
          </div>
          <span style={s.logoText}>Kalpa<span style={{color:'#0ABFBC'}}>Tec</span></span>
        </div>

        {/* Steps */}
        <div style={s.steps}>
          {[1,2].map(n => (
            <div key={n} style={s.stepItem}>
              <div style={s.stepCircle(step>=n)}>{n}</div>
              <span style={s.stepLabel(step>=n)}>{n===1?'Datos personales':'Tipo de cuenta'}</span>
            </div>
          ))}
          <div style={s.stepLine}/>
        </div>

        <h1 style={s.title}>Crear una cuenta</h1>

        {step === 1 ? (
          <form onSubmit={next} style={s.form}>
            <div style={s.field}>
              <label style={s.label}>Nombre completo *</label>
              <input style={s.input} placeholder="Tu nombre completo"
                value={form.nombre} onChange={e=>handle('nombre',e.target.value)} required/>
            </div>
            <div style={s.field}>
              <label style={s.label}>Correo electrónico *</label>
              <input style={s.input} type="email" placeholder="correo@ejemplo.com"
                value={form.email} onChange={e=>handle('email',e.target.value)} required/>
            </div>
            <div style={s.field}>
              <label style={s.label}>Contraseña *</label>
              <input style={s.input} type="password" placeholder="Mínimo 8 caracteres"
                value={form.password} onChange={e=>handle('password',e.target.value)} required minLength={8}/>
            </div>
            <div style={s.field}>
              <label style={s.label}>Confirmar contraseña *</label>
              <input style={s.input} type="password" placeholder="Repite tu contraseña"
                value={form.confirm} onChange={e=>handle('confirm',e.target.value)} required/>
            </div>
            
            {error && <div style={s.error}>{error}</div>}
            
            <button type="submit" style={s.btn}>Continuar →</button>
          </form>
        ) : (
          <form onSubmit={submit} style={s.form}>
            <div style={s.field}>
              <label style={s.label}>¿Cuál es tu rol? *</label>
              <div style={s.rolGrid}>
                {[
                  {val:'fisioterapeuta', icon:'👨‍⚕️', label:'Fisioterapeuta'},
                  {val:'familia', icon:'👪', label:'Familiar del paciente'},
                  {val:'paciente', icon:'👶', label:'Paciente'},
                  {val:'investigador', icon:'🔬', label:'Investigador'},
                ].map(r => (
                  <button type="button" key={r.val}
                    style={s.rolBtn(form.rol===r.val)}
                    onClick={() => handle('rol', r.val)}>
                    <span style={{fontSize:24}}>{r.icon}</span>
                    <span style={{fontSize:12, fontWeight:600, marginTop:6}}>{r.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div style={s.field}>
              <label style={s.label}>Institución / Hospital (opcional)</label>
              <input style={s.input} placeholder="Nombre de tu institución"
                value={form.institucion} onChange={e=>handle('institucion',e.target.value)}/>
            </div>
            <div style={s.termsRow}>
              <input type="checkbox" id="terms" required style={{accentColor:'#0ABFBC'}}/>
              <label htmlFor="terms" style={s.termsLabel}>
                Acepto los términos de uso y la política de privacidad de KalpaTec.
              </label>
            </div>
            
            {error && <div style={s.error}>{error}</div>}
            
            <div style={{display:'flex', gap:10}}>
              <button type="button" style={s.backBtnSm} onClick={() => { setError(''); setStep(1); }} disabled={loading}>← Atrás</button>
              <button type="submit" style={{...s.btn, flex:1}} disabled={loading}>
                {loading ? <span style={s.spinner}/> : 'Crear cuenta'}
              </button>
            </div>
          </form>
        )}

        <p style={s.switchText}>
          ¿Ya tienes cuenta?{' '}
          <button style={s.switchBtn} onClick={() => setActivePage('login')} disabled={loading}>
            Inicia sesión
          </button>
        </p>

        <button style={s.backBtn} onClick={() => setActivePage('inicio')} disabled={loading}>
          ← Volver al inicio
        </button>
      </div>
    </div>
  );
}

// ── Estilos compartidos ───────────────────────────────────────────────
const s = {
  page: {
    minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center',
    padding:'80px 24px 40px', position:'relative',
  },
  bg: {
    position:'fixed', inset:0, zIndex:-1,
    background:`radial-gradient(ellipse 600px 600px at 20% 20%, rgba(10,191,188,0.08) 0%, transparent 60%),
                radial-gradient(ellipse 400px 400px at 80% 80%, rgba(123,94,167,0.08) 0%, transparent 60%)`,
  },
  card: {
    width:'100%', maxWidth:480,
    background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.1)',
    borderRadius:24, padding:'36px 32px',
    boxShadow:'0 24px 80px rgba(0,0,0,0.5)',
  },
  logoArea: {
    display:'flex', alignItems:'center', gap:10, marginBottom:28,
  },
  logoIcon: {
    width:42, height:42, borderRadius:12,
    background:'rgba(10,191,188,0.12)', border:'1px solid rgba(10,191,188,0.3)',
    display:'flex', alignItems:'center', justifyContent:'center',
  },
  logoText: { fontFamily:'Syne', fontWeight:800, fontSize:20, color:'#E8EDF5' },

  title: { fontSize:24, fontWeight:800, fontFamily:'Syne', marginBottom:8 },
  sub: { fontSize:14, color:'rgba(232,237,245,0.5)', lineHeight:1.6, marginBottom:24 },

  steps: { display:'flex', alignItems:'center', gap:0, marginBottom:24, position:'relative' },
  stepLine: {
    position:'absolute', top:14, left:24, right:24, height:1,
    background:'rgba(255,255,255,0.1)', zIndex:0,
  },
  stepItem: { display:'flex', flexDirection:'column', alignItems:'center', gap:6, flex:1, position:'relative', zIndex:1 },
  stepCircle: (active) => ({
    width:28, height:28, borderRadius:'50%',
    background: active ? '#0ABFBC' : 'rgba(255,255,255,0.1)',
    border: active ? '2px solid #0ABFBC' : '2px solid rgba(255,255,255,0.15)',
    display:'flex', alignItems:'center', justifyContent:'center',
    fontSize:12, fontWeight:700,
    color: active ? '#060D1F' : 'rgba(232,237,245,0.4)',
  }),
  stepLabel: (active) => ({
    fontSize:10, fontWeight:600,
    color: active ? 'rgba(232,237,245,0.8)' : 'rgba(232,237,245,0.3)',
    textAlign:'center',
  }),

  form: { display:'flex', flexDirection:'column', gap:16, marginBottom:20 },
  field: { display:'flex', flexDirection:'column', gap:6 },
  label: { fontSize:12, fontWeight:600, color:'rgba(232,237,245,0.55)', letterSpacing:0.3 },
  input: {
    background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)',
    borderRadius:10, padding:'11px 14px', fontSize:14,
    color:'#E8EDF5', fontFamily:'Plus Jakarta Sans, sans-serif',
    outline:'none', WebkitAppearance:'none',
  },
  btn: {
    background:'#0ABFBC', color:'#060D1F', border:'none',
    borderRadius:12, padding:'13px', fontSize:15, fontWeight:700,
    cursor:'pointer', fontFamily:'Plus Jakarta Sans, sans-serif',
    boxShadow:'0 4px 20px rgba(10,191,188,0.3)',
    display:'flex', alignItems:'center', justifyContent:'center', gap:8,
  },
  backBtnSm: {
    background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)',
    color:'rgba(232,237,245,0.6)', borderRadius:12, padding:'13px 16px',
    fontSize:14, cursor:'pointer', fontFamily:'Plus Jakarta Sans, sans-serif',
  },
  error: {
    background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.3)',
    borderRadius:8, padding:'10px 14px', fontSize:13, color:'#fca5a5',
  },
  spinner: {
    display:'inline-block', width:18, height:18, borderRadius:'50%',
    border:'2px solid rgba(6,13,31,0.3)', borderTopColor:'#060D1F',
    animation:'spin 0.7s linear infinite',
  },

  roles: {
    background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)',
    borderRadius:12, padding:'16px', marginBottom:20,
  },
  rolesTitle: { fontSize:11, color:'rgba(232,237,245,0.35)', textTransform:'uppercase', letterSpacing:0.5, marginBottom:12 },
  rolesGrid: { display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8 },
  roleCard: {
    display:'flex', flexDirection:'column', alignItems:'center', gap:4,
    background:'rgba(255,255,255,0.04)', borderRadius:10, padding:'10px 6px',
    textAlign:'center',
  },
  roleLabel: { fontSize:11, fontWeight:700, color:'rgba(232,237,245,0.7)' },
  roleDesc: { fontSize:10, color:'rgba(232,237,245,0.3)' },

  rolGrid: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 },
  rolBtn: (active) => ({
    display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
    gap:4, padding:'14px 10px',
    background: active ? 'rgba(10,191,188,0.1)' : 'rgba(255,255,255,0.04)',
    border: active ? '1px solid rgba(10,191,188,0.4)' : '1px solid rgba(255,255,255,0.08)',
    borderRadius:12, cursor:'pointer', color:'rgba(232,237,245,0.8)',
    fontFamily:'Plus Jakarta Sans, sans-serif', transition:'all 0.2s',
  }),
  termsRow: { display:'flex', alignItems:'flex-start', gap:10 },
  termsLabel: { fontSize:12, color:'rgba(232,237,245,0.45)', lineHeight:1.5 },

  switchText: { textAlign:'center', fontSize:13, color:'rgba(232,237,245,0.4)', marginBottom:16 },
  switchBtn: {
    background:'none', border:'none', color:'#0ABFBC', fontWeight:700,
    fontSize:13, cursor:'pointer', fontFamily:'Plus Jakarta Sans, sans-serif',
  },
  backBtn: {
    display:'block', width:'100%', textAlign:'center',
    background:'none', border:'none', color:'rgba(232,237,245,0.25)',
    fontSize:12, cursor:'pointer', fontFamily:'Plus Jakarta Sans, sans-serif',
  },
};
