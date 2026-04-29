
import { ArrowLeft, Save, Swords, Target, Zap, Shield, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const MatchScorer = ({ editingMatch, setEditingMatch, matchRosters, setView, handleScoreSubmit }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      style={{ marginTop: '2rem' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '4rem' }}>
        <button onClick={() => setView('matches')} className="secondary" style={{ padding: '10px' }}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <div className="hero-subtitle" style={{ fontSize: '0.8rem', marginBottom: '5px' }}>Field Report Editor</div>
          <h2 style={{ fontSize: '2.5rem', letterSpacing: '0.1em' }}>Match Calibration</h2>
        </div>
      </div>

      <form onSubmit={handleScoreSubmit}>
        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          {matchRosters.map((team, tIdx) => (
            <motion.div 
              key={team.team_id} 
              className="glass-card cyber-box"
              initial={{ opacity: 0, x: tIdx === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              style={{ padding: '0' }}
            >
              <div style={{ padding: '2rem', borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ margin: 0, color: 'var(--primary)' }}>{team.team_name}</h3>
                  <div className="badge" style={{ color: tIdx === 0 ? 'var(--neon-cyan)' : 'var(--neon-rose)' }}>
                    Side: {tIdx === 0 ? 'ALPHA' : 'BRAVO'}
                  </div>
                </div>
              </div>

              <div style={{ padding: '2rem' }}>
                <div style={{ marginBottom: '3rem' }}>
                  <label>Round Score Output</label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type="number" 
                      value={editingMatch.scores[tIdx]?.score || 0}
                      onChange={(e) => {
                        const newScores = [...editingMatch.scores];
                        newScores[tIdx] = { ...newScores[tIdx], score: parseInt(e.target.value) };
                        const otherIdx = tIdx === 0 ? 1 : 0;
                        if (newScores[tIdx].score > newScores[otherIdx].score) {
                          newScores[tIdx].win = true;
                          newScores[otherIdx].win = false;
                        } else if (newScores[tIdx].score < newScores[otherIdx].score) {
                          newScores[tIdx].win = false;
                          newScores[otherIdx].win = true;
                        }
                        setEditingMatch({ ...editingMatch, scores: newScores });
                      }}
                      style={{ 
                        fontSize: '3rem', 
                        fontFamily: 'var(--font-header)', 
                        textAlign: 'center', 
                        background: 'rgba(0,0,0,0.3)',
                        border: '2px solid var(--border)',
                        color: editingMatch.scores[tIdx]?.win ? 'var(--neon-green)' : 'var(--text)'
                      }}
                    />
                    {editingMatch.scores[tIdx]?.win && (
                      <div style={{ position: 'absolute', top: '-10px', right: '-10px', background: 'var(--neon-green)', color: 'black', padding: '2px 8px', fontSize: '0.6rem', fontWeight: '900' }}>VICTORY</div>
                    )}
                  </div>
                </div>

                <h4 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-dim)', fontSize: '0.8rem' }}>
                  <Swords size={14} /> PERSONNEL DATA INPUT
                </h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {team.players.map(player => (
                    <div key={player.player_id} style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                        <span style={{ fontWeight: '800', fontFamily: 'var(--font-sub)', letterSpacing: '0.1em' }}>{player.gamer_tag}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <span style={{ fontSize: '0.6rem', color: 'var(--text-dim)' }}>MVP STATUS</span>
                          <input 
                            type="checkbox" 
                            checked={editingMatch.playerStats.find(s => s.player_id === player.player_id)?.mvp || false}
                            onChange={(e) => {
                              const newStats = [...editingMatch.playerStats];
                              const idx = newStats.findIndex(s => s.player_id === player.player_id);
                              if (idx > -1) newStats[idx].mvp = e.target.checked;
                              else newStats.push({ player_id: player.player_id, kills: 0, deaths: 0, assists: 0, headshots: 0, mvp: e.target.checked });
                              setEditingMatch({ ...editingMatch, playerStats: newStats });
                            }}
                            style={{ width: '16px', height: '16px', accentColor: 'var(--primary)' }}
                          />
                        </div>
                      </div>
                      
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
                        {[
                          { label: 'Kills', key: 'kills', icon: <Target size={10} /> },
                          { label: 'Deaths', key: 'deaths', icon: <Shield size={10} /> },
                          { label: 'Assists', key: 'assists', icon: <Zap size={10} /> },
                          { label: 'HS', key: 'headshots', icon: <Activity size={10} /> }
                        ].map(stat => (
                          <div key={stat.key}>
                            <label style={{ fontSize: '0.55rem', color: 'var(--text-dim)', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                              {stat.icon} {stat.label}
                            </label>
                            <input 
                              type="number" 
                              value={editingMatch.playerStats.find(s => s.player_id === player.player_id)?.[stat.key] || 0}
                              onChange={(e) => {
                                const newStats = [...editingMatch.playerStats];
                                const idx = newStats.findIndex(s => s.player_id === player.player_id);
                                if (idx > -1) newStats[idx][stat.key] = parseInt(e.target.value) || 0;
                                else newStats.push({ player_id: player.player_id, kills: 0, deaths: 0, assists: 0, headshots: 0, mvp: false, [stat.key]: parseInt(e.target.value) || 0 });
                                setEditingMatch({ ...editingMatch, playerStats: newStats });
                              }}
                              style={{ padding: '8px', background: 'rgba(0,0,0,0.4)', fontSize: '0.9rem', textAlign: 'center' }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center' }}>
          <button 
            type="submit" 
            style={{ 
              width: '100%', 
              maxWidth: '400px', 
              padding: '1.5rem', 
              fontSize: '1.1rem', 
              background: 'var(--primary)', 
              color: 'var(--bg)', 
              fontWeight: '900',
              letterSpacing: '0.2em'
            }}
          >
            <Save size={20} style={{ marginRight: '12px' }} />
            AUTHORIZE SCORE LOG
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default MatchScorer;
