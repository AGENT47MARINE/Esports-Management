import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

const TeamForm = ({ setView, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    region: 'North America',
    coach_name: '',
    f_year: new Date().getFullYear()
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="animate-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '3rem' }}>
        <button onClick={() => setView('teams')} className="secondary" style={{ padding: '8px' }}>
          <ArrowLeft size={20} />
        </button>
        <h2 style={{ fontSize: '2rem' }}>Register Team</h2>
      </div>

      <div className="glass-card" style={{ maxWidth: '640px', margin: '0 auto' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="form-group">
            <label>Team Name</label>
            <input 
              required
              placeholder="e.g. Cloud9, T1, NAVI"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Region</label>
            <select 
              required
              value={formData.region}
              onChange={(e) => setFormData({...formData, region: e.target.value})}
            >
              <option value="North America">North America</option>
              <option value="Europe">Europe</option>
              <option value="Asia">Asia</option>
              <option value="Latin America">Latin America</option>
              <option value="Middle East">Middle East</option>
            </select>
          </div>

          <div className="form-group">
            <label>Coach Name</label>
            <input 
              placeholder="e.g. Danny Engermann"
              value={formData.coach_name}
              onChange={(e) => setFormData({...formData, coach_name: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Foundation Year</label>
            <input 
              type="number"
              value={formData.f_year}
              onChange={(e) => setFormData({...formData, f_year: parseInt(e.target.value)})}
            />
          </div>

          <button type="submit" style={{ marginTop: '1rem', padding: '1rem' }}>
            Register Team
          </button>
        </form>
      </div>
    </div>
  );
};

export default TeamForm;
