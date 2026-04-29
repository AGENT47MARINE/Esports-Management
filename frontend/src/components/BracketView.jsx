import { ArrowLeft, Trophy, ExternalLink } from 'lucide-react';

const BracketView = ({ bracket, setView }) => {
  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '4rem' }}>
        <button onClick={() => setView('tournaments')} className="secondary" style={{ padding: '10px' }}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <div className="hero-subtitle" style={{ fontSize: '0.8rem', marginBottom: '5px' }}>Tournament Structure</div>
          <h2 style={{ fontSize: '2.5rem', letterSpacing: '0.1em' }}>{bracket.tournament}</h2>
        </div>
      </div>
      
      <div style={{ 
        display: 'flex', 
        gap: '4rem', 
        overflowX: 'auto', 
        padding: '2rem 1rem', 
        minHeight: '600px',
        alignItems: 'center'
      }}>
        {bracket.rounds.map((round, rIdx) => (
          <div key={rIdx} style={{ 
            minWidth: '300px', 
            display: 'flex', 
            flexDirection: 'column', 
            height: '100%',
            justifyContent: 'space-around'
          }}>
            <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
              <h4 style={{ 
                color: 'var(--primary)', 
                textTransform: 'uppercase', 
                fontSize: '0.9rem', 
                fontWeight: '800', 
                letterSpacing: '0.2em',
                background: 'rgba(0, 242, 255, 0.05)',
                padding: '10px',
                border: '1px solid var(--border)',
                clipPath: 'polygon(0 0, 100% 0, 100% 70%, 95% 100%, 0 100%)'
              }}>
                {round.name}
              </h4>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', position: 'relative' }}>
              {round.matches.map((m, mIdx) => (
                <div key={mIdx} style={{ position: 'relative' }}>
                  <div className="glass-card cyber-box" style={{ 
                    padding: '0', 
                    borderLeft: `4px solid ${m.status === 'Live' ? 'var(--neon-rose)' : 'var(--primary)'}`,
                    background: 'rgba(10, 10, 15, 0.95)'
                  }}>
                    <div style={{ 
                      padding: '8px 15px', 
                      background: 'rgba(255,255,255,0.03)', 
                      borderBottom: '1px solid var(--border)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <span style={{ fontSize: '0.6rem', color: 'var(--text-dim)', fontWeight: '800', fontFamily: 'var(--font-header)' }}>MATCH ID: {m.id}</span>
                      <div className="badge" style={{ 
                        fontSize: '0.5rem', 
                        color: m.status === 'Live' ? 'var(--neon-rose)' : 'var(--primary)',
                        borderColor: m.status === 'Live' ? 'var(--neon-rose)' : 'var(--primary)'
                      }}>
                        {m.status}
                      </div>
                    </div>
                    
                    <div style={{ padding: '15px' }}>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        marginBottom: '10px',
                        padding: '5px 10px',
                        background: m.score[0] > m.score[1] ? 'rgba(0, 242, 255, 0.05)' : 'transparent',
                        borderLeft: m.score[0] > m.score[1] ? '2px solid var(--primary)' : '2px solid transparent'
                      }}>
                        <span style={{ 
                          fontWeight: '700', 
                          fontFamily: 'var(--font-sub)',
                          color: m.score[0] > m.score[1] ? 'var(--text)' : 'var(--text-dim)' 
                        }}>{m.teams[0]}</span>
                        <span style={{ 
                          fontWeight: '900', 
                          fontFamily: 'var(--font-header)',
                          color: m.score[0] > m.score[1] ? 'var(--primary)' : 'var(--text-dim)',
                          fontSize: '1.1rem'
                        }}>{m.score[0]}</span>
                      </div>
                      
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        padding: '5px 10px',
                        background: m.score[1] > m.score[0] ? 'rgba(0, 242, 255, 0.05)' : 'transparent',
                        borderLeft: m.score[1] > m.score[0] ? '2px solid var(--primary)' : '2px solid transparent'
                      }}>
                        <span style={{ 
                          fontWeight: '700', 
                          fontFamily: 'var(--font-sub)',
                          color: m.score[1] > m.score[0] ? 'var(--text)' : 'var(--text-dim)' 
                        }}>{m.teams[1]}</span>
                        <span style={{ 
                          fontWeight: '900', 
                          fontFamily: 'var(--font-header)',
                          color: m.score[1] > m.score[0] ? 'var(--primary)' : 'var(--text-dim)',
                          fontSize: '1.1rem'
                        }}>{m.score[1]}</span>
                      </div>
                    </div>
                    
                    <div style={{ 
                      padding: '8px 15px', 
                      display: 'flex', 
                      justifyContent: 'flex-end',
                      borderTop: '1px dashed var(--border)'
                    }}>
                      <button className="secondary" style={{ padding: '2px 8px', fontSize: '0.5rem', border: 'none' }}>
                        <ExternalLink size={10} style={{ marginRight: '4px' }} /> DETAILS
                      </button>
                    </div>
                  </div>
                  
                  {/* Connector lines (simplified version) */}
                  {rIdx < bracket.rounds.length - 1 && (
                    <div style={{
                      position: 'absolute',
                      right: '-4rem',
                      top: '50%',
                      width: '4rem',
                      height: '2px',
                      background: 'var(--border)',
                      zIndex: -1
                    }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
        
        {/* Grand Finale Indicator */}
        <div style={{ minWidth: '200px', textAlign: 'center' }}>
          <div style={{ 
            display: 'inline-flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            gap: '20px',
            padding: '40px',
            border: '2px solid var(--primary)',
            background: 'rgba(0, 242, 255, 0.05)',
            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
          }}>
            <Trophy size={48} color="var(--primary)" />
            <div className="hero-subtitle" style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>CHAMPIONS</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BracketView;
