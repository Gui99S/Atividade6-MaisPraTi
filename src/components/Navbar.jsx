import './Navbar.css';
import { useTheme } from '../context/ThemeProvider';
import { useState, useEffect } from 'react';

function Navbar({ onSelect, activeVersion }) {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header className="header" style={{ background: theme.name === 'light' ? '#e8ded1' : '#111', color: theme.text }}>
      <nav className="navbar" style={{ background: theme.name === 'light' ? '#e8ded1' : '#111', color: theme.text }}>
        <div className="navbar-top-row">
          <button
            className={`hamburger${menuOpen ? ' open' : ''}`}
            aria-label="Abrir menu"
            onClick={() => setMenuOpen(m => !m)}
            style={{
              background: 'none',
              border: 'none',
              width: 40,
              height: 40,
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              marginLeft: '0',
            }}>
            <span className="hamburger-line top" />
            <span className="hamburger-line middle" />
            <span className="hamburger-line bottom" />
          </button>
          <div className="logo logo-center">LogoLoja</div>
          <button className="badge" style={{
            background: 'transparent',
            color: theme.text,
            border: `1px solid ${theme.deep}`,
            boxShadow: theme.boxShadow,
            borderRadius: '8px',
            width: '48px',
            height: '48px',
            fontSize: '1.6rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            position: 'static',
            zIndex: 1000,
          }} aria-label="Carrinho">
            🛒
          </button>
          
          <div className="navbar-actions">
            <div className="theme-toggle">
              <button onClick={toggleTheme} style={{ background: theme.name === 'light' ? '#e8ded1' : '#111', color: theme.text, width: 40, height: 40, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: '8px' }}>
                {theme.name === 'light' ? '☾' : '☼'}
              </button>
            </div>
          </div>
        </div>

        <div className="logo-theme-row">
          <div className="logo">LogoLoja</div>
          <button className="badge" style={{
            background: theme.name === 'light' ? theme.surface : '#111',
            color: theme.text,
            border: `1px solid ${theme.deep}`,
            boxShadow: theme.boxShadow,
            borderRadius: '8px',
            width: '48px',
            height: '48px',
            fontSize: '1.6rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            position: 'fixed',
            top: '24px',
            right: '32px',
            zIndex: 1000,
          }} aria-label="Carrinho">
            🛒
          </button>
          <div className="theme-toggle-wrapper">
            <div className="theme-toggle">
              <button className="darkModeToggle" onClick={toggleTheme} style={{ background: theme.name === 'light' ? '#e8ded1' : '#111', color: theme.text, width: 40, height: 40, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: '8px' }}>
                {theme.name === 'light' ? '☾' : '☼'}
              </button>
            </div>
          </div>
        </div>
        <hr style={{
          border: 'none',
          borderTop: `1px solid ${theme.text}`,
          margin: '1rem 0',
          width: '100%',
          height: '1px',
          background: 'transparent'
        }} />

        {/* Desktop nav links */}
        {!isMobile && (
          <ul className="nav-list">
            <li><button
              className={activeVersion === 'global' ? 'active' : ''}
              style={{ background: theme.name === 'light' ? '#e8ded1' : '#111', color: theme.text, fontWeight: activeVersion === 'global' ? 'bold' : 'normal' }}
              onClick={() => onSelect('global')}>Global CSS</button></li>
            <li><button
              className={activeVersion === 'modules' ? 'active' : ''}
              style={{ background: theme.name === 'light' ? '#e8ded1' : '#111', color: theme.text, fontWeight: activeVersion === 'modules' ? 'bold' : 'normal' }}
              onClick={() => onSelect('modules')}>CSS Modules</button></li>
            <li><button
              className={activeVersion === 'tailwind' ? 'active' : ''}
              style={{ background: theme.name === 'light' ? '#e8ded1' : '#111', color: theme.text, fontWeight: activeVersion === 'tailwind' ? 'bold' : 'normal' }}
              onClick={() => onSelect('tailwind')}>Tailwind</button></li>
            <li><button
              className={activeVersion === 'styled' ? 'active' : ''}
              style={{ background: theme.name === 'light' ? '#e8ded1' : '#111', color: theme.text, fontWeight: activeVersion === 'styled' ? 'bold' : 'normal' }}
              onClick={() => onSelect('styled')}>Styled Components</button></li>
          </ul>
        )}

        {/* Mobile nav links */}
        {isMobile && menuOpen && (
          <ul className="nav-list nav-list-open">
            <li><button
              className={activeVersion === 'global' ? 'active' : ''}
              style={{ background: theme.name === 'light' ? '#e8ded1' : '#111', color: theme.text, fontWeight: activeVersion === 'global' ? 'bold' : 'normal' }}
              onClick={() => { onSelect('global'); setMenuOpen(false); }}>Global CSS</button></li>
            <li><button
              className={activeVersion === 'modules' ? 'active' : ''}
              style={{ background: theme.name === 'light' ? '#e8ded1' : '#111', color: theme.text, fontWeight: activeVersion === 'modules' ? 'bold' : 'normal' }}
              onClick={() => { onSelect('modules'); setMenuOpen(false); }}>CSS Modules</button></li>
            <li><button
              className={activeVersion === 'tailwind' ? 'active' : ''}
              style={{ background: theme.name === 'light' ? '#e8ded1' : '#111', color: theme.text, fontWeight: activeVersion === 'tailwind' ? 'bold' : 'normal' }}
              onClick={() => { onSelect('tailwind'); setMenuOpen(false); }}>Tailwind</button></li>
            <li><button
              className={activeVersion === 'styled' ? 'active' : ''}
              style={{ background: theme.name === 'light' ? '#e8ded1' : '#111', color: theme.text, fontWeight: activeVersion === 'styled' ? 'bold' : 'normal' }}
              onClick={() => { onSelect('styled'); setMenuOpen(false); }}>Styled Components</button></li>
          </ul>
        )}
      </nav>
    </header>
  );
}

export default Navbar;