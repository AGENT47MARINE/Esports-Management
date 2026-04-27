import React from 'react';
import { Calendar, Plus, Edit2 } from 'lucide-react';

const MatchHistory = ({ matches, startScoring, onCreateClick }) => {
  return (
    <div className="animate-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '2rem' }}>Match History</h2>
        <button onClick={onCreateClick}>
          <Plus size={18} />
          Schedule Match
        </button>
      </div>
      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Tournament</th>
              <th>Round</th>
              <th>Matchup</th>
              <th>Score</th>
              <th style={{ textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {matches.map(m => (
              <tr key={m.match_id}>
                <td style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>{m.date}</td>
                <td style={{ fontWeight: '500' }}>{m.tournament}</td>
                <td><span className="badge" style={{ fontSize: '0.7rem' }}>{m.round}</span></td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontWeight: m.teams[0].winner ? '700' : '400', color: m.teams[0].winner ? 'var(--primary)' : 'inherit' }}>{m.teams[0].name}</span>
                    <span style={{ color: 'var(--text-dim)' }}>vs</span>
                    <span style={{ fontWeight: m.teams[1].winner ? '700' : '400', color: m.teams[1].winner ? 'var(--primary)' : 'inherit' }}>{m.teams[1].name}</span>
                  </div>
                </td>
                <td>
                  <div style={{ fontVariantNumeric: 'tabular-nums', fontWeight: '700', letterSpacing: '0.1em' }}>
                    {m.teams[0].score} — {m.teams[1].score}
                  </div>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <button onClick={() => startScoring(m)} className="secondary" style={{ padding: '6px 12px', fontSize: '0.75rem' }}>
                    <Edit2 size={12} />
                    Scores
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MatchHistory;
