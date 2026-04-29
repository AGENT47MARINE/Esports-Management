
import { Calendar, Plus, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const TournamentList = ({ tournaments, fetchBracket, startFinalize, onCreateClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
        <div>
          <div className="hero-subtitle" style={{ fontSize: '0.8rem', marginBottom: '5px' }}>Operations Manifest</div>
          <h2 style={{ fontSize: '2.5rem', letterSpacing: '0.1em' }}>Major Events</h2>
        </div>
        <button onClick={onCreateClick} className="cyber-box" style={{ background: 'var(--primary)', color: 'var(--bg)', fontWeight: '800' }}>
          <Plus size={18} />
          Create Event
        </button>
      </div>

      <div className="grid">
        {tournaments.map((t, idx) => (
          <motion.div 
            key={t.tourn_id} 
            className="glass-card cyber-box"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            style={{ padding: '2rem', borderTop: '4px solid var(--primary)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '2rem' }}>
              <div className="badge" style={{ color: 'var(--primary)', padding: '5px 12px', border: '1px solid var(--primary)', borderRadius: '0' }}>
                {t.game_title}
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontWeight: '700', textTransform: 'uppercase' }}>Bounty Pool</div>
                <div style={{ fontWeight: '900', color: 'var(--primary)', fontSize: '1.4rem', fontFamily: 'var(--font-header)' }}>
                  ${t.prize_pool.toLocaleString()}
                </div>
              </div>
            </div>

            <h3 style={{ fontSize: '1.6rem', marginBottom: '1.5rem', fontFamily: 'var(--font-sub)', fontWeight: '800' }}>{t.name}</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                <Calendar size={16} color="var(--neon-rose)" /> 
                <span style={{ letterSpacing: '0.05em' }}>{t.start_date} <span style={{ color: 'var(--primary)' }}>&gt;&gt;</span> {t.end_date}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                <Zap size={16} color="var(--neon-green)" /> 
                <span style={{ letterSpacing: '0.05em' }}>Status: <span style={{ color: 'var(--neon-green)', fontWeight: '700' }}>DEPLOYED</span></span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '15px' }}>
              <button 
                onClick={() => fetchBracket(t.tourn_id)} 
                style={{ flex: 1, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', fontWeight: '700' }}
                className="secondary"
              >
                View Bracket
              </button>
              <button 
                className="secondary" 
                onClick={() => startFinalize(t)} 
                style={{ flex: 1, border: '1px solid var(--neon-rose)', color: 'var(--neon-rose)' }}
              >
                Finalize
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default TournamentList;

