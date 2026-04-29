
import { BarChart2, TrendingUp, Target, UserCheck, Star, Activity } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { motion } from 'framer-motion';

const WinRateTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card" style={{ padding: '10px', border: '1px solid var(--primary)', background: 'rgba(5,5,8,0.95)' }}>
        <p style={{ fontWeight: '800', color: 'var(--primary)', marginBottom: '5px' }}>{label}</p>
        <p style={{ fontSize: '0.8rem' }}>Value: <span style={{ color: 'var(--text)' }}>{payload[0].value}%</span></p>
      </div>
    );
  }
  return null;
};

const StatsOverview = ({ playerStats, teamStats }) => {
  // Data for the Win Rate chart
  const winRateData = teamStats.map(t => ({
    name: t.name,
    winRate: t.win_rate,
    color: t.win_rate > 50 ? 'var(--primary)' : 'var(--neon-rose)'
  })).sort((a, b) => b.winRate - a.winRate);

  // Data for Player Distribution
  const playerDistData = playerStats.map(p => ({
    name: p.gamer_tag,
    kills: p.kills_per_match,
    kd: p.kd
  })).slice(0, 5);

  // Data for Radar Chart (Spider Web)
  const radarData = playerStats.length > 0 ? [
    { subject: 'K/D Ratio', A: playerStats[0].kd * 50, fullMark: 100 },
    { subject: 'Kills/M', A: playerStats[0].kills_per_match * 4, fullMark: 100 },
    { subject: 'HS %', A: playerStats[0].headshot_pct, fullMark: 100 },
    { subject: 'Damage/M', A: playerStats[0].damage_per_match / 3, fullMark: 100 },
    { subject: 'MVPs', A: playerStats[0].mvps * 20, fullMark: 100 },
  ] : [];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '4rem' }}>
        <BarChart2 color="var(--primary)" size={32} />
        <div>
          <div className="hero-subtitle" style={{ fontSize: '0.8rem', marginBottom: '5px' }}>Data Intelligence</div>
          <h2 style={{ fontSize: '2.5rem', letterSpacing: '0.1em' }}>Combat Analytics</h2>
        </div>
      </div>

      <div className="grid">
        {/* Main Stats Table */}
        <div className="glass-card cyber-box" style={{ gridColumn: 'span 2', padding: '0' }}>
          <div style={{ padding: '2rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <UserCheck size={20} color="var(--primary)" />
              <h3 style={{ letterSpacing: '0.1em' }}>Player Performance</h3>
            </div>
            <div className="badge" style={{ color: 'var(--primary)' }}>Live Data</div>
          </div>
          <div style={{ overflowX: 'auto', padding: '1rem' }}>
            <table>
              <thead>
                <tr>
                  <th>Player</th>
                  <th>Team</th>
                  <th>K/D Ratio</th>
                  <th>Kills/M</th>
                  <th>HS Precision</th>
                  <th>Damage Output</th>
                  <th style={{ textAlign: 'right' }}>Decorations</th>
                </tr>
              </thead>
              <tbody>
                {playerStats.map((p, idx) => (
                  <tr key={idx}>
                    <td style={{ fontFamily: 'var(--font-sub)', fontWeight: '700', color: 'var(--text)' }}>{p.gamer_tag}</td>
                    <td style={{ color: 'var(--text-dim)', fontSize: '0.8rem', textTransform: 'uppercase' }}>{p.team}</td>
                    <td>
                      <span className={p.kd >= 1.2 ? 'win' : ''} style={{ fontSize: '1.1rem', fontFamily: 'var(--font-header)' }}>
                        {p.kd}
                      </span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-header)', fontSize: '0.9rem' }}>{p.kills_per_match}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.05)', width: '60px' }}>
                          <div style={{ width: `${p.headshot_pct}%`, height: '100%', background: 'var(--neon-rose)' }}></div>
                        </div>
                        <span style={{ fontSize: '0.8rem' }}>{p.headshot_pct}%</span>
                      </div>
                    </td>
                    <td style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--primary)' }}>{p.damage_per_match}</td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'flex-end' }}>
                        {Array.from({ length: Math.min(p.mvps, 3) }).map((_, i) => (
                          <Star key={i} size={14} fill="var(--neon-green)" color="var(--neon-green)" />
                        ))}
                        <span style={{ fontWeight: '800', marginLeft: '5px', color: 'var(--neon-green)' }}>x{p.mvps}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Visual Charts */}
        <div className="glass-card cyber-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '2.5rem' }}>
            <TrendingUp size={20} color="var(--primary)" />
            <h3 style={{ letterSpacing: '0.1em' }}>Win Rate Spread</h3>
          </div>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={winRateData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  stroke="var(--text-dim)" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  width={80}
                />
                <Tooltip content={<WinRateTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                <Bar dataKey="winRate" radius={[0, 4, 4, 0]}>
                  {winRateData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card cyber-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '2.5rem' }}>
            <Activity size={20} color="var(--neon-rose)" />
            <h3 style={{ letterSpacing: '0.1em' }}>Performance Index</h3>
          </div>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={playerDistData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--text-dim)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis stroke="var(--text-dim)" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ background: 'var(--bg)', border: '1px solid var(--primary)' }}
                  itemStyle={{ color: 'var(--primary)' }}
                />
                <Bar dataKey="kd" name="K/D Ratio" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="kills" name="Kills/Match" fill="var(--neon-purple)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Radar Chart for Top Player */}
        <div className="glass-card cyber-box" style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', width: '100%', marginBottom: '1rem' }}>
            <Target size={20} color="var(--neon-cyan)" />
            <h3 style={{ letterSpacing: '0.1em' }}>Top Player Radar: {playerStats.length > 0 ? playerStats[0].gamer_tag : 'N/A'}</h3>
          </div>
          <div style={{ height: '350px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--neon-cyan)', fontSize: 12, fontFamily: 'var(--font-header)' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Top Player Stats" dataKey="A" stroke="var(--neon-rose)" fill="var(--neon-rose)" fillOpacity={0.5} />
                <Tooltip 
                  contentStyle={{ background: 'var(--surface)', border: '1px solid var(--neon-rose)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--neon-rose)', fontWeight: 'bold' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StatsOverview;


