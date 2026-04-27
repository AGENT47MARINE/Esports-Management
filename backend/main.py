from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import date
from . import models, database
from .database import engine, get_db
from fastapi.middleware.cors import CORSMiddleware

from pydantic import BaseModel
from typing import List, Optional

class TeamScoreUpdate(BaseModel):
    team_id: int
    score: int
    win: bool

class PlayerStatUpdate(BaseModel):
    player_id: int
    kills: int
    deaths: int
    assists: int
    damage: Optional[int] = 0
    headshots: Optional[int] = 0
    mvp: Optional[bool] = False

class MatchScoreUpdate(BaseModel):
    teams: List[TeamScoreUpdate]
    players: List[PlayerStatUpdate]

class TournamentCreate(BaseModel):
    name: str
    start_date: date
    end_date: Optional[date] = None
    prize_pool: float
    game_id: int

class MatchCreate(BaseModel):
    match_date: date
    round_name: str
    tourn_id: int
    team_ids: List[int]

class TeamCreate(BaseModel):
    name: str
    region: str
    coach_name: Optional[str] = None
    f_year: Optional[int] = None

class PlayerCreate(BaseModel):
    gamer_tag: str
    name: str
    role: str
    team_id: int

class TournamentFinalize(BaseModel):
    ranks: List[dict] # [{"team_id": 1, "rank": 1, "percentage": 0.5}, ...]

# Create database tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Esports Tournament Management System")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Esports Tournament Management System API"}

# --- GAMES ---
@app.get("/games/", response_model=List[dict])
def get_games(db: Session = Depends(get_db)):
    games = db.query(models.Game).all()
    return [{"game_id": g.game_id, "title": g.title, "genre": g.genre, "publisher": g.publisher} for g in games]

# --- TOURNAMENTS ---
@app.get("/tournaments/", response_model=List[dict])
def get_tournaments(db: Session = Depends(get_db)):
    tournaments = db.query(models.Tournament).all()
    return [
        {
            "tourn_id": t.tourn_id,
            "name": t.name,
            "start_date": t.start_date,
            "end_date": t.end_date,
            "prize_pool": float(t.prize_pool),
            "game_title": t.game.title if t.game else "N/A"
        } for t in tournaments
    ]

@app.post("/tournaments/")
def create_tournament(tournament: TournamentCreate, db: Session = Depends(get_db)):
    db_tourn = models.Tournament(**tournament.dict())
    db.add(db_tourn)
    db.commit()
    db.refresh(db_tourn)
    return db_tourn

# --- TEAMS ---
@app.get("/teams/", response_model=List[dict])
def get_teams(db: Session = Depends(get_db)):
    teams = db.query(models.Team).all()
    return [
        {
            "team_id": t.team_id,
            "name": t.name,
            "region": t.region,
            "coach_name": t.coach_name
        } for t in teams
    ]

@app.post("/teams/")
def create_team(team: TeamCreate, db: Session = Depends(get_db)):
    db_team = models.Team(**team.dict())
    db.add(db_team)
    db.commit()
    db.refresh(db_team)
    return db_team

# --- PLAYERS ---
@app.get("/players/", response_model=List[dict])
def get_players(db: Session = Depends(get_db)):
    players = db.query(models.Player).all()
    return [
        {
            "player_id": p.player_id,
            "gamer_tag": p.gamer_tag,
            "name": p.name,
            "role": p.role,
            "team_name": p.team.name if p.team else "N/A"
        } for p in players
    ]

# --- LEADERBOARD ---
@app.get("/leaderboard/{tourn_id}")
def get_leaderboard(tourn_id: int, db: Session = Depends(get_db)):
    stats = db.query(models.TournamentStats).filter(models.TournamentStats.tourn_id == tourn_id).order_by(models.TournamentStats.rank).all()
    if not stats:
        # If no stats yet, maybe calculate from matches? For now return empty or dummy
        return []
    return [
        {
            "rank": s.rank,
            "team_name": s.team.name,
            "points": s.points
        } for s in stats
    ]


# --- MATCHES ---
@app.get("/matches/")
def get_matches(db: Session = Depends(get_db)):
    matches = db.query(models.Match).all()
    return [
        {
            "match_id": m.match_id,
            "date": m.match_date,
            "round": m.round_name,
            "tournament": m.tournament.name,
            "teams": [{"team_id": mt.team_id, "name": mt.team.name, "score": mt.score, "winner": mt.win_flag} for mt in m.teams]
        } for m in matches
    ]

