import React from 'react';
import { Calendar, Trophy, Plus } from 'lucide-react';

const TournamentList = ({ tournaments, fetchBracket, startFinalize, onCreateClick }) => {
  return (
    <div className="animate-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '2rem' }}>Tournaments</h2>
        <button onClick={onCreateClick}>
          <Plus size={18} />
          Create New
        </button>
      </div>
      <div className="grid">
        {tournaments.map(t => (
          <div key={t.tourn_id} className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
              <div className="badge" style={{ color: 'var(--primary)' }}>{t.game_title}</div>
              <div style={{ fontWeight: '700', color: 'var(--primary)', fontSize: '1.1rem' }}>
                ${t.prize_pool.toLocaleString()}
              </div>
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{t.name}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-dim)', fontSize: '0.85rem' }}>
                <Calendar size={14} /> 
                <span>{t.start_date} — {t.end_date}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => fetchBracket(t.tourn_id)} style={{ flex: 1 }}>
                Bracket
              </button>
              <button className="secondary" onClick={() => startFinalize(t)} style={{ flex: 1 }}>
                Finalize
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TournamentList;
