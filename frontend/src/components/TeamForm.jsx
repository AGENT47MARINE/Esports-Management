import { useState } from 'react';
import { ArrowLeft, Shield, Globe, User, Calendar, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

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
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '4rem' }}>
        <button onClick={() => setView('teams')} className="secondary" style={{ padding: '10px' }}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <div className="hero-subtitle" style={{ fontSize: '0.8rem', marginBottom: '5px' }}>Organization Registry</div>
          <h2 style={{ fontSize: '2.5rem', letterSpacing: '0.1em' }}>New Division</h2>
        </div>
      </div>

      <div className="glass-card cyber-box" style={{ maxWidth: '720px', margin: '0 auto', padding: '3rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label><Shield size={14} style={{ marginRight: '8px' }} /> Division Name (Organization)</label>
            <input 
              required
              placeholder="e.g. SENTINELS"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label><Globe size={14} style={{ marginRight: '8px' }} /> Operational Region</label>
              <select 
                required
                value={formData.region}
                onChange={(e) => setFormData({...formData, region: e.target.value})}
              >
                <option value="North America">NORTH AMERICA</option>
                <option value="Europe">EUROPE</option>
                <option value="Asia">ASIA</option>
                <option value="Latin America">LATIN AMERICA</option>
                <option value="Middle East">MIDDLE EAST</option>
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label><Calendar size={14} style={{ marginRight: '8px' }} /> Activation Year</label>
              <input 
                type="number"
                value={formData.f_year}
                onChange={(e) => setFormData({...formData, f_year: parseInt(e.target.value)})}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label><User size={14} style={{ marginRight: '8px' }} /> Strategic Director (Coach)</label>
            <input 
              placeholder="e.g. KAPLAN"
              value={formData.coach_name}
              onChange={(e) => setFormData({...formData, coach_name: e.target.value})}
            />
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
            FINALIZE ENLISTMENT
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default TeamForm;