@app.post("/matches/")
def create_match(match: MatchCreate, db: Session = Depends(get_db)):
    db_match = models.Match(
        match_date=match.match_date,
        round_name=match.round_name,
        tourn_id=match.tourn_id
    )
    db.add(db_match)
    db.commit()
    db.refresh(db_match)
    
    for team_id in match.team_ids:
        mt = models.MatchTeam(match_id=db_match.match_id, team_id=team_id)
        db.add(mt)
    db.commit()
    return db_match

@app.post("/matches/{match_id}/update-score")
def update_match_score(match_id: int, data: MatchScoreUpdate, db: Session = Depends(get_db)):
    match = db.query(models.Match).filter(models.Match.match_id == match_id).first()
    if not match:
        raise HTTPException(status_code=404, detail="Match not found")

    # Update team scores
    for team_data in data.teams:
        mt = db.query(models.MatchTeam).filter(
            models.MatchTeam.match_id == match_id,
            models.MatchTeam.team_id == team_data.team_id
        ).first()
        if mt:
            mt.score = team_data.score
            mt.win_flag = team_data.win

    # Update player stats
    for player_data in data.players:
        ps = db.query(models.PlayerStats).filter(
            models.PlayerStats.match_id == match_id,
            models.PlayerStats.player_id == player_data.player_id
        ).first()
        
        if not ps:
            ps = models.PlayerStats(match_id=match_id, player_id=player_data.player_id)
            db.add(ps)
        
        ps.kills = player_data.kills
        ps.deaths = player_data.deaths
        ps.assists = player_data.assists
        ps.damage = player_data.damage
        ps.headshots = player_data.headshots
        ps.mvp_count = (ps.mvp_count or 0) + (1 if player_data.mvp else 0)

    db.commit()
    return {"message": "Match scores and player stats updated successfully"}

@app.get("/matches/{match_id}/rosters")
def get_match_rosters(match_id: int, db: Session = Depends(get_db)):
    match = db.query(models.Match).filter(models.Match.match_id == match_id).first()
    if not match:
        raise HTTPException(status_code=404, detail="Match not found")
    
    rosters = []
    for mt in match.teams:
        team_players = db.query(models.Player).filter(models.Player.team_id == mt.team_id).all()
        rosters.append({
            "team_id": mt.team_id,
            "team_name": mt.team.name,
            "players": [{"player_id": p.player_id, "gamer_tag": p.gamer_tag} for p in team_players]
        })
    return rosters

# --- PLAYERS ---

@app.post("/players/")
def create_player(player: PlayerCreate, db: Session = Depends(get_db)):
    db_player = models.Player(**player.dict())
    db.add(db_player)
    db.commit()
    db.refresh(db_player)
    return db_player

@app.delete("/players/{player_id}")
def delete_player(player_id: int, db: Session = Depends(get_db)):
    player = db.query(models.Player).filter(models.Player.player_id == player_id).first()
    if not player:
        raise HTTPException(status_code=404, detail="Player not found")
    db.delete(player)
    db.commit()
    return {"message": "Player deleted"}

# --- PRIZE POOL ---

@app.post("/tournaments/{tourn_id}/finalize")
def finalize_tournament(tourn_id: int, data: TournamentFinalize, db: Session = Depends(get_db)):
    tournament = db.query(models.Tournament).filter(models.Tournament.tourn_id == tourn_id).first()
    if not tournament:
        raise HTTPException(status_code=404, detail="Tournament not found")
    
    distribution = []
    for entry in data.ranks:
        stats = db.query(models.TournamentStats).filter(
            models.TournamentStats.tourn_id == tourn_id,
            models.TournamentStats.team_id == entry['team_id']
        ).first()
        if not stats:
            stats = models.TournamentStats(tourn_id=tourn_id, team_id=entry['team_id'])
            db.add(stats)
        
        stats.rank = entry['rank']
        winnings = float(tournament.prize_pool) * entry['percentage']
        distribution.append({
            "team": db.query(models.Team).filter(models.Team.team_id == entry['team_id']).first().name,
            "rank": entry['rank'],
            "winnings": winnings
        })
    
    db.commit()
    return {"message": "Tournament finalized", "distribution": distribution}

