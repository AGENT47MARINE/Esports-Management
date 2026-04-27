import React from 'react';

const MatchScorer = ({ editingMatch, setEditingMatch, matchRosters, setView, handleScoreSubmit }) => {
  return (
    <div className="animate-in" style={{ marginTop: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '2rem' }}>
        <button onClick={() => setView('matches')} style={{ padding: '8px', background: 'var(--glass)', borderRadius: '50%' }}>←</button>
        <h2>Match Result Editor</h2>
      </div>

      <form onSubmit={handleScoreSubmit}>
        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
          {matchRosters.map((team, tIdx) => (
            <div key={team.team_id} className="glass-card">
              <h3>{team.team_name}</h3>
              <div style={{ marginTop: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '8px' }}>Final Score</label>
                <input 
                  type="number" 
                  value={editingMatch.scores[tIdx]?.score || 0}
                  onChange={(e) => {
                    const newScores = [...editingMatch.scores];
                    newScores[tIdx] = { ...newScores[tIdx], score: parseInt(e.target.value) };
                    // Automatically set win/loss based on higher score
                    const otherIdx = tIdx === 0 ? 1 : 0;
                    if (newScores[tIdx].score > newScores[otherIdx].score) {
                      newScores[tIdx].win = true;
                      newScores[otherIdx].win = false;
                    } else if (newScores[tIdx].score < newScores[otherIdx].score) {
                      newScores[tIdx].win = false;
                      newScores[otherIdx].win = true;
                    }
                    setEditingMatch({ ...editingMatch, scores: newScores });
                  }}
                  style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white', borderRadius: '8px' }}
                />
              </div>

              <div style={{ marginTop: '2rem' }}>
                <h4 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Player Performance</h4>
                {team.players.map(player => (
                  <div key={player.player_id} style={{ marginBottom: '1.5rem', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                    <div style={{ fontWeight: '700', marginBottom: '10px' }}>{player.gamer_tag}</div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <div style={{ flex: 1 }}>
                        <label style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Kills</label>
                        <input 
                          type="number" 
                          placeholder="K"
                          onChange={(e) => {
                            const newStats = [...editingMatch.playerStats];
                            const idx = newStats.findIndex(s => s.player_id === player.player_id);
                            if (idx > -1) newStats[idx].kills = parseInt(e.target.value);
                            else newStats.push({ player_id: player.player_id, kills: parseInt(e.target.value), deaths: 0, assists: 0 });
                            setEditingMatch({ ...editingMatch, playerStats: newStats });
                          }}
                          style={{ width: '100%', padding: '5px', background: 'transparent', border: '1px solid var(--border)', color: 'white' }}
                        />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Deaths</label>
                        <input 
                          type="number" 
                          placeholder="D"
                          onChange={(e) => {
                            const newStats = [...editingMatch.playerStats];
                            const idx = newStats.findIndex(s => s.player_id === player.player_id);
                            if (idx > -1) newStats[idx].deaths = parseInt(e.target.value);
                            else newStats.push({ player_id: player.player_id, kills: 0, deaths: parseInt(e.target.value), assists: 0 });
                            setEditingMatch({ ...editingMatch, playerStats: newStats });
                          }}
                          style={{ width: '100%', padding: '5px', background: 'transparent', border: '1px solid var(--border)', color: 'white' }}
                        />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Assists</label>
                        <input 
                          type="number" 
                          placeholder="A"
                          onChange={(e) => {
                            const newStats = [...editingMatch.playerStats];
                            const idx = newStats.findIndex(s => s.player_id === player.player_id);
                            if (idx > -1) newStats[idx].assists = parseInt(e.target.value);
                            else newStats.push({ player_id: player.player_id, kills: 0, deaths: 0, assists: parseInt(e.target.value), headshots: 0, mvp: false });
                            setEditingMatch({ ...editingMatch, playerStats: newStats });
                          }}
                          style={{ width: '100%', padding: '5px', background: 'transparent', border: '1px solid var(--border)', color: 'white' }}
                        />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label style={{ fontSize: '0.7rem', color: '#94a3b8' }}>HS</label>
                        <input 
                          type="number" 
                          placeholder="HS"
                          onChange={(e) => {
                            const newStats = [...editingMatch.playerStats];
                            const idx = newStats.findIndex(s => s.player_id === player.player_id);
                            if (idx > -1) newStats[idx].headshots = parseInt(e.target.value);
                            else newStats.push({ player_id: player.player_id, kills: 0, deaths: 0, assists: 0, headshots: parseInt(e.target.value), mvp: false });
                            setEditingMatch({ ...editingMatch, playerStats: newStats });
                          }}
                          style={{ width: '100%', padding: '5px', background: 'transparent', border: '1px solid var(--border)', color: 'white' }}
                        />
                      </div>
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                        <label style={{ fontSize: '0.7rem', color: '#94a3b8' }}>MVP</label>
                        <input 
                          type="checkbox" 
                          onChange={(e) => {
                            const newStats = [...editingMatch.playerStats];
                            const idx = newStats.findIndex(s => s.player_id === player.player_id);
                            if (idx > -1) newStats[idx].mvp = e.target.checked;
                            else newStats.push({ player_id: player.player_id, kills: 0, deaths: 0, assists: 0, headshots: 0, mvp: e.target.checked });
                            setEditingMatch({ ...editingMatch, playerStats: newStats });
                          }}
                          style={{ width: '20px', height: '20px' }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button type="submit" style={{ width: '100%', marginTop: '2rem', padding: '1.5rem', fontSize: '1.2rem', background: 'linear-gradient(90deg, #6366f1, #ec4899)' }}>Submit Official Score</button>
      </form>
    </div>
  );
};

export default MatchScorer;
