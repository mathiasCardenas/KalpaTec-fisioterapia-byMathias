import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Inicio from './components/Inicio';
import Terapias from './components/Terapias';
import Juegos from './components/Juegos';
import { Login, Register } from './components/Auth';
import Dashboard from './components/Dashboard';

// Mapeo entre URL hash y nombre de página
const HASH_TO_PAGE = {
  ''          : 'inicio',
  '#inicio'   : 'inicio',
  '#terapias' : 'terapias',
  '#juegos'   : 'juegos',
  '#login'    : 'login',
  '#register' : 'register',
  '#dashboard': 'dashboard',
};

const PAGE_TO_HASH = {
  inicio   : '#inicio',
  terapias : '#terapias',
  juegos   : '#juegos',
  login    : '#login',
  register : '#register',
  dashboard: '#dashboard',
};

function getPageFromHash() {
  const hash = window.location.hash;
  return HASH_TO_PAGE[hash] || 'inicio';
}

export default function App() {
  const [page, setPage] = useState(getPageFromHash);
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('currentUser') || 'null');
    } catch (e) {
      return null;
    }
  });

  const logout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setActivePage('inicio');
  };

  // Navegar a una página: actualiza el hash de la URL y el estado
  const setActivePage = useCallback((p) => {
    const hash = PAGE_TO_HASH[p] || '#inicio';
    // pushState agrega entrada al historial → el botón "atrás" funciona
    window.history.pushState({ page: p }, '', hash);
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Escuchar el botón "atrás" / "adelante" del navegador
  useEffect(() => {
    const onPop = (e) => {
      // Cuando el usuario pulsa atrás, restauramos la página del estado
      const p = e.state?.page || getPageFromHash();
      setPage(p);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPop);

    // Reemplazar el estado inicial para que el primer "atrás" funcione bien
    window.history.replaceState({ page }, '', PAGE_TO_HASH[page] || '#inicio');

    return () => window.removeEventListener('popstate', onPop);
  }, []); // eslint-disable-line

  // Si alguien entra directo a /#juegos en la URL, carga la página correcta
  useEffect(() => {
    const onHashChange = () => setPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const renderPage = () => {
    switch (page) {
      case 'inicio'   : return <Inicio    setActivePage={setActivePage} currentUser={currentUser}/>;
      case 'terapias' : return <Terapias/>;
      case 'juegos'   : return <Juegos    setActivePage={setActivePage} currentUser={currentUser}/>;
      case 'login'    : return <Login     setActivePage={setActivePage} setCurrentUser={setCurrentUser}/>;
      case 'register' : return <Register  setActivePage={setActivePage}/>;
      case 'dashboard': return <Dashboard setActivePage={setActivePage} currentUser={currentUser}/>;
      default         : return <Inicio    setActivePage={setActivePage} currentUser={currentUser}/>;
    }
  };

  const hideNav = page === 'login' || page === 'register' || page === 'juegos';

  return (
    <>
      {!hideNav && <Navbar activePage={page} setActivePage={setActivePage} currentUser={currentUser} logout={logout}/>}
      <main>{renderPage()}</main>
    </>
  );
}
