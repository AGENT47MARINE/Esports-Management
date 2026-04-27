import React from 'react';
import { ArrowLeft } from 'lucide-react';

const TournamentFinalizer = ({ finalizingTourn, setFinalizingTourn, teams, setView, handleFinalize }) => {
  return (
    <div className="animate-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '3rem' }}>
        <button onClick={() => setView('tournaments')} className="secondary" style={{ padding: '8px' }}>
          <ArrowLeft size={20} />
        </button>
        <h2 style={{ fontSize: '2rem' }}>Finalize Results</h2>
      </div>
      
      <div className="glass-card" style={{ maxWidth: '640px', margin: '0 auto' }}>
        <div style={{ marginBottom: '3rem', textAlign: 'center', padding: '2rem', background: 'var(--surface-hover)', border: '1px solid var(--border)' }}>
          <div style={{ color: 'var(--text-dim)', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Total Prize Pool</div>
          <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--primary)' }}>${finalizingTourn.prize_pool.toLocaleString()}</div>
          <p style={{ marginTop: '0.5rem', color: 'var(--text-dim)' }}>{finalizingTourn.name}</p>
        </div>

        <form onSubmit={handleFinalize} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {finalizingTourn.ranks.map((entry, idx) => (
            <div key={idx} style={{ display: 'flex', gap: '20px', alignItems: 'flex-end' }}>
              <div style={{ flex: 2 }} className="form-group">
                <label>Rank {entry.rank} Team</label>
                <select 
                  value={entry.team_id}
                  onChange={(e) => {
                    const newRanks = [...finalizingTourn.ranks];
                    newRanks[idx].team_id = parseInt(e.target.value);
                    setFinalizingTourn({ ...finalizingTourn, ranks: newRanks });
                  }}
                >
                  {teams.map(tm => <option key={tm.team_id} value={tm.team_id}>{tm.name}</option>)}
                </select>
              </div>
              <div style={{ flex: 1 }} className="form-group">
                <label>Share %</label>
                <input 
                  type="number" step="0.01"
                  value={entry.percentage}
                  onChange={(e) => {
                    const newRanks = [...finalizingTourn.ranks];
                    newRanks[idx].percentage = parseFloat(e.target.value);
                    setFinalizingTourn({ ...finalizingTourn, ranks: newRanks });
                  }}
                />
              </div>
              <div style={{ paddingBottom: '12px', color: 'var(--primary)', fontWeight: '700', fontSize: '1.1rem', minWidth: '100px', textAlign: 'right' }}>
                ${(finalizingTourn.prize_pool * entry.percentage).toLocaleString()}
              </div>
            </div>
          ))}
          <button type="submit" style={{ width: '100%', marginTop: '1rem', padding: '1.25rem' }}>
            Confirm Distribution
          </button>
        </form>
      </div>
    </div>
  );
};

export default TournamentFinalizer;
