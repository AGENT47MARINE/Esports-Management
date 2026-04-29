
import { ArrowLeft, UserPlus, Shield, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const RosterManager = ({ selectedTeam, teamRoster, setView, addPlayer, removePlayer }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{ marginTop: '2rem' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '4rem' }}>
        <button onClick={() => setView('teams')} className="secondary" style={{ padding: '10px' }}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <div className="hero-subtitle" style={{ fontSize: '0.8rem', marginBottom: '5px' }}>Personnel Management</div>
          <h2 style={{ fontSize: '2.5rem', letterSpacing: '0.1em' }}>{selectedTeam.name} Roster</h2>
        </div>
      </div>
      
      <div className="grid">
        <div className="glass-card cyber-box" style={{ padding: '0' }}>
          <div style={{ padding: '2rem', borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <Shield size={20} color="var(--primary)" />
            <h3 style={{ margin: 0 }}>Current Personnel</h3>
          </div>
          <div style={{ padding: '1rem' }}>
            <AnimatePresence mode="popLayout">
              {teamRoster.map((p, idx) => (
                <motion.div 
                  key={p.player_id} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: idx * 0.05 }}
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    padding: '1.5rem', 
                    borderBottom: '1px solid var(--border)',
                    background: 'rgba(0,0,0,0.1)',
                    marginBottom: '8px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: '900', border: '1px solid var(--border)' }}>
                      {p.gamer_tag.substring(0, 1)}
                    </div>
                    <div>
                      <div style={{ fontWeight: '800', fontFamily: 'var(--font-sub)', fontSize: '1.1rem', color: 'var(--text)' }}>{p.gamer_tag}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>{p.name} <span style={{ color: 'var(--primary)' }}>•</span> {p.role}</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => removePlayer(p.player_id)} 
                    className="secondary" 
                    style={{ 
                      borderColor: 'var(--neon-rose)', 
                      color: 'var(--neon-rose)', 
                      padding: '6px 12px', 
                      fontSize: '0.65rem',
                      clipPath: 'none',
                      borderRadius: '0'
                    }}
                  >
                    TERMINATE
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="glass-card cyber-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '2.5rem' }}>
            <UserPlus size={20} color="var(--primary)" />
            <h3 style={{ margin: 0 }}>Add New Operative</h3>
          </div>
          <form onSubmit={(e) => {
            e.preventDefault();
            addPlayer(e.target.tag.value, e.target.name.value, e.target.role.value);
            e.target.reset();
          }} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Gamer Identification</label>
              <input name="tag" placeholder="e.g. TenZ" required />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Full Legal Name</label>
              <input name="name" placeholder="e.g. Tyson Ngo" required />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Strategic Role</label>
              <select name="role" required>
                <option value="Duelist">Duelist</option>
                <option value="Initiator">Initiator</option>
                <option value="Controller">Controller</option>
                <option value="Sentinel">Sentinel</option>
                <option value="IGL">IGL</option>
              </select>
            </div>
            <button 
              type="submit" 
              style={{ 
                background: 'var(--primary)', 
                color: 'var(--bg)', 
                padding: '1.2rem', 
                fontWeight: '900',
                marginTop: '1rem'
              }}
            >
              <Plus size={18} style={{ marginRight: '8px' }} />
              ENLIST PLAYER
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

export default RosterManager;
