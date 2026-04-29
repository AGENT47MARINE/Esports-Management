import { Trophy, Sword, Users, ArrowUpRight, Zap, Target, TrendingUp } from 'lucide-react';

const Dashboard = ({ tournaments, topPlayers, teams, fetchBracket, startFinalize, manageRoster }) => {
  return (
    <div className="animate-fade-in">
      <section className="hero">
        <div className="hero-subtitle">Operational Status: Online</div>
        <h1>Esports<br /><span style={{ color: 'var(--primary)', opacity: 0.8 }}>Command Hub</span></h1>
        
        <div className="grid" style={{ marginTop: '3rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <div className="glass-card stats-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <Users size={16} color="var(--primary)" />
              <span className="hero-subtitle" style={{ fontSize: '0.7rem', margin: 0 }}>Active Roster</span>
            </div>
            <div className="stats-value">{teams.length}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--neon-green)', marginTop: '5px' }}>+2 this week</div>
          </div>
          
          <div className="glass-card stats-card" style={{ padding: '1.5rem', borderLeftColor: 'var(--neon-rose)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <Zap size={16} color="var(--neon-rose)" />
              <span className="hero-subtitle" style={{ fontSize: '0.7rem', margin: 0 }}>Live Events</span>
            </div>
            <div className="stats-value" style={{ color: 'var(--neon-rose)', textShadow: '0 0 10px rgba(255, 0, 85, 0.3)' }}>{tournaments.length}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '5px' }}>Next in 2h 45m</div>
          </div>
          
          <div className="glass-card stats-card" style={{ padding: '1.5rem', borderLeftColor: 'var(--neon-green)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <Target size={16} color="var(--neon-green)" />
              <span className="hero-subtitle" style={{ fontSize: '0.7rem', margin: 0 }}>Top Fragger</span>
            </div>
            <div className="stats-value" style={{ color: 'var(--neon-green)', fontSize: '1.5rem', marginTop: '10px' }}>
              {topPlayers[0]?.gamer_tag || 'N/A'}
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '5px' }}>{topPlayers[0]?.kd || '0.0'} K/D Ratio</div>
          </div>
        </div>
      </section>

      <div className="grid">
        {/* Tournament Card */}
        <div className="glass-card cyber-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <Trophy size={20} color="var(--primary)" />
              <h3>Tournaments</h3>
            </div>
            <ArrowUpRight size={20} color="var(--text-dim)" />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {tournaments.slice(0, 3).map(t => (
              <div key={t.tourn_id} style={{ padding: '1rem', border: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--text)' }}>{t.name}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '4px' }}>{t.game_title}</p>
                  </div>
                  <div className="badge" style={{ color: 'var(--neon-green)' }}>${t.prize_pool.toLocaleString()}</div>
                </div>
                <div style={{ display: 'flex', gap: '10px', marginTop: '1.2rem' }}>
                  <button onClick={() => fetchBracket(t.tourn_id)} style={{ flex: 1, padding: '0.5rem' }}>Bracket</button>
                  <button className="secondary" onClick={() => startFinalize(t)} style={{ flex: 1, padding: '0.5rem' }}>Finalize</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Players Card */}
        <div className="glass-card cyber-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <Sword size={20} color="var(--neon-rose)" />
              <h3>Elite Leaders</h3>
            </div>
            <TrendingUp size={20} color="var(--neon-rose)" />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {topPlayers.map((p, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.8rem', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <span style={{ fontFamily: 'var(--font-header)', fontSize: '0.8rem', color: idx === 0 ? 'var(--neon-cyan)' : 'var(--text-dim)' }}>0{idx + 1}</span>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '1rem', fontFamily: 'var(--font-sub)' }}>{p.gamer_tag}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>{p.team}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="win" style={{ fontSize: '1rem' }}>{p.kd}</div>
                  <div style={{ fontSize: '0.6rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>K/D Ratio</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Teams Card */}
        <div className="glass-card cyber-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <Users size={20} color="var(--neon-green)" />
              <h3>Organizations</h3>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.8rem' }}>
            {teams.slice(0, 6).map(tm => (
              <div key={tm.team_id} className="cyber-box" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(0,242,255,0.02)' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ 
                    width: '40px', 
                    height: '40px', 
                    background: 'var(--bg)', 
                    border: '1px solid var(--primary)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    clipPath: 'polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)'
                  }}>
                    <span style={{ color: 'var(--primary)', fontWeight: '900', fontSize: '1.2rem' }}>{tm.name.substring(0, 1)}</span>
                  </div>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '1rem', fontFamily: 'var(--font-sub)' }}>{tm.name}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>{tm.region}</div>
                  </div>
                 </div>
                 <button onClick={() => manageRoster(tm)} className="secondary" style={{ padding: '0.4rem 1rem', fontSize: '0.6rem' }}>Roster</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
