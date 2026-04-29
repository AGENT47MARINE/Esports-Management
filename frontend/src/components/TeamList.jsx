
import { Plus, Shield, MapPin, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock logo mapping based on generated assets
const TEAM_LOGOS = {
  'Sentinels': 'cyber_phantom_logo_1777312497846.png',
  'Fnatic': 'neon_knights_logo_1777318863527.png',
  'Paper Rex': 'paper_rex_logo_1777319052032.png',
  'G2 Esports': 'g2_esports_logo_1777319070604.png',
};


const TeamList = ({ teams, manageRoster, onCreateClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
        <div>
          <div className="hero-subtitle" style={{ fontSize: '0.8rem', marginBottom: '5px' }}>Roster Database</div>
          <h2 style={{ fontSize: '2.5rem', letterSpacing: '0.1em' }}>Active Organizations</h2>
        </div>
        <button onClick={onCreateClick} className="cyber-box" style={{ background: 'var(--primary)', color: 'var(--bg)', fontWeight: '800' }}>
          <Plus size={18} />
          Register Team
        </button>
      </div>

      <div className="grid">
        {teams.map((tm, idx) => (
          <motion.div 
            key={tm.team_id} 
            className="glass-card cyber-box"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0, 242, 255, 0.1)' }}
            style={{ padding: '2rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '2.5rem' }}>
              <div style={{ 
                width: '64px', 
                height: '64px', 
                background: 'rgba(255,255,255,0.02)', 
                border: '1px solid var(--border)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                overflow: 'hidden',
                position: 'relative'
              }}>
                {TEAM_LOGOS[tm.name] ? (
                  <img src={`/${TEAM_LOGOS[tm.name]}`} alt={tm.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <Shield size={28} color="var(--primary)" />
                )}
                <div style={{ position: 'absolute', bottom: 0, right: 0, width: '10px', height: '10px', background: 'var(--neon-green)', borderRadius: '50%', border: '2px solid var(--bg)' }}></div>
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-sub)', fontWeight: '700', margin: 0 }}>{tm.name}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-dim)', fontSize: '0.75rem', textTransform: 'uppercase', marginTop: '5px' }}>
                  <MapPin size={10} color="var(--neon-rose)" />
                  {tm.region} Sector
                </div>
              </div>
            </div>

            <div style={{ 
              background: 'rgba(255,255,255,0.03)', 
              padding: '1.2rem', 
              border: '1px solid var(--border)',
              marginBottom: '2rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <p style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '4px' }}>Strategic Lead</p>
                <p style={{ fontSize: '0.95rem', color: 'var(--text)' }}>{tm.coach_name}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '4px' }}>Status</p>
                <p style={{ fontSize: '0.9rem', color: 'var(--neon-green)', fontWeight: '700' }}>ONLINE</p>
              </div>
            </div>

            <button 
              onClick={() => manageRoster(tm)} 
              className="secondary" 
              style={{ width: '100%', border: '1px solid var(--primary)', color: 'var(--primary)', letterSpacing: '0.1em' }}
            >
              <UserCheck size={16} style={{ marginRight: '8px' }} />
              Manage Roster
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default TeamList;

