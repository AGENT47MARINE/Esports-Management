import React from 'react';
import { BarChart2, TrendingUp, Target, UserCheck } from 'lucide-react';

const StatsOverview = ({ playerStats, teamStats }) => {
  return (
    <div className="animate-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '3rem' }}>
        <BarChart2 color="var(--primary)" size={28} />
        <h2 style={{ fontSize: '2rem' }}>Analytics</h2>
      </div>

      <div className="grid">
        <div className="glass-card" style={{ gridColumn: 'span 2', padding: '0' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <UserCheck size={18} color="var(--primary)" />
              <h3 style={{ fontSize: '1.1rem' }}>Player Performance</h3>
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Player</th>
                  <th>Team</th>
                  <th>K/D</th>
                  <th>Kills/M</th>
                  <th>HS %</th>
                  <th>DMG/M</th>
                  <th style={{ textAlign: 'right' }}>MVPs</th>
                </tr>
              </thead>
              <tbody>
                {playerStats.map((p, idx) => (
                  <tr key={idx}>
                    <td><strong style={{ color: 'var(--text)' }}>{p.gamer_tag}</strong></td>
                    <td style={{ color: 'var(--text-dim)' }}>{p.team}</td>
                    <td><span style={{ color: p.kd >= 1.2 ? '#10b981' : 'inherit', fontWeight: '600' }}>{p.kd}</span></td>
                    <td>{p.kills_per_match}</td>
                    <td>{p.headshot_pct}%</td>
                    <td style={{ fontVariantNumeric: 'tabular-nums' }}>{p.damage_per_match}</td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', justifyContent: 'flex-end' }}>
                        <span style={{ color: '#f59e0b' }}>★</span> {p.mvps}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2rem' }}>
            <TrendingUp size={18} color="var(--secondary)" />
            <h3 style={{ fontSize: '1.1rem' }}>Team Win Rates</h3>
          </div>
          {teamStats.map((t, idx) => (
            <div key={idx} style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: 'var(--text-dim)', fontSize: '0.8rem', fontWeight: '700' }}>{idx + 1}</span>
                  <strong style={{ fontSize: '0.95rem' }}>{t.name}</strong>
                </div>
                <span style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.9rem' }}>{t.win_rate}%</span>
              </div>
              <div style={{ height: '4px', background: 'var(--border)', overflow: 'hidden' }}>
                <div style={{ width: `${t.win_rate}%`, height: '100%', background: 'var(--primary)' }}></div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                <span>{t.total_matches} Played</span>
                <span>Avg Score: {t.avg_score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;
