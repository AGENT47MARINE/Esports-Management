import React from 'react';
import { Users, Plus } from 'lucide-react';

const TeamList = ({ teams, manageRoster, onCreateClick }) => {
  return (
    <div className="animate-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '2rem' }}>Teams</h2>
        <button onClick={onCreateClick}>
          <Plus size={18} />
          Register Team
        </button>
      </div>
      <div className="grid">
        {teams.map(tm => (
          <div key={tm.team_id} className="glass-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '2rem' }}>
              <div style={{ width: '48px', height: '48px', background: 'var(--surface-hover)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', fontWeight: '700', color: 'var(--primary)' }}>
                {tm.name.substring(0, 1)}
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '2px' }}>{tm.name}</h3>
                <span className="badge" style={{ fontSize: '0.65rem', color: 'var(--text-dim)' }}>{tm.region}</span>
              </div>
            </div>
            <div style={{ marginBottom: '2rem' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '4px' }}>Lead Coach</p>
              <p style={{ fontSize: '0.95rem' }}>{tm.coach_name}</p>
            </div>
            <button onClick={() => manageRoster(tm)} className="secondary" style={{ width: '100%' }}>
              Manage Roster
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamList;
