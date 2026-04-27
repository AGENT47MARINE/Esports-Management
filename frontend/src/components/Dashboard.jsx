import React from 'react';
import { Trophy, Sword, Users, ArrowUpRight } from 'lucide-react';

const Dashboard = ({ tournaments, topPlayers, teams, fetchBracket, startFinalize, manageRoster }) => {
  return (
    <div className="animate-in">
      <section className="hero">
        <h1 style={{ letterSpacing: '-0.04em' }}>The Nexus<br /><span style={{ opacity: 0.5 }}>Command Hub</span></h1>
        <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
          <div>
            <p style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Active Teams</p>
            <p style={{ fontSize: '1.5rem', fontWeight: '600' }}>{teams.length}</p>
          </div>
          <div>
            <p style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Live Events</p>
            <p style={{ fontSize: '1.5rem', fontWeight: '600' }}>{tournaments.length}</p>
          </div>
          <div>
            <p style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Top Player</p>
            <p style={{ fontSize: '1.5rem', fontWeight: '600' }}>{topPlayers[0]?.gamer_tag || 'N/A'}</p>
          </div>
        </div>
      </section>

      <div className="grid">
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <Trophy size={20} color="var(--primary)" />
              <h3 style={{ fontSize: '1.1rem' }}>Featured Tournaments</h3>
            </div>
            <button className="secondary" style={{ padding: '4px 8px', fontSize: '0.7rem' }}>View All</button>
          </div>
          {tournaments.map(t => (
            <div key={t.tourn_id} style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                <div>
                  <h4 style={{ fontSize: '1rem', marginBottom: '4px' }}>{t.name}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{t.game_title} • {t.start_date}</p>
                </div>
                <div className="badge" style={{ color: 'var(--primary)' }}>${t.prize_pool.toLocaleString()}</div>
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '1rem' }}>
                <button onClick={() => fetchBracket(t.tourn_id)} style={{ flex: 1, fontSize: '0.75rem' }}>
                  View Brackets
                </button>
                <button className="secondary" onClick={() => startFinalize(t)} style={{ flex: 1, fontSize: '0.75rem' }}>
                  Finalize
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <Sword size={20} color="var(--accent)" />
              <h3 style={{ fontSize: '1.1rem' }}>Elite Performers</h3>
            </div>
            <button className="secondary" style={{ padding: '4px 8px', fontSize: '0.7rem' }}>Stats</button>
          </div>
          {topPlayers.map((p, idx) => (
            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-dim)', fontWeight: '700', width: '20px' }}>0{idx + 1}</div>
                <div>
                  <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>{p.gamer_tag}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{p.team}</div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: '700', fontSize: '0.9rem' }}>{p.kd} K/D</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>{p.kills} Total Kills</div>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <Users size={20} color="var(--secondary)" />
              <h3 style={{ fontSize: '1.1rem' }}>Active Teams</h3>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
            {teams.map(tm => (
              <div key={tm.team_id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '32px', height: '32px', background: 'var(--surface-hover)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: '700' }}>
                    {tm.name.substring(0, 1)}
                  </div>
                  <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>{tm.name}</span>
                 </div>
                 <button onClick={() => manageRoster(tm)} className="secondary" style={{ fontSize: '0.7rem', padding: '4px 10px' }}>Manage</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
