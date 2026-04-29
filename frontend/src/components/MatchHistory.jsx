
import { Plus, Edit2, Swords, Timer } from 'lucide-react';
import { motion } from 'framer-motion';

const MatchHistory = ({ matches, startScoring, onCreateClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
        <div>
          <div className="hero-subtitle" style={{ fontSize: '0.8rem', marginBottom: '5px' }}>Engagement Logs</div>
          <h2 style={{ fontSize: '2.5rem', letterSpacing: '0.1em' }}>Match History</h2>
        </div>
        <button onClick={onCreateClick} className="cyber-box" style={{ background: 'var(--primary)', color: 'var(--bg)', fontWeight: '800' }}>
          <Plus size={18} />
          Schedule Match
        </button>
      </div>

      <div className="glass-card cyber-box" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Timer size={18} color="var(--primary)" />
          <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', fontWeight: '700', color: 'var(--text-dim)' }}>CHRONOLOGICAL DATA FEED</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Operation</th>
                <th>Phase</th>
                <th>Combatants</th>
                <th>Results</th>
                <th style={{ textAlign: 'right' }}>Telemetry</th>
              </tr>
            </thead>
            <tbody>
              {matches.map((m) => (
                <tr key={m.match_id}>
                  <td style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontFamily: 'var(--font-header)' }}>{m.date}</td>
                  <td style={{ fontWeight: '700', color: 'var(--text)', letterSpacing: '0.05em' }}>{m.tournament}</td>
                  <td><span className="badge" style={{ fontSize: '0.65rem', border: '1px solid var(--border)', borderRadius: '0' }}>{m.round}</span></td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <span style={{ 
                        fontWeight: m.teams[0].winner ? '900' : '400', 
                        color: m.teams[0].winner ? 'var(--primary)' : 'var(--text-dim)',
                        fontSize: '0.95rem'
                      }}>{m.teams[0].name}</span>
                      <Swords size={12} color="var(--neon-rose)" />
                      <span style={{ 
                        fontWeight: m.teams[1].winner ? '900' : '400', 
                        color: m.teams[1].winner ? 'var(--primary)' : 'var(--text-dim)',
                        fontSize: '0.95rem'
                      }}>{m.teams[1].name}</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ 
                      fontVariantNumeric: 'tabular-nums', 
                      fontWeight: '900', 
                      letterSpacing: '0.15em',
                      color: 'var(--primary)',
                      fontSize: '1.1rem',
                      fontFamily: 'var(--font-header)'
                    }}>
                      {m.teams[0].score} - {m.teams[1].score}
                    </div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button 
                      onClick={() => startScoring(m)} 
                      className="secondary" 
                      style={{ padding: '8px 16px', fontSize: '0.7rem', border: '1px solid var(--border)', textTransform: 'uppercase' }}
                    >
                      <Edit2 size={12} style={{ marginRight: '6px' }} />
                      Edit Log
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default MatchHistory;

