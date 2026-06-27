import React, { useState, useEffect } from 'react';

// Helpers to format data
function formatDate(isoString) {
  try {
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return isoString;
    return d.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (e) {
    return isoString;
  }
}

function formatDuration(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function Dashboard({ setActivePage, currentUser }) {
  const [sessions, setSessions] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Therapist-specific state
  const [selectedPatientId, setSelectedPatientId] = useState(null);

  useEffect(() => {
    if (!currentUser) {
      setActivePage('login');
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError('');
      try {
        if (currentUser.rol === 'fisioterapeuta') {
          // Fetch users list and all sessions
          const [usersRes, sessionsRes] = await Promise.all([
            fetch('/api/users'),
            fetch('/api/sessions')
          ]);
          
          if (!usersRes.ok || !sessionsRes.ok) {
            throw new Error('Error al cargar datos del servidor');
          }
          
          const usersData = await usersRes.json();
          const sessionsData = await sessionsRes.json();
          
          setUsers(usersData);
          setSessions(sessionsData);
        } else {
          // Fetch sessions for active patient
          const res = await fetch(`/api/sessions?userId=${currentUser.id}`);
          if (!res.ok) {
            throw new Error('Error al cargar historial de sesiones');
          }
          const data = await res.json();
          setSessions(data);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currentUser, setActivePage]);

  if (!currentUser) return null;

  // Loader state
  if (loading) {
    return (
      <div style={s.page}>
        <div style={s.bg}/>
        <div style={s.loaderWrap}>
          <div style={s.spinner}/>
          <p style={{marginTop: 16, color: 'rgba(232,237,245,0.6)'}}>Cargando panel clínico...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div style={s.page}>
        <div style={s.bg}/>
        <div style={s.errorWrap}>
          <div style={{fontSize: 48, marginBottom: 12}}>⚠️</div>
          <h2 style={{fontFamily: 'Syne', color: '#ef4444', marginBottom: 8}}>Error al cargar el panel</h2>
          <p style={{color: 'rgba(232,237,245,0.6)', marginBottom: 20}}>{error}</p>
          <button style={s.btnPrimary} onClick={() => window.location.reload()}>Reintentar</button>
        </div>
      </div>
    );
  }

  // Filter sessions and calculate stats depending on view role
  const patientUsers = users.filter(u => u.rol === 'paciente' || u.rol === 'familia');
  
  // Calculate Patient stats (either for self or selected patient)
  const targetUserId = currentUser.rol === 'fisioterapeuta' ? selectedPatientId : currentUser.id;
  const filteredSessions = targetUserId 
    ? sessions.filter(s => s.userId === targetUserId)
    : sessions;

  const totalSessions = filteredSessions.length;
  const maxScore = filteredSessions.reduce((max, s) => s.score > max ? s.score : max, 0);
  const totalReps = filteredSessions.reduce((sum, s) => sum + s.reps, 0);
  const maxCombo = filteredSessions.reduce((max, s) => s.combo > max ? s.combo : max, 0);
  const totalDuration = filteredSessions.reduce((sum, s) => sum + s.secs, 0);

  const selectedPatient = selectedPatientId ? users.find(u => u.id === selectedPatientId) : null;

  return (
    <div style={s.page}>
      <div style={s.bg}/>
      
      <div style={s.container}>
        
        {/* HEADER */}
        <header style={s.header}>
          <div>
            <div style={s.roleBadge}>
              {currentUser.rol === 'fisioterapeuta' ? '👨‍⚕️ Fisioterapeuta' : currentUser.rol === 'familia' ? '👪 Familiar' : '👶 Paciente'}
            </div>
            <h1 style={s.title}>
              Hola, <span style={{color: '#0ABFBC'}}>{currentUser.nombre}</span>
            </h1>
            <p style={s.subtitle}>
              {currentUser.rol === 'fisioterapeuta' 
                ? `Monitoreo clínico de pacientes${currentUser.institucion ? ` en ${currentUser.institucion}` : ''}.`
                : `Revisa tus avances de rehabilitación y sesiones de juego.`}
            </p>
          </div>
          
          <div style={s.headerCtas}>
            <button style={s.btnPlay} onClick={() => setActivePage('juegos')}>
              🎮 Ir a Jugar
            </button>
          </div>
        </header>

        {/* --- THERAPIST VIEW --- */}
        {currentUser.rol === 'fisioterapeuta' ? (
          <div style={s.dashboardLayout} className="dashboard-layout">
            
            {/* Left Column: Patients List */}
            <div style={s.sidebar}>
              <h2 style={s.sectionTitle}>Pacientes Registrados ({patientUsers.length})</h2>
              
              <div style={s.patientsList}>
                {patientUsers.length === 0 ? (
                  <div style={s.emptyCard}>
                    <p style={{fontSize: 13, color: 'rgba(232,237,245,0.4)'}}>No hay pacientes registrados aún.</p>
                  </div>
                ) : (
                  patientUsers.map(patient => {
                    const isSelected = selectedPatientId === patient.id;
                    const pSessions = sessions.filter(s => s.userId === patient.id);
                    return (
                      <div 
                        key={patient.id} 
                        style={s.patientCard(isSelected)} 
                        onClick={() => setSelectedPatientId(isSelected ? null : patient.id)}
                      >
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                          <span style={s.patientName}>{patient.nombre}</span>
                          <span style={s.patientRoleTag(patient.rol)}>{patient.rol === 'familia' ? 'Familia' : 'Paciente'}</span>
                        </div>
                        <p style={s.patientEmail}>{patient.email}</p>
                        {patient.institucion && <p style={s.patientInst}>🏫 {patient.institucion}</p>}
                        
                        <div style={s.patientFooter}>
                          <span>📅 Registro: {new Date(patient.createdAt).toLocaleDateString()}</span>
                          <span style={{color: '#0ABFBC', fontWeight: 700}}>{pSessions.length} {pSessions.length === 1 ? 'partida' : 'partidas'}</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right Column: Sessions details */}
            <div style={s.mainContent}>
              {selectedPatient ? (
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20}}>
                  <div>
                    <h2 style={{...s.sectionTitle, marginBottom: 4}}>Historial Clínico: {selectedPatient.nombre}</h2>
                    <p style={{fontSize: 13, color: 'rgba(232,237,245,0.5)'}}>Analizando rendimiento articular en Cazador de Estrellas.</p>
                  </div>
                  <button style={s.btnOutline} onClick={() => setSelectedPatientId(null)}>
                    ❌ Limpiar Filtro
                  </button>
                </div>
              ) : (
                <div style={{marginBottom: 20}}>
                  <h2 style={{...s.sectionTitle, marginBottom: 4}}>Actividad General del Centro</h2>
                  <p style={{fontSize: 13, color: 'rgba(232,237,245,0.5)'}}>Mostrando todas las sesiones de juego de la institución.</p>
                </div>
              )}

              {/* STATS CARDS */}
              <div style={s.statsGrid} className="dashboard-stats-grid">
                <div style={s.statCard}>
                  <div style={s.statHeader}>
                    <span style={{fontSize: 24}}>🎮</span>
                    <span style={s.statLabel}>Sesiones Totales</span>
                  </div>
                  <div style={s.statNumber}>{totalSessions}</div>
                  <div style={s.statDesc}>Partidas completadas</div>
                </div>
                
                <div style={s.statCard}>
                  <div style={s.statHeader}>
                    <span style={{fontSize: 24}}>🏆</span>
                    <span style={s.statLabel}>Puntaje Récord</span>
                  </div>
                  <div style={s.statNumber}>{maxScore}</div>
                  <div style={s.statDesc}>Puntos máximos</div>
                </div>

                <div style={s.statCard}>
                  <div style={s.statHeader}>
                    <span style={{fontSize: 24}}>🦵</span>
                    <span style={s.statLabel}>Repeticiones Totales</span>
                  </div>
                  <div style={s.statNumber}>{totalReps}</div>
                  <div style={s.statDesc}>Flexiones de rodilla/pierna</div>
                </div>

                <div style={s.statCard}>
                  <div style={s.statHeader}>
                    <span style={{fontSize: 24}}>🔥</span>
                    <span style={s.statLabel}>Combo Récord</span>
                  </div>
                  <div style={s.statNumber}>{maxCombo}x</div>
                  <div style={s.statDesc}>Racha de aciertos</div>
                </div>

                <div style={s.statCard}>
                  <div style={s.statHeader}>
                    <span style={{fontSize: 24}}>⏱️</span>
                    <span style={s.statLabel}>Tiempo de Terapia</span>
                  </div>
                  <div style={s.statNumber}>{formatDuration(totalDuration)}</div>
                  <div style={s.statDesc}>Minutos de actividad física</div>
                </div>
              </div>

              {/* SESSIONS TABLE */}
              <div style={s.tableCard}>
                <h3 style={{fontFamily: 'Syne', fontSize: 18, marginBottom: 16}}>Historial de Sesiones</h3>
                {filteredSessions.length === 0 ? (
                  <div style={{textAlign: 'center', padding: '40px 0'}}>
                    <p style={{color: 'rgba(232,237,245,0.4)', fontSize: 14}}>No hay sesiones registradas para este paciente.</p>
                  </div>
                ) : (
                  <div style={{overflowX: 'auto'}}>
                    <table style={s.table}>
                      <thead>
                        <tr>
                          <th style={s.th}>Fecha y Hora</th>
                          {!selectedPatient && <th style={s.th}>Paciente</th>}
                          <th style={s.th}>Nivel</th>
                          <th style={s.th}>Puntaje</th>
                          <th style={s.th}>Repeticiones</th>
                          <th style={s.th}>Combo Máx</th>
                          <th style={s.th}>Duración</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredSessions.map(session => (
                          <tr key={session.id} style={s.tr}>
                            <td style={s.td}>{formatDate(session.date)}</td>
                            {!selectedPatient && <td style={{...s.td, color: '#0ABFBC', fontWeight: 600}}>{session.userName}</td>}
                            <td style={s.td}>Nivel {session.level}</td>
                            <td style={{...s.td, fontWeight: 700}}>{session.score} pts</td>
                            <td style={s.td}>{session.reps} flex</td>
                            <td style={s.td}><span style={{color: '#ff8c00', fontWeight: 600}}>{session.combo}x</span></td>
                            <td style={s.td}>{formatDuration(session.secs)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

          </div>
        ) : (
          /* --- PATIENT / FAMILY VIEW --- */
          <div style={{display: 'flex', flexDirection: 'column', gap: 24}}>
            
            {/* STATS CARDS */}
            <div style={s.statsGrid} className="dashboard-stats-grid">
              <div style={s.statCard}>
                <div style={s.statHeader}>
                  <span style={{fontSize: 24}}>🎮</span>
                  <span style={s.statLabel}>Partidas Jugadas</span>
                </div>
                <div style={s.statNumber}>{totalSessions}</div>
                <div style={s.statDesc}>Sesiones completadas</div>
              </div>
              
              <div style={s.statCard}>
                <div style={s.statHeader}>
                  <span style={{fontSize: 24}}>🏆</span>
                  <span style={s.statLabel}>Puntaje Récord</span>
                </div>
                <div style={s.statNumber}>{maxScore}</div>
                <div style={s.statDesc}>Puntos máximos conseguidos</div>
              </div>

              <div style={s.statCard}>
                <div style={s.statHeader}>
                  <span style={{fontSize: 24}}>🦵</span>
                  <span style={s.statLabel}>Ejercicios Logrados</span>
                </div>
                <div style={s.statNumber}>{totalReps}</div>
                <div style={s.statDesc}>Repeticiones totales</div>
              </div>

              <div style={s.statCard}>
                <div style={s.statHeader}>
                  <span style={{fontSize: 24}}>🔥</span>
                  <span style={s.statLabel}>Combo Récord</span>
                </div>
                <div style={s.statNumber}>{maxCombo}x</div>
                <div style={s.statDesc}>Racha máxima sin errores</div>
              </div>

              <div style={s.statCard}>
                <div style={s.statHeader}>
                  <span style={{fontSize: 24}}>⏱️</span>
                  <span style={s.statLabel}>Tiempo Total</span>
                </div>
                <div style={s.statNumber}>{formatDuration(totalDuration)}</div>
                <div style={s.statDesc}>Minutos totales de juego</div>
              </div>
            </div>

            {/* SESSIONS TABLE */}
            <div style={s.tableCard}>
              <h3 style={{fontFamily: 'Syne', fontSize: 18, marginBottom: 16}}>Mis Sesiones de Rehabilitación</h3>
              {filteredSessions.length === 0 ? (
                <div style={{textAlign: 'center', padding: '60px 0'}}>
                  <div style={{fontSize: 48, marginBottom: 16}}>✨</div>
                  <h4 style={{fontFamily: 'Syne', fontSize: 16, marginBottom: 8}}>¡Aún no has jugado ninguna partida!</h4>
                  <p style={{color: 'rgba(232,237,245,0.4)', fontSize: 13, marginBottom: 20}}>Completa tu primera sesión de "Cazador de Estrellas" para ver tu progreso.</p>
                  <button style={s.btnPrimary} onClick={() => setActivePage('juegos')}>Jugar Ahora</button>
                </div>
              ) : (
                <div style={{overflowX: 'auto'}}>
                  <table style={s.table}>
                    <thead>
                      <tr>
                        <th style={s.th}>Fecha y Hora</th>
                        <th style={s.th}>Nivel</th>
                        <th style={s.th}>Puntaje Obtenido</th>
                        <th style={s.th}>Repeticiones</th>
                        <th style={s.th}>Combo Máximo</th>
                        <th style={s.th}>Tiempo Jugado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredSessions.map(session => (
                        <tr key={session.id} style={s.tr}>
                          <td style={s.td}>{formatDate(session.date)}</td>
                          <td style={s.td}>Nivel {session.level}</td>
                          <td style={{...s.td, color: '#0ABFBC', fontWeight: 700}}>{session.score} pts</td>
                          <td style={s.td}>{session.reps} movimientos</td>
                          <td style={s.td}><span style={{color: '#ff8c00', fontWeight: 600}}>{session.combo}x</span></td>
                          <td style={s.td}>{formatDuration(session.secs)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

const s = {
  page: {
    minHeight: '100vh',
    padding: '100px 24px 60px',
    position: 'relative',
    color: '#E8EDF5',
  },
  bg: {
    position: 'fixed',
    inset: 0,
    zIndex: -1,
    background: `radial-gradient(ellipse 600px 600px at 80% 20%, rgba(10,191,188,0.06) 0%, transparent 60%),
                radial-gradient(ellipse 400px 400px at 15% 75%, rgba(123,94,167,0.06) 0%, transparent 60%)`,
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    width: '100%',
  },
  loaderWrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60vh',
  },
  spinner: {
    width: 40,
    height: 40,
    borderRadius: '50%',
    border: '3px solid rgba(10,191,188,0.2)',
    borderTopColor: '#0ABFBC',
    animation: 'spin 0.8s linear infinite',
  },
  errorWrap: {
    textAlign: 'center',
    padding: '40px 24px',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 20,
    maxWidth: 400,
    margin: '100px auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 20,
    marginBottom: 36,
    flexWrap: 'wrap',
  },
  roleBadge: {
    display: 'inline-block',
    padding: '4px 10px',
    borderRadius: 6,
    background: 'rgba(10,191,188,0.12)',
    border: '1px solid rgba(10,191,188,0.3)',
    color: '#0ABFBC',
    fontSize: 12,
    fontWeight: 700,
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  title: {
    fontSize: 32,
    fontWeight: 850,
    fontFamily: 'Syne, sans-serif',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: 'rgba(232,237,245,0.5)',
    lineHeight: 1.5,
  },
  headerCtas: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  btnPlay: {
    background: '#0ABFBC',
    color: '#060D1F',
    border: 'none',
    borderRadius: 10,
    padding: '12px 20px',
    fontSize: 14,
    fontWeight: 700,
    boxShadow: '0 4px 20px rgba(10,191,188,0.3)',
    transition: 'all 0.2s',
    cursor: 'pointer',
  },
  btnPrimary: {
    background: '#0ABFBC',
    color: '#060D1F',
    border: 'none',
    borderRadius: 8,
    padding: '10px 18px',
    fontSize: 13,
    fontWeight: 700,
    transition: 'all 0.2s',
    cursor: 'pointer',
  },
  btnOutline: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#E8EDF5',
    borderRadius: 8,
    padding: '10px 18px',
    fontSize: 13,
    fontWeight: 600,
    transition: 'all 0.2s',
    cursor: 'pointer',
  },
  dashboardLayout: {
    display: 'grid',
    gridTemplateColumns: '320px 1fr',
    gap: 24,
    alignItems: 'start',
    '@media(max-width: 900px)': {
      gridTemplateColumns: '1fr',
    },
  },
  sidebar: {
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 20,
    padding: 20,
  },
  sectionTitle: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 20,
    fontWeight: 700,
    marginBottom: 16,
  },
  patientsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  patientCard: (active) => ({
    padding: 14,
    borderRadius: 12,
    background: active ? 'rgba(10,191,188,0.08)' : 'rgba(255,255,255,0.03)',
    border: active ? '1px solid rgba(10,191,188,0.4)' : '1px solid rgba(255,255,255,0.06)',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  }),
  patientName: {
    fontWeight: 700,
    fontSize: 14,
    color: '#E8EDF5',
  },
  patientRoleTag: (rol) => ({
    fontSize: 10,
    padding: '2px 6px',
    borderRadius: 4,
    fontWeight: 750,
    background: rol === 'familia' ? 'rgba(123,94,167,0.15)' : 'rgba(10,191,188,0.12)',
    color: rol === 'familia' ? '#b388ff' : '#0ABFBC',
  }),
  patientEmail: {
    fontSize: 12,
    color: 'rgba(232,237,245,0.4)',
    margin: '4px 0 8px',
  },
  patientInst: {
    fontSize: 11,
    color: 'rgba(232,237,245,0.5)',
    margin: '4px 0',
  },
  patientFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: 10,
    color: 'rgba(232,237,245,0.3)',
    borderTop: '1px solid rgba(255,255,255,0.04)',
    paddingTop: 8,
    marginTop: 8,
  },
  emptyCard: {
    padding: 24,
    textAlign: 'center',
  },
  mainContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: 16,
  },
  statCard: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 20,
    boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
  },
  statHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: 600,
    color: 'rgba(232,237,245,0.4)',
    textTransform: 'uppercase',
    letterSpacing: '0.3px',
  },
  statNumber: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 32,
    fontWeight: 800,
    color: '#0ABFBC',
    marginBottom: 4,
  },
  statDesc: {
    fontSize: 11,
    color: 'rgba(232,237,245,0.35)',
    lineHeight: 1.3,
  },
  tableCard: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 20,
    padding: 24,
    boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    fontSize: 13,
  },
  th: {
    padding: '12px 16px',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
    color: 'rgba(232,237,245,0.4)',
    fontWeight: 600,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  tr: {
    borderBottom: '1px solid rgba(255,255,255,0.04)',
    transition: 'all 0.2s',
    ':hover': {
      background: 'rgba(255,255,255,0.01)',
    },
  },
  td: {
    padding: '14px 16px',
    color: 'rgba(232,237,245,0.7)',
  },
};
