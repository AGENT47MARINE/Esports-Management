import React from 'react';
import { Trophy } from 'lucide-react';

const Navbar = ({ view, setView }) => {
  return (
    <nav className="animate-in">
      <div className="logo" onClick={() => setView('dashboard')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Trophy color="var(--primary)" size={28} />
        <h2 style={{ fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
          ESPORTS<span style={{ color: 'var(--text-dim)', fontWeight: '400' }}>HUB</span>
        </h2>
      </div>
      <div className="nav-links">
        <button 
          className={`nav-link ${view === 'dashboard' ? 'active' : ''}`} 
          onClick={() => setView('dashboard')}
          style={{ background: 'none', border: 'none', padding: '0.5rem 1rem' }}
        >
          Dashboard
        </button>
        <button 
          className={`nav-link ${view === 'tournaments' ? 'active' : ''}`} 
          onClick={() => setView('tournaments')}
          style={{ background: 'none', border: 'none', padding: '0.5rem 1rem' }}
        >
          Tournaments
        </button>
        <button 
          className={`nav-link ${view === 'teams' ? 'active' : ''}`} 
          onClick={() => setView('teams')}
          style={{ background: 'none', border: 'none', padding: '0.5rem 1rem' }}
        >
          Teams
        </button>
        <button 
          className={`nav-link ${view === 'matches' ? 'active' : ''}`} 
          onClick={() => setView('matches')}
          style={{ background: 'none', border: 'none', padding: '0.5rem 1rem' }}
        >
          Matches
        </button>
        <button 
          className={`nav-link ${view === 'stats' ? 'active' : ''}`} 
          onClick={() => setView('stats')}
          style={{ background: 'none', border: 'none', padding: '0.5rem 1rem' }}
        >
          Stats
        </button>
      </div>
      <button style={{ borderRadius: '0', padding: '0.5rem 1.5rem' }}>Login</button>
    </nav>
  );
};

export default Navbar;
