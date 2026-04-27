import React from 'react';
import { ArrowLeft } from 'lucide-react';

const BracketView = ({ bracket, setView }) => {
  return (
    <div className="animate-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '3rem' }}>
        <button onClick={() => setView('tournaments')} className="secondary" style={{ padding: '8px' }}>
          <ArrowLeft size={20} />
        </button>
        <h2 style={{ fontSize: '2rem' }}>{bracket.tournament} Bracket</h2>
      </div>
      
      <div style={{ display: 'flex', gap: '3rem', overflowX: 'auto', padding: '1rem 0' }}>
        {bracket.rounds.map((round, rIdx) => (
          <div key={rIdx} style={{ minWidth: '280px' }}>
            <h4 style={{ color: 'var(--text-dim)', marginBottom: '2rem', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.1em' }}>
              {round.name}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%' }}>
              {round.matches.map((m, mIdx) => (
                <div key={mIdx} className="glass-card" style={{ padding: '1.25rem', borderLeft: `3px solid ${m.status === 'Live' ? 'var(--accent)' : 'var(--primary)'}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: '600' }}>#{m.id}</span>
                    <span className="badge" style={{ fontSize: '0.6rem', color: m.status === 'Live' ? 'var(--accent)' : 'var(--primary)' }}>{m.status}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: m.score[0] > m.score[1] ? '600' : '400' }}>{m.teams[0]}</span>
                      <span style={{ fontWeight: '700', color: m.score[0] > m.score[1] ? 'var(--primary)' : 'var(--text-dim)' }}>{m.score[0]}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: m.score[1] > m.score[0] ? '600' : '400' }}>{m.teams[1]}</span>
                      <span style={{ fontWeight: '700', color: m.score[1] > m.score[0] ? 'var(--primary)' : 'var(--text-dim)' }}>{m.score[1]}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BracketView;
