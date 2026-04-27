import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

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
    <div className="animate-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '3rem' }}>
        <button onClick={() => setView('matches')} className="secondary" style={{ padding: '8px', border: '1px solid var(--border)' }}>
          <ArrowLeft size={20} />
        </button>
        <h2 style={{ fontSize: '2rem' }}>Schedule Match</h2>
      </div>

      <div className="glass-card" style={{ maxWidth: '640px', margin: '0 auto' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="form-group">
            <label>Match Date</label>
            <input 
              required
              type="date"
              value={formData.match_date}
              onChange={(e) => setFormData({...formData, match_date: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Round / Stage</label>
            <input 
              required
              placeholder="e.g. Group Stage, Quarter Finals"
              value={formData.round_name}
              onChange={(e) => setFormData({...formData, round_name: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Tournament</label>
            <select 
              required
              value={formData.tourn_id}
              onChange={(e) => setFormData({...formData, tourn_id: parseInt(e.target.value)})}
            >
              {tournaments.map(t => <option key={t.tourn_id} value={t.tourn_id}>{t.name}</option>)}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="form-group">
              <label>Team 1</label>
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
            <div className="form-group">
              <label>Team 2</label>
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

          <button type="submit" style={{ marginTop: '1rem', padding: '1rem' }}>
            Schedule Match
          </button>
        </form>
      </div>
    </div>
  );
};

export default MatchForm;
