
import { Trophy, Activity, Users, Calendar, BarChart2, Shield } from 'lucide-react';

const Navbar = ({ view, setView }) => {
  return (
    <nav className="animate-fade-in">
      <div className="logo" onClick={() => setView('dashboard')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '15px' }}>
        <Trophy color="var(--primary)" size={32} />
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1' }}>
          <span style={{ fontSize: '1.5rem', fontWeight: '900', letterSpacing: '0.2em' }}>ESPORTS</span>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: '700', letterSpacing: '0.4em' }}>MANAGEMENT</span>
        </div>
      </div>
      
      <div className="nav-links">
        <a 
          href="#"
          className={`nav-link ${view === 'dashboard' ? 'active' : ''}`} 
          onClick={(e) => { e.preventDefault(); setView('dashboard'); }}
        >
          <Activity size={16} style={{ marginRight: '8px' }} />
          Dashboard
        </a>
        <a 
          href="#"
          className={`nav-link ${view === 'tournaments' ? 'active' : ''}`} 
          onClick={(e) => { e.preventDefault(); setView('tournaments'); }}
        >
          <Trophy size={16} style={{ marginRight: '8px' }} />
          Tournaments
        </a>
        <a 
          href="#"
          className={`nav-link ${view === 'teams' ? 'active' : ''}`} 
          onClick={(e) => { e.preventDefault(); setView('teams'); }}
        >
          <Users size={16} style={{ marginRight: '8px' }} />
          Teams
        </a>
        <a 
          href="#"
          className={`nav-link ${view === 'matches' ? 'active' : ''}`} 
          onClick={(e) => { e.preventDefault(); setView('matches'); }}
        >
          <Calendar size={16} style={{ marginRight: '8px' }} />
          Matches
        </a>
        <a 
          href="#"
          className={`nav-link ${view === 'stats' ? 'active' : ''}`} 
          onClick={(e) => { e.preventDefault(); setView('stats'); }}
        >
          <BarChart2 size={16} style={{ marginRight: '8px' }} />
          Stats
        </a>
      </div>
      
      <button className="secondary" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Shield size={16} />
        Admin Access
      </button>
    </nav>
  );
};

export default Navbar;

