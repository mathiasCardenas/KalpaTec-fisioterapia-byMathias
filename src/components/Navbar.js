import React, { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { id: 'inicio',    label: 'Inicio' },
  { id: 'terapias',  label: 'Terapias' },
  { id: 'juegos',    label: 'Juegos' },
];

export default function Navbar({ activePage, setActivePage, currentUser, logout }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const s = styles(scrolled);

  return (
    <nav style={s.nav}>
      <div style={s.inner}>
        {/* Logo */}
        <div style={s.logo} onClick={() => setActivePage('inicio')}>
          <div style={s.logoIcon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L14.5 9H22L16 13.5L18.5 20.5L12 16L5.5 20.5L8 13.5L2 9H9.5L12 2Z"
                fill="#0ABFBC" stroke="#0ABFBC" strokeWidth="0.5"/>
            </svg>
          </div>
          <span style={s.logoText}>Kalpa<span style={{color:'#0ABFBC'}}>Tec</span></span>
        </div>

        {/* Nav desktop */}
        <div style={s.navLinks} className="nav-links-desktop">
          {NAV_ITEMS.map(item => (
            <button key={item.id} style={s.navBtn(activePage === item.id)}
              onClick={() => setActivePage(item.id)}>
              {item.label}
              {activePage === item.id && <span style={s.activeDot}/>}
            </button>
          ))}
        </div>

        {/* Auth buttons */}
        <div style={s.authArea} className="auth-area-desktop">
          {currentUser ? (
            <>
              <div style={s.userBadge} title={`Rol: ${currentUser.rol}`}>
                <span>{currentUser.rol === 'fisioterapeuta' ? '👨‍⚕️' : currentUser.rol === 'familia' ? '👪' : '👶'}</span>
                <span style={{maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>{currentUser.nombre}</span>
              </div>
              <button style={s.btnDashboard} onClick={() => setActivePage('dashboard')}>
                {currentUser.rol === 'fisioterapeuta' ? 'Panel Clínico' : 'Mi Progreso'}
              </button>
              <button style={s.btnLogout} onClick={logout}>
                Salir
              </button>
            </>
          ) : (
            <>
              <button style={s.btnLogin} onClick={() => setActivePage('login')}>
                Iniciar sesión
              </button>
              <button style={s.btnRegister} onClick={() => setActivePage('register')}>
                Registrarse
              </button>
            </>
          )}
        </div>

        {/* Hamburger mobile */}
        <button style={s.hamburger} className="hamburger-mobile" onClick={() => setMenuOpen(!menuOpen)}>
          <span style={s.hLine(menuOpen, 0)}/>
          <span style={s.hLine(menuOpen, 1)}/>
          <span style={s.hLine(menuOpen, 2)}/>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={s.mobileMenu}>
          {NAV_ITEMS.map(item => (
            <button key={item.id} style={s.mobileBtn(activePage === item.id)}
              onClick={() => { setActivePage(item.id); setMenuOpen(false); }}>
              {item.label}
            </button>
          ))}
          {currentUser ? (
            <div style={{display:'flex', flexDirection:'column', gap:'8px', padding:'12px 0 4px', borderTop:'1px solid rgba(255,255,255,0.06)', marginTop:'8px'}}>
              <div style={{...s.userBadge, justifyContent:'center'}}>
                <span>{currentUser.rol === 'fisioterapeuta' ? '👨‍⚕️' : currentUser.rol === 'familia' ? '👪' : '👶'}</span>
                <span>{currentUser.nombre}</span>
              </div>
              <button style={s.btnDashboard} onClick={() => { setActivePage('dashboard'); setMenuOpen(false); }}>
                {currentUser.rol === 'fisioterapeuta' ? 'Panel Clínico' : 'Mi Progreso'}
              </button>
              <button style={{...s.btnLogout, width:'100%'}} onClick={() => { logout(); setMenuOpen(false); }}>
                Cerrar sesión
              </button>
            </div>
          ) : (
            <div style={{display:'flex', gap:'10px', padding:'12px 0 4px'}}>
              <button style={s.btnLogin} onClick={() => { setActivePage('login'); setMenuOpen(false); }}>
                Iniciar sesión
              </button>
              <button style={s.btnRegister} onClick={() => { setActivePage('register'); setMenuOpen(false); }}>
                Registrarse
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

const styles = (scrolled) => ({
  nav: {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
    background: scrolled ? 'rgba(6,13,31,0.95)' : 'transparent',
    backdropFilter: scrolled ? 'blur(20px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
    transition: 'all 0.3s ease',
  },
  inner: {
    maxWidth: 1200, margin: '0 auto',
    padding: '0 24px',
    height: 68,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
  },
  logo: {
    display: 'flex', alignItems: 'center', gap: 10,
    cursor: 'pointer', flexShrink: 0,
  },
  logoIcon: {
    width: 38, height: 38, borderRadius: 10,
    background: 'rgba(10,191,188,0.12)',
    border: '1px solid rgba(10,191,188,0.3)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  logoText: {
    fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 20,
    color: '#E8EDF5', letterSpacing: '-0.5px',
  },
  navLinks: {
    display: 'flex', alignItems: 'center', gap: 2,
    '@media(max-width:768px)': { display: 'none' },
  },
  navBtn: (active) => ({
    background: active ? 'rgba(10,191,188,0.1)' : 'transparent',
    border: 'none',
    color: active ? '#0ABFBC' : 'rgba(232,237,245,0.7)',
    fontFamily: 'Plus Jakarta Sans, sans-serif',
    fontSize: 14, fontWeight: 500,
    padding: '8px 14px', borderRadius: 8,
    cursor: 'pointer',
    position: 'relative',
    transition: 'all 0.2s',
  }),
  activeDot: {
    position: 'absolute', bottom: 4, left: '50%',
    transform: 'translateX(-50%)',
    width: 4, height: 4, borderRadius: '50%',
    background: '#0ABFBC',
    display: 'block',
  },
  authArea: { display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 },
  btnLogin: {
    background: 'transparent',
    border: '1px solid rgba(255,255,255,0.15)',
    color: 'rgba(232,237,245,0.8)',
    fontSize: 13, fontWeight: 500,
    padding: '8px 16px', borderRadius: 8,
    transition: 'all 0.2s',
    cursor: 'pointer',
  },
  btnRegister: {
    background: '#0ABFBC',
    border: '1px solid #0ABFBC',
    color: '#060D1F',
    fontSize: 13, fontWeight: 700,
    padding: '8px 16px', borderRadius: 8,
    transition: 'all 0.2s',
    cursor: 'pointer',
  },
  userBadge: {
    display: 'flex', alignItems: 'center', gap: 8,
    padding: '8px 12px', borderRadius: 8,
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    color: '#E8EDF5', fontSize: 13, fontWeight: 600,
  },
  btnDashboard: {
    background: 'rgba(10,191,188,0.12)',
    border: '1px solid rgba(10,191,188,0.3)',
    color: '#0ABFBC',
    fontSize: 13, fontWeight: 600,
    padding: '8px 16px', borderRadius: 8,
    transition: 'all 0.2s',
    cursor: 'pointer',
  },
  btnLogout: {
    background: 'transparent',
    border: '1px solid rgba(239,68,68,0.3)',
    color: '#ef4444',
    fontSize: 13, fontWeight: 500,
    padding: '8px 16px', borderRadius: 8,
    transition: 'all 0.2s',
    cursor: 'pointer',
  },
  hamburger: {
    display: 'none', flexDirection: 'column', gap: 5,
    background: 'transparent', border: 'none', cursor: 'pointer', padding: 4,
  },
  hLine: (open, i) => ({
    display: 'block', width: 22, height: 2,
    background: '#E8EDF5', borderRadius: 2,
    transition: 'all 0.3s',
    transform: open && i===0 ? 'rotate(45deg) translate(5px,5px)' :
               open && i===1 ? 'scaleX(0)' :
               open && i===2 ? 'rotate(-45deg) translate(5px,-5px)' : 'none',
  }),
  mobileMenu: {
    display: 'flex', flexDirection: 'column', gap: 4,
    padding: '12px 24px 20px',
    background: 'rgba(6,13,31,0.98)',
    borderTop: '1px solid rgba(255,255,255,0.06)',
  },
  mobileBtn: (active) => ({
    background: active ? 'rgba(10,191,188,0.1)' : 'transparent',
    border: 'none', color: active ? '#0ABFBC' : 'rgba(232,237,245,0.7)',
    fontFamily: 'Plus Jakarta Sans, sans-serif',
    fontSize: 15, fontWeight: 500, padding: '10px 12px',
    borderRadius: 8, textAlign: 'left', cursor: 'pointer',
  }),
});
