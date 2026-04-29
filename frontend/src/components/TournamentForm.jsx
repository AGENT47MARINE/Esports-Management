import { useState } from 'react';
import { ArrowLeft, Trophy, Calendar, DollarSign, Gamepad2, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const TournamentForm = ({ games, setView, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    start_date: '',
    end_date: '',
    prize_pool: 0,
    game_id: games[0]?.game_id || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '4rem' }}>
        <button onClick={() => setView('tournaments')} className="secondary" style={{ padding: '10px' }}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <div className="hero-subtitle" style={{ fontSize: '0.8rem', marginBottom: '5px' }}>Tournament Manifest</div>
          <h2 style={{ fontSize: '2.5rem', letterSpacing: '0.1em' }}>New Operation</h2>
        </div>
      </div>

      <div className="glass-card cyber-box" style={{ maxWidth: '720px', margin: '0 auto', padding: '3rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label><Trophy size={14} style={{ marginRight: '8px' }} /> Operation Name</label>
            <input 
              required
              placeholder="e.g. CHAMPIONS TOUR 2024"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label><Calendar size={14} style={{ marginRight: '8px' }} /> Commencement Date</label>
              <input 
                required
                type="date"
                value={formData.start_date}
                onChange={(e) => setFormData({...formData, start_date: e.target.value})}
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label><Calendar size={14} style={{ marginRight: '8px' }} /> Termination Date</label>
              <input 
                type="date"
                value={formData.end_date}
                onChange={(e) => setFormData({...formData, end_date: e.target.value})}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label><DollarSign size={14} style={{ marginRight: '8px' }} /> Bounty Pool (USD)</label>
              <input 
                required
                type="number"
                value={formData.prize_pool}
                onChange={(e) => setFormData({...formData, prize_pool: parseFloat(e.target.value)})}
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label><Gamepad2 size={14} style={{ marginRight: '8px' }} /> Discipline (Game)</label>
              <select 
                required
                value={formData.game_id}
                onChange={(e) => setFormData({...formData, game_id: parseInt(e.target.value)})}
              >
                <option value="">SELECT DISCIPLINE</option>
                {games.map(g => <option key={g.game_id} value={g.game_id}>{g.title}</option>)}
              </select>
            </div>
          </div>

          <button 
            type="submit" 
            style={{ 
              marginTop: '1.5rem', 
              padding: '1.5rem', 
              background: 'var(--primary)', 
              color: 'var(--bg)', 
              fontWeight: '900',
              fontSize: '1rem',
              letterSpacing: '0.2em'
            }}
          >
            <Plus size={20} style={{ marginRight: '10px' }} />
            INITIALIZE OPERATION
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default TournamentForm;
