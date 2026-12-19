import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cake, Heart, Moon, Sparkles, Sun } from 'lucide-react';

export default function Navbar() {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState(() => localStorage.getItem('wishly_ui_theme') || 'light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('wishly_ui_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => current === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="nav-logo" aria-label="Wishly Home">
          <span className="nav-logo-icon">
            <Cake size={18} strokeWidth={2.2} />
          </span>
          <span className="nav-logo-text">Wishly</span>
        </Link>
        <nav className="nav-actions" aria-label="Main navigation">
          <button
            type="button"
            className="theme-switch"
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            onClick={toggleTheme}
          >
            <span className="theme-switch-icon" aria-hidden="true">
              {theme === 'dark' ? <Moon size={14} /> : <Sun size={14} />}
            </span>
            <span className="theme-switch-track" aria-hidden="true">
              <span className="theme-switch-thumb" />
            </span>
          </button>
          <Link to="/my-wishes" className="nav-link" aria-label="My wishes" title="My wishes">
            <Heart size={15} aria-hidden="true" />
            <span>My wishes</span>
          </Link>
          {pathname !== '/create' && (
            <Link to="/create" className="btn btn-primary btn-sm" aria-label="Create a surprise">
              <Sparkles size={14} />
              <span>Create Surprise</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
