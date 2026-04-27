import React from 'react';

const RosterManager = ({ selectedTeam, teamRoster, setView, addPlayer, removePlayer }) => {
  return (
    <div className="animate-in" style={{ marginTop: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '2rem' }}>
        <button onClick={() => setView('dashboard')} style={{ padding: '8px', background: 'var(--glass)', borderRadius: '50%' }}>←</button>
        <h2>Manage Roster: {selectedTeam.name}</h2>
      </div>
      
      <div className="grid">
        <div className="glass-card">
          <h3>Current Players</h3>
          <div style={{ marginTop: '1.5rem' }}>
            {teamRoster.map(p => (
              <div key={p.player_id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <div style={{ fontWeight: '700' }}>{p.gamer_tag}</div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{p.name} • {p.role}</div>
                </div>
                <button onClick={() => removePlayer(p.player_id)} style={{ background: '#ef4444', padding: '4px 8px', fontSize: '0.7rem' }}>Remove</button>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card">
          <h3>Add New Player</h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            addPlayer(e.target.tag.value, e.target.name.value, e.target.role.value);
            e.target.reset();
          }} style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input name="tag" placeholder="Gamer Tag" required style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white' }} />
            <input name="name" placeholder="Full Name" required style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white' }} />
            <select name="role" required style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white' }}>
              <option value="Duelist">Duelist</option>
              <option value="Initiator">Initiator</option>
              <option value="Controller">Controller</option>
              <option value="Sentinel">Sentinel</option>
              <option value="IGL">IGL</option>
            </select>
            <button type="submit" style={{ background: 'var(--primary)', padding: '1rem' }}>Add to Roster</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RosterManager;
