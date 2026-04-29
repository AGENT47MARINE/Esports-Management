import { useState } from 'react';
import { ArrowLeft, Calendar, Crosshair, Trophy, Users, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const MatchForm = ({ tournaments, teams, setView, onSubmit }) => {
  const [formData, setFormData] = useState({
    match_date: '',
    round_name: 'Regular Season',
    tourn_id: tournaments[0]?.tourn_id || '',
    team_ids: ['', '']
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.team_ids[0] === formData.team_ids[1]) {
      alert("A team cannot play against itself!");
      return;
    }
    onSubmit({
      ...formData,
      team_ids: formData.team_ids.map(id => parseInt(id))
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '4rem' }}>
        <button onClick={() => setView('matches')} className="secondary" style={{ padding: '10px' }}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <div className="hero-subtitle" style={{ fontSize: '0.8rem', marginBottom: '5px' }}>Operations Scheduling</div>
          <h2 style={{ fontSize: '2.5rem', letterSpacing: '0.1em' }}>New Engagement</h2>
        </div>
      </div>

      <div className="glass-card cyber-box" style={{ maxWidth: '720px', margin: '0 auto', padding: '3rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label><Calendar size={14} style={{ marginRight: '8px' }} /> Deployment Date</label>
              <input 
                required
                type="date"
                value={formData.match_date}
                onChange={(e) => setFormData({...formData, match_date: e.target.value})}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label><Crosshair size={14} style={{ marginRight: '8px' }} /> Mission Stage</label>
              <input 
                required
                placeholder="e.g. Grand Finals"
                value={formData.round_name}
                onChange={(e) => setFormData({...formData, round_name: e.target.value})}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label><Trophy size={14} style={{ marginRight: '8px' }} /> Primary Operation (Tournament)</label>
            <select 
              required
              value={formData.tourn_id}
              onChange={(e) => setFormData({...formData, tourn_id: parseInt(e.target.value)})}
            >
              <option value="">Select Operation</option>
              {tournaments.map(t => <option key={t.tourn_id} value={t.tourn_id}>{t.name}</option>)}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label><Users size={14} style={{ marginRight: '8px' }} /> Force Alpha (Team 1)</label>
              <select 
                required
                value={formData.team_ids[0]}
                onChange={(e) => {
                  const newTeams = [...formData.team_ids];
                  newTeams[0] = e.target.value;
                  setFormData({...formData, team_ids: newTeams});
                }}
              >
                <option value="">Select Team</option>
                {teams.map(tm => <option key={tm.team_id} value={tm.team_id}>{tm.name}</option>)}
              </select>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label><Users size={14} style={{ marginRight: '8px' }} /> Force Bravo (Team 2)</label>
              <select 
                required
                value={formData.team_ids[1]}
                onChange={(e) => {
                  const newTeams = [...formData.team_ids];
                  newTeams[1] = e.target.value;
                  setFormData({...formData, team_ids: newTeams});
                }}
              >
                <option value="">Select Team</option>
                {teams.map(tm => <option key={tm.team_id} value={tm.team_id}>{tm.name}</option>)}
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
            AUTHORIZE DEPLOYMENT
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default MatchForm;
