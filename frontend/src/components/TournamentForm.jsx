import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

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
    <div className="animate-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '3rem' }}>
        <button onClick={() => setView('tournaments')} className="secondary" style={{ padding: '8px' }}>
          <ArrowLeft size={20} />
        </button>
        <h2 style={{ fontSize: '2rem' }}>Create Tournament</h2>
      </div>

      <div className="glass-card" style={{ maxWidth: '640px', margin: '0 auto' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="form-group">
            <label>Tournament Name</label>
            <input 
              required
              placeholder="e.g. Champions Tour 2024"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="form-group">
              <label>Start Date</label>
              <input 
                required
                type="date"
                value={formData.start_date}
                onChange={(e) => setFormData({...formData, start_date: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input 
                type="date"
                value={formData.end_date}
                onChange={(e) => setFormData({...formData, end_date: e.target.value})}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="form-group">
              <label>Prize Pool ($)</label>
              <input 
                required
                type="number"
                value={formData.prize_pool}
                onChange={(e) => setFormData({...formData, prize_pool: parseFloat(e.target.value)})}
              />
            </div>
            <div className="form-group">
              <label>Game</label>
              <select 
                required
                value={formData.game_id}
                onChange={(e) => setFormData({...formData, game_id: parseInt(e.target.value)})}
              >
                {games.map(g => <option key={g.game_id} value={g.game_id}>{g.title}</option>)}
              </select>
            </div>
          </div>

          <button type="submit" style={{ marginTop: '1rem', padding: '1rem' }}>
            Create Tournament
          </button>
        </form>
      </div>
    </div>
  );
};

export default TournamentForm;
