from sqlalchemy import Column, Integer, String, ForeignKey, Date, Time, Numeric, Boolean
from sqlalchemy.orm import relationship
try:
    from .database import Base
except ImportError:
    from database import Base

class Game(Base):
    __tablename__ = "game"
    game_id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    genre = Column(String(100), nullable=False)
    publisher = Column(String(255), nullable=False)
    tournaments = relationship("Tournament", back_populates="game")

class Tournament(Base):
    __tablename__ = "tournament"
    tourn_id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date)
    prize_pool = Column(Numeric(15, 2), nullable=False)
    game_id = Column(Integer, ForeignKey("game.game_id"), nullable=False)
    
    game = relationship("Game", back_populates="tournaments")
    matches = relationship("Match", back_populates="tournament")
    stats = relationship("TournamentStats", back_populates="tournament")

class Match(Base):
    __tablename__ = "match"
    match_id = Column(Integer, primary_key=True, index=True)
    match_date = Column(Date, nullable=False)
    match_time = Column(Time)
    round_name = Column(String(100), nullable=False)
    tourn_id = Column(Integer, ForeignKey("tournament.tourn_id"), nullable=False)
    
    tournament = relationship("Tournament", back_populates="matches")
    match_stats = relationship("MatchStats", uselist=False, back_populates="match")
    teams = relationship("MatchTeam", back_populates="match")
    player_stats = relationship("PlayerStats", back_populates="match")

class MatchStats(Base):
    __tablename__ = "match_stats"
    match_id = Column(Integer, ForeignKey("match.match_id"), primary_key=True)
    duration_mins = Column(Integer, nullable=False)
    
    match = relationship("Match", back_populates="match_stats")

class Team(Base):
    __tablename__ = "team"
    team_id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    region = Column(String(100), nullable=False)
    f_year = Column(Integer)
    coach_name = Column(String(255))
    
    players = relationship("Player", back_populates="team")
    matches = relationship("MatchTeam", back_populates="team")
    tournament_stats = relationship("TournamentStats", back_populates="team")

class Player(Base):
    __tablename__ = "player"
    player_id = Column(Integer, primary_key=True, index=True)
    gamer_tag = Column(String(100), unique=True, nullable=False)
    name = Column(String(255), nullable=False)
    dob = Column(Date)
    role = Column(String(100), nullable=False)
    ph_no = Column(String(20))
    team_id = Column(Integer, ForeignKey("team.team_id"), nullable=False)
    
    team = relationship("Team", back_populates="players")
    stats = relationship("PlayerStats", back_populates="player")

class MatchTeam(Base):
    __tablename__ = "match_team"
    match_team_id = Column(Integer, primary_key=True, index=True)
    match_id = Column(Integer, ForeignKey("match.match_id"), nullable=False)
    team_id = Column(Integer, ForeignKey("team.team_id"), nullable=False)
    score = Column(Integer, default=0)
    side_label = Column(String(50))
    win_flag = Column(Boolean, default=False)
    
    match = relationship("Match", back_populates="teams")
    team = relationship("Team", back_populates="matches")

class PlayerStats(Base):
    __tablename__ = "player_stats"
    stats_id = Column(Integer, primary_key=True, index=True)
    player_id = Column(Integer, ForeignKey("player.player_id"), nullable=False)
    match_id = Column(Integer, ForeignKey("match.match_id"), nullable=False)
    kills = Column(Integer, default=0)
    deaths = Column(Integer, default=0)
    assists = Column(Integer, default=0)
    damage = Column(Integer, default=0)
    headshots = Column(Integer, default=0)
    mvp_count = Column(Integer, default=0)
    
    player = relationship("Player", back_populates="stats")
    match = relationship("Match", back_populates="player_stats")

class TournamentStats(Base):
    __tablename__ = "tournament_stats"
    stats_id = Column(Integer, primary_key=True, index=True)
    tourn_id = Column(Integer, ForeignKey("tournament.tourn_id"), nullable=False)
    team_id = Column(Integer, ForeignKey("team.team_id"), nullable=False)
    rank = Column(Integer)
    points = Column(Integer, default=0)
    
    tournament = relationship("Tournament", back_populates="stats")
    team = relationship("Team", back_populates="tournament_stats")

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    password = Column(String(255), nullable=False)