# --- TOP PLAYERS ---
@app.get("/top-players/", response_model=List[dict])
def get_top_players(db: Session = Depends(get_db)):
    # Calculate top players by kills across all matches
    from sqlalchemy import func
    top_players = db.query(
        models.Player.gamer_tag,
        models.Player.role,
        models.Team.name.label("team_name"),
        func.sum(models.PlayerStats.kills).label("total_kills"),
        func.avg(models.PlayerStats.kills / func.max(models.PlayerStats.deaths, 1)).label("kd")
    ).join(models.PlayerStats).join(models.Team).group_by(models.Player.player_id).order_by(func.sum(models.PlayerStats.kills).desc()).limit(5).all()
    
    return [
        {
            "gamer_tag": p.gamer_tag,
            "role": p.role,
            "team": p.team_name,
            "kills": p.total_kills,
            "kd": round(float(p.kd), 2) if p.kd else 0
        } for p in top_players
    ]

# --- BRACKET ---
@app.get("/tournaments/{tourn_id}/bracket")
def get_bracket(tourn_id: int, db: Session = Depends(get_db)):
    # Simple mock bracket for demonstration
    # In a real app, this would be derived from match relationships
    tournament = db.query(models.Tournament).filter(models.Tournament.tourn_id == tourn_id).first()
    if not tournament:
        raise HTTPException(status_code=404, detail="Tournament not found")
        
    return {
        "tournament": tournament.name,
        "rounds": [
            {
                "name": "Quarter Finals",
                "matches": [
                    {"id": 101, "teams": ["Sentinels", "G2"], "score": [2, 0], "status": "Completed"},
                    {"id": 102, "teams": ["Fnatic", "Paper Rex"], "score": [1, 2], "status": "Completed"}
                ]
            },
            {
                "name": "Semi Finals",
                "matches": [
                    {"id": 201, "teams": ["Sentinels", "Paper Rex"], "score": [0, 0], "status": "Live"}
                ]
            }
        ]
    }

# --- ADVANCED STATS ---
@app.get("/stats/players/")
def get_advanced_player_stats(db: Session = Depends(get_db)):
    from sqlalchemy import func
    stats = db.query(
        models.Player.gamer_tag,
        models.Team.name.label("team_name"),
        func.sum(models.PlayerStats.kills).label("total_kills"),
        func.sum(models.PlayerStats.deaths).label("total_deaths"),
        func.sum(models.PlayerStats.damage).label("total_damage"),
        func.sum(models.PlayerStats.headshots).label("total_headshots"),
        func.sum(models.PlayerStats.mvp_count).label("total_mvps"),
        func.count(models.PlayerStats.match_id).label("matches_played")
    ).join(models.PlayerStats).join(models.Team).group_by(models.Player.player_id).all()

    return [
        {
            "gamer_tag": s.gamer_tag,
            "team": s.team_name,
            "kills_per_match": round(s.total_kills / s.matches_played, 2) if s.matches_played > 0 else 0,
            "kd": round(s.total_kills / max(s.total_deaths, 1), 2),
            "headshot_pct": round((s.total_headshots / max(s.total_kills, 1)) * 100, 1),
            "damage_per_match": round(s.total_damage / s.matches_played, 2) if s.matches_played > 0 else 0,
            "mvps": s.total_mvps
        } for s in stats
    ]

@app.get("/stats/teams/")
def get_team_stats(db: Session = Depends(get_db)):
    from sqlalchemy import func
    # Calculate win rate and round differential
    teams = db.query(models.Team).all()
    results = []
    for team in teams:
        matches = db.query(models.MatchTeam).filter(models.MatchTeam.team_id == team.team_id).all()
        wins = sum(1 for m in matches if m.win_flag)
        total = len(matches)
        total_score = sum(m.score for m in matches)
        
        results.append({
            "name": team.name,
            "region": team.region,
            "win_rate": round((wins / total) * 100, 1) if total > 0 else 0,
            "total_matches": total,
            "avg_score": round(total_score / total, 1) if total > 0 else 0,
            "coach": team.coach_name
        })
    return sorted(results, key=lambda x: x['win_rate'], reverse=True)
