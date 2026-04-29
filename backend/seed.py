from sqlalchemy.orm import Session
from database import SessionLocal, engine
import models
from datetime import date, time

def seed_db():
    db = SessionLocal()
    
    # Create tables if not exist
    models.Base.metadata.create_all(bind=engine)
    
    # Check if data already exists to avoid duplicates
    if db.query(models.Game).first():
        print("Database already seeded.")
        db.close()
        return

    # 1. Games
    g1 = models.Game(game_id=1, title="Valorant", genre="FPS", publisher="Riot Games")
    g2 = models.Game(game_id=2, title="League of Legends", genre="MOBA", publisher="Riot Games")
    db.add_all([g1, g2])
    db.commit()

    # 1.5 Users (for login)
    admin = models.User(username="admin", password="password")
    db.add(admin)
    db.commit()

    # 2. Tournaments
    t1 = models.Tournament(tourn_id=1, name="VCT Champions 2026", start_date=date(2026, 8, 1), end_date=date(2026, 8, 25), prize_pool=2250000.00, game_id=1)
    t2 = models.Tournament(tourn_id=2, name="Worlds 2026", start_date=date(2026, 10, 10), end_date=date(2026, 11, 5), prize_pool=5000000.00, game_id=2)
    db.add_all([t1, t2])
    db.commit()

    # 3. Teams
    tm1 = models.Team(team_id=1, name="Sentinels", region="NA", coach_name="Kaplan")
    tm2 = models.Team(team_id=2, name="Fnatic", region="EU", coach_name="Elmapuddy")
    tm3 = models.Team(team_id=3, name="Paper Rex", region="APAC", coach_name="Alecks")
    tm4 = models.Team(team_id=4, name="G2 Esports", region="EU", coach_name="Taz")
    db.add_all([tm1, tm2, tm3, tm4])
    db.commit()

    # 4. Players
    p1 = models.Player(player_id=101, gamer_tag="TenZ", name="Tyson Ngo", dob=date(2001, 5, 5), role="Duelist", ph_no="555-0101", team_id=1)
    p2 = models.Player(player_id=102, gamer_tag="Chronicle", name="Timofey Khromov", dob=date(2002, 8, 16), role="Initiator", ph_no="555-0102", team_id=2)
    p3 = models.Player(player_id=103, gamer_tag="Boaster", name="Jake Howlett", dob=date(1997, 8, 1), role="IGL", ph_no="555-0103", team_id=2)
    p4 = models.Player(player_id=104, gamer_tag="ShahZaM", name="Shahzeeb Khan", dob=date(1997, 11, 24), role="Sentinel", ph_no="555-0104", team_id=1)
    p5 = models.Player(player_id=105, gamer_tag="f0rsakeN", name="Jason Susanto", dob=date(2004, 3, 25), role="Flex", ph_no="555-0105", team_id=3)
    p6 = models.Player(player_id=106, gamer_tag="something", name="Ilya Petrov", dob=date(2002, 2, 11), role="Duelist", ph_no="555-0106", team_id=3)
    db.add_all([p1, p2, p3, p4, p5, p6])
    db.commit()

    # 5. Matches
    m1 = models.Match(match_id=1, match_date=date(2026, 8, 10), match_time=time(10, 30), round_name="Grand Finals", tourn_id=1)
    m2 = models.Match(match_id=2, match_date=date(2026, 10, 15), match_time=time(14, 0), round_name="Semi Finals", tourn_id=2)
    m3 = models.Match(match_id=3, match_date=date(2026, 8, 15), match_time=time(18, 0), round_name="Quarter Finals", tourn_id=1)
    db.add_all([m1, m2, m3])
    db.commit()

    # 6. Match Teams (Results)
    mt1 = models.MatchTeam(match_team_id=1, match_id=1, team_id=1, score=13, side_label="Attackers", win_flag=True)
    mt2 = models.MatchTeam(match_team_id=2, match_id=1, team_id=2, score=11, side_label="Defenders", win_flag=False)
    mt3 = models.MatchTeam(match_team_id=3, match_id=2, team_id=2, score=16, side_label="Attackers", win_flag=True)
    mt4 = models.MatchTeam(match_team_id=4, match_id=2, team_id=1, score=14, side_label="Defenders", win_flag=False)
    mt5 = models.MatchTeam(match_team_id=5, match_id=3, team_id=3, score=13, side_label="Attackers", win_flag=True)
    mt6 = models.MatchTeam(match_team_id=6, match_id=3, team_id=4, score=9, side_label="Defenders", win_flag=False)
    db.add_all([mt1, mt2, mt3, mt4, mt5, mt6])
    db.commit()

    # 7. Player Stats (Aggregated for Top Performers)
    ps1 = models.PlayerStats(stats_id=1, player_id=101, match_id=1, kills=25, deaths=12, assists=5, damage=4500, headshots=12, mvp_count=1)
    ps2 = models.PlayerStats(stats_id=2, player_id=102, match_id=1, kills=18, deaths=15, assists=8, damage=3200, headshots=8, mvp_count=0)
    ps3 = models.PlayerStats(stats_id=3, player_id=103, match_id=2, kills=22, deaths=10, assists=9, damage=3800, headshots=10, mvp_count=1)
    ps4 = models.PlayerStats(stats_id=4, player_id=104, match_id=2, kills=15, deaths=18, assists=6, damage=2900, headshots=5, mvp_count=0)
    ps5 = models.PlayerStats(stats_id=5, player_id=105, match_id=3, kills=28, deaths=8, assists=4, damage=5100, headshots=15, mvp_count=1)
    ps6 = models.PlayerStats(stats_id=6, player_id=106, match_id=3, kills=20, deaths=12, assists=2, damage=4200, headshots=9, mvp_count=0)
    db.add_all([ps1, ps2, ps3, ps4, ps5, ps6])
    db.commit()

    # 8. Tournament Stats (Leaderboard)
    ts1 = models.TournamentStats(stats_id=1, tourn_id=1, team_id=1, rank=1, points=120)
    ts2 = models.TournamentStats(stats_id=2, tourn_id=1, team_id=2, rank=3, points=80)
    ts3 = models.TournamentStats(stats_id=3, tourn_id=2, team_id=2, rank=1, points=150)
    ts4 = models.TournamentStats(stats_id=4, tourn_id=2, team_id=1, rank=2, points=110)
    ts5 = models.TournamentStats(stats_id=5, tourn_id=1, team_id=3, rank=2, points=100)
    db.add_all([ts1, ts2, ts3, ts4, ts5])
    db.commit()

    db.close()
    print("Database seeded successfully!")

if __name__ == "__main__":
    seed_db()
