import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import TournamentList from './components/TournamentList';
import TeamList from './components/TeamList';
import MatchHistory from './components/MatchHistory';
import RosterManager from './components/RosterManager';
import MatchScorer from './components/MatchScorer';
import TournamentFinalizer from './components/TournamentFinalizer';
import BracketView from './components/BracketView';
import TournamentForm from './components/TournamentForm';
import MatchForm from './components/MatchForm';
import TeamForm from './components/TeamForm';
import StatsOverview from './components/StatsOverview';
import LoginForm from './components/LoginForm';

const API_BASE = 'http://127.0.0.1:8000';

const App = () => {
  const [authUser, setAuthUser] = useState(null);
  const [view, setView] = useState('dashboard');
  const [tournaments, setTournaments] = useState([]);
  const [teams, setTeams] = useState([]);
  const [games, setGames] = useState([]);
  const [matches, setMatches] = useState([]);
  const [topPlayers, setTopPlayers] = useState([]);
  const [advancedPlayerStats, setAdvancedPlayerStats] = useState([]);
  const [teamStats, setTeamStats] = useState([]);
  const [bracket, setBracket] = useState(null);
  const [editingMatch, setEditingMatch] = useState(null);
  const [matchRosters, setMatchRosters] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [teamRoster, setTeamRoster] = useState([]);
  const [finalizingTourn, setFinalizingTourn] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchData() {
    try {
      const [tRes, tmRes, mRes, pRes, gRes, apRes, tsRes] = await Promise.all([
        axios.get(`${API_BASE}/tournaments/`),
        axios.get(`${API_BASE}/teams/`),
        axios.get(`${API_BASE}/matches/`),
        axios.get(`${API_BASE}/top-players/`),
        axios.get(`${API_BASE}/games/`),
        axios.get(`${API_BASE}/stats/players/`),
        axios.get(`${API_BASE}/stats/teams/`)
      ]);
      setTournaments(tRes.data);
      setTeams(tmRes.data);
      setMatches(mRes.data);
      setTopPlayers(pRes.data);
      setGames(gRes.data);
      setAdvancedPlayerStats(apRes.data);
      setTeamStats(tsRes.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching data:", err);
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchData();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const manageRoster = async (team) => {
    try {
      const res = await axios.get(`${API_BASE}/teams/${team.team_id}/players`);
      setTeamRoster(res.data);
      setSelectedTeam(team);
      setView('roster');
    } catch (err) {
      console.error("Error fetching roster:", err);
    }
  };

  const addPlayer = async (gamerTag, name, role) => {
    try {
      await axios.post(`${API_BASE}/players/`, {
        gamer_tag: gamerTag,
        name: name,
        role: role,
        team_id: selectedTeam.team_id
      });
      manageRoster(selectedTeam);
    } catch (err) {
      console.error("Error adding player:", err);
    }
  };

  const removePlayer = async (playerId) => {
    if (!confirm("Are you sure you want to remove this player?")) return;
    try {
      await axios.delete(`${API_BASE}/players/${playerId}`);
      manageRoster(selectedTeam);
    } catch (err) {
      console.error("Error removing player:", err);
    }
  };

  const startFinalize = (tourn) => {
    const initialRanks = teams.slice(0, 3).map((tm, idx) => ({
      team_id: tm.team_id,
      rank: idx + 1,
      percentage: idx === 0 ? 0.5 : (idx === 1 ? 0.3 : 0.2)
    }));
    
    setFinalizingTourn({
      ...tourn,
      ranks: initialRanks
    });
    setView('prizes');
  };

  const handleFinalize = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE}/tournaments/${finalizingTourn.tourn_id}/finalize`, {
        ranks: finalizingTourn.ranks
      });
      alert(`Tournament finalized! Distribution: ${res.data.distribution.map(d => `\n${d.team}: $${d.winnings}`).join('')}`);
      setView('tournaments');
    } catch (err) {
      console.error("Error finalizing:", err);
    }
  };

  const fetchBracket = async (tournId) => {
    try {
      const res = await axios.get(`${API_BASE}/tournaments/${tournId}/bracket`);
      setBracket(res.data);
      setView('brackets');
    } catch (err) {
      console.error("Error fetching bracket:", err);
    }
  };

  const startScoring = async (match) => {
    try {
      const res = await axios.get(`${API_BASE}/matches/${match.match_id}/rosters`);
      setMatchRosters(res.data);
      setEditingMatch({
        ...match,
        scores: match.teams.map(t => ({ team_id: t.team_id, score: t.score, win: t.winner })),
        playerStats: []
      });
      setView('scoring');
    } catch (err) {
      console.error("Error fetching rosters:", err);
    }
  };

  const handleScoreSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/matches/${editingMatch.match_id}/update-score`, {
        teams: editingMatch.scores,
        players: editingMatch.playerStats
      });
      alert("Score updated successfully!");
      fetchData();
      setView('matches');
    } catch (err) {
      console.error("Error updating score:", err);
    }
  };

  const createTournament = async (data) => {
    try {
      await axios.post(`${API_BASE}/tournaments/`, data);
      alert("Tournament created successfully!");
      fetchData();
      setView('tournaments');
    } catch (err) {
      console.error("Error creating tournament:", err);
    }
  };

  const scheduleMatch = async (data) => {
    try {
      await axios.post(`${API_BASE}/matches/`, data);
      alert("Match scheduled successfully!");
      fetchData();
      setView('matches');
    } catch (err) {
      console.error("Error scheduling match:", err);
    }
  };

  const registerTeam = async (data) => {
    try {
      await axios.post(`${API_BASE}/teams/`, data);
      alert("Team registered successfully!");
      fetchData();
      setView('teams');
    } catch (err) {
      console.error("Error registering team:", err);
    }
  };

  if (loading) return <div className="container hero"><h1>Loading ESPORTS...</h1></div>;

  if (!authUser) {
    return (
      <div className="container app-layout" style={{ justifyContent: 'center', alignItems: 'center', display: 'flex', minHeight: '100vh' }}>
        <LoginForm setAuthUser={setAuthUser} />
      </div>
    );
  }

  return (
    <div className="container app-layout">
      <Navbar view={view} setView={setView} />

      <main>
        {view === 'dashboard' && (
          <Dashboard 
            tournaments={tournaments} 
            topPlayers={topPlayers} 
            teams={teams} 
            fetchBracket={fetchBracket} 
            startFinalize={startFinalize} 
            manageRoster={manageRoster} 
          />
        )}

        {view === 'roster' && selectedTeam && (
          <RosterManager 
            selectedTeam={selectedTeam} 
            teamRoster={teamRoster} 
            setView={setView} 
            addPlayer={addPlayer} 
            removePlayer={removePlayer} 
          />
        )}

        {view === 'prizes' && finalizingTourn && (
          <TournamentFinalizer 
            finalizingTourn={finalizingTourn} 
            setFinalizingTourn={setFinalizingTourn} 
            teams={teams} 
            setView={setView} 
            handleFinalize={handleFinalize} 
          />
        )}

        {view === 'scoring' && editingMatch && (
          <MatchScorer 
            editingMatch={editingMatch} 
            setEditingMatch={setEditingMatch} 
            matchRosters={matchRosters} 
            setView={setView} 
            handleScoreSubmit={handleScoreSubmit} 
          />
        )}

        {view === 'matches' && (
          <MatchHistory 
            matches={matches} 
            startScoring={startScoring} 
            onCreateClick={() => setView('schedule-match')}
          />
        )}

        {view === 'schedule-match' && (
          <MatchForm 
            tournaments={tournaments} 
            teams={teams} 
            setView={setView} 
            onSubmit={scheduleMatch} 
          />
        )}

        {view === 'tournaments' && (
          <TournamentList 
            tournaments={tournaments} 
            fetchBracket={fetchBracket} 
            startFinalize={startFinalize} 
            onCreateClick={() => setView('create-tournament')}
          />
        )}

        {view === 'create-tournament' && (
          <TournamentForm 
            games={games} 
            setView={setView} 
            onSubmit={createTournament} 
          />
        )}

        {view === 'teams' && (
          <TeamList 
            teams={teams} 
            manageRoster={manageRoster} 
            onCreateClick={() => setView('create-team')}
          />
        )}

        {view === 'create-team' && (
          <TeamForm 
            setView={setView} 
            onSubmit={registerTeam} 
          />
        )}

        {view === 'brackets' && bracket && (
          <BracketView bracket={bracket} setView={setView} />
        )}

        {view === 'stats' && (
          <StatsOverview 
            playerStats={advancedPlayerStats} 
            teamStats={teamStats} 
          />
        )}
      </main>
    </div>
  );
};

export default App;
