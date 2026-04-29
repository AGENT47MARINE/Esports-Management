import pymysql
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from datetime import date, time
import sys
import os

# Configuration
DB_NAME = "esports_db"
USER = "root"
PASSWORD = "kaushik1"
HOST = "localhost"

def reset_database():
    try:
        print(f"Connecting to MySQL as {USER}...")
        conn = pymysql.connect(host=HOST, user=USER, password=PASSWORD)
        cursor = conn.cursor()
        
        print("Dropping `esports` if it exists...")
        cursor.execute("DROP DATABASE IF EXISTS esports;")
        
        print(f"Dropping `{DB_NAME}` if it exists...")
        cursor.execute(f"DROP DATABASE IF EXISTS {DB_NAME};")
        
        print(f"Creating fresh `{DB_NAME}`...")
        cursor.execute(f"CREATE DATABASE {DB_NAME};")
        
        conn.commit()
        conn.close()
        print("Database reset complete.")
    except Exception as e:
        print(f"FAILED to reset database: {e}")
        sys.exit(1)

# Run reset first
reset_database()

# Now use SQLAlchemy to create tables and seed data
# We import here to ensure the engine connects to the NEW database
from database import engine, SessionLocal, Base
import models

print("Creating tables via SQLAlchemy...")
Base.metadata.create_all(bind=engine)

def seed_data():
    db = SessionLocal()
    try:
        print("Seeding Games...")
        g1 = models.Game(game_id=1, title="Valorant", genre="FPS", publisher="Riot Games")
        g2 = models.Game(game_id=2, title="League of Legends", genre="MOBA", publisher="Riot Games")
        db.add_all([g1, g2])
        
        print("Seeding Admin User...")
        admin = models.User(username="admin", password="password")
        db.add(admin)

        print("Seeding Teams...")
        tm1 = models.Team(team_id=1, name="Sentinels", region="NA", coach_name="Kaplan")
        tm2 = models.Team(team_id=2, name="Fnatic", region="EU", coach_name="Elmapuddy")
        tm3 = models.Team(team_id=3, name="Paper Rex", region="APAC", coach_name="Alecks")
        tm4 = models.Team(team_id=4, name="G2 Esports", region="EU", coach_name="Taz")
        db.add_all([tm1, tm2, tm3, tm4])

        print("Seeding Players...")
        p1 = models.Player(player_id=101, gamer_tag="TenZ", name="Tyson Ngo", dob=date(2001, 5, 5), role="Duelist", team_id=1)
        p2 = models.Player(player_id=102, gamer_tag="Chronicle", name="Timofey Khromov", dob=date(2002, 8, 16), role="Initiator", team_id=2)
        p3 = models.Player(player_id=103, gamer_tag="Boaster", name="Jake Howlett", dob=date(1997, 8, 1), role="IGL", team_id=2)
        p4 = models.Player(player_id=104, gamer_tag="ShahZaM", name="Shahzeeb Khan", dob=date(1997, 11, 24), role="Sentinel", team_id=1)
        p5 = models.Player(player_id=105, gamer_tag="f0rsakeN", name="Jason Susanto", dob=date(2004, 3, 25), role="Flex", team_id=3)
        p6 = models.Player(player_id=106, gamer_tag="something", name="Ilya Petrov", dob=date(2002, 2, 11), role="Duelist", team_id=3)
        db.add_all([p1, p2, p3, p4, p5, p6])

        print("Seeding Tournaments...")
        t1 = models.Tournament(tourn_id=1, name="VCT Champions 2026", start_date=date(2026, 8, 1), prize_pool=2250000.00, game_id=1)
        t2 = models.Tournament(tourn_id=2, name="Worlds 2026", start_date=date(2026, 10, 10), prize_pool=5000000.00, game_id=2)
        db.add_all([t1, t2])
        db.commit()

        print("Seeding Matches & Results...")
        m1 = models.Match(match_id=1, match_date=date(2026, 8, 10), round_name="Grand Finals", tourn_id=1)
        db.add(m1)
        db.commit()

        mt1 = models.MatchTeam(match_id=1, team_id=1, score=13, side_label="Attackers", win_flag=True)
        mt2 = models.MatchTeam(match_id=1, team_id=2, score=11, side_label="Defenders", win_flag=False)
        db.add_all([mt1, mt2])

        print("Seeding Stats...")
        ps1 = models.PlayerStats(player_id=101, match_id=1, kills=25, deaths=12, assists=5, damage=4500, headshots=12, mvp_count=1)
        ps2 = models.PlayerStats(player_id=102, match_id=1, kills=18, deaths=15, assists=8, damage=3200, headshots=8, mvp_count=0)
        db.add_all([ps1, ps2])

        db.commit()
        print("DATABASE SEEDED SUCCESSFULLY!")

    except Exception as e:
        print(f"Error during seeding: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_data()
