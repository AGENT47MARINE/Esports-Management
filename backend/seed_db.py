import pymysql
import datetime
from sqlalchemy.orm import Session

def recreate_db():
    try:
        print("Connecting to MySQL to drop and recreate database...")
        conn = pymysql.connect(host='localhost', user='root', password='kaushik1')
        cursor = conn.cursor()
        cursor.execute("DROP DATABASE IF EXISTS esports;")
        cursor.execute("DROP DATABASE IF EXISTS esports_db;")
        cursor.execute("CREATE DATABASE esports_db;")
        conn.commit()
        conn.close()
        print("Successfully dropped `esports` and recreated `esports_db`.")
    except Exception as e:
        print(f"Error resetting database: {e}")

recreate_db()

# Now import SQLAlchemy components
from database import engine, SessionLocal, Base
from models import User, Game, Team, Player, Tournament, Match, MatchTeam, PlayerStats, MatchStats

print("Creating tables...")
Base.metadata.create_all(bind=engine)

def seed_data():
    db = SessionLocal()
    try:
        print("Seeding Users...")
        admin = User(username="admin", password="password")
        db.add(admin)
        
        print("Seeding Games...")
        cs2 = Game(title="Counter-Strike 2", genre="FPS", publisher="Valve")
        val = Game(title="Valorant", genre="FPS", publisher="Riot Games")
        db.add_all([cs2, val])
        db.commit()
        
        print("Seeding Teams...")
        faze = Team(name="FaZe Clan", region="Europe", f_year=2010, coach_name="NEO")
        navi = Team(name="Natus Vincere", region="Europe", f_year=2009, coach_name="B1ad3")
        c9 = Team(name="Cloud9", region="North America", f_year=2013, coach_name="groove")
        db.add_all([faze, navi, c9])
        db.commit()
        
        print("Seeding Players...")
        players = [
            Player(gamer_tag="karrigan", name="Finn Andersen", dob=datetime.date(1990, 4, 14), role="IGL", ph_no="1234567890", team_id=faze.team_id),
            Player(gamer_tag="ropz", name="Robin Kool", dob=datetime.date(1999, 12, 22), role="Rifler", ph_no="1234567891", team_id=faze.team_id),
            Player(gamer_tag="broky", name="Helvijs Saukants", dob=datetime.date(2001, 2, 14), role="AWPer", ph_no="1234567892", team_id=faze.team_id),
            
            Player(gamer_tag="s1mple", name="Oleksandr Kostyliev", dob=datetime.date(1997, 10, 2), role="AWPer", ph_no="1234567893", team_id=navi.team_id),
            Player(gamer_tag="b1t", name="Valerij Vakhovsjkyj", dob=datetime.date(2003, 1, 5), role="Rifler", ph_no="1234567894", team_id=navi.team_id),
            
            Player(gamer_tag="sh1ro", name="Dmitry Sokolov", dob=datetime.date(2001, 7, 15), role="AWPer", ph_no="1234567895", team_id=c9.team_id)
        ]
        db.add_all(players)
        db.commit()
        
        print("Seeding Tournaments...")
        tourn = Tournament(name="IEM Cologne 2024", start_date=datetime.date(2024, 8, 7), end_date=datetime.date(2024, 8, 18), prize_pool=1000000.00, game_id=cs2.game_id)
        db.add(tourn)
        db.commit()
        
        print("Seeding Matches & Stats...")
        m1 = Match(match_date=datetime.date(2024, 8, 18), round_name="Grand Final", tourn_id=tourn.tourn_id)
        db.add(m1)
        db.commit()
        
        db.add(MatchStats(match_id=m1.match_id, duration_mins=185))
        
        mt1 = MatchTeam(match_id=m1.match_id, team_id=faze.team_id, score=2, side_label="Home", win_flag=True)
        mt2 = MatchTeam(match_id=m1.match_id, team_id=navi.team_id, score=1, side_label="Away", win_flag=False)
        db.add_all([mt1, mt2])
        
        # Player Stats for Grand Final
        db.add_all([
            PlayerStats(player_id=players[1].player_id, match_id=m1.match_id, kills=65, deaths=48, assists=12, damage=7800, headshots=35, mvp_count=1), # ropz
            PlayerStats(player_id=players[3].player_id, match_id=m1.match_id, kills=70, deaths=50, assists=8, damage=8100, headshots=30, mvp_count=0), # s1mple
        ])
        db.commit()
        
        print("Database seeded successfully according to standard Esports data!")
    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()

seed_data()
