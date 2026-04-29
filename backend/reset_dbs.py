import pymysql
import sys

def recreate_db():
    try:
        print("Connecting to MySQL to drop and recreate database...")
        conn = pymysql.connect(host='localhost', user='root', password='kaushik1')
        cursor = conn.cursor()
        print("Dropping `esports` database if it exists...")
        cursor.execute("DROP DATABASE IF EXISTS esports;")
        print("Dropping `esports_db` database if it exists...")
        cursor.execute("DROP DATABASE IF EXISTS esports_db;")
        print("Creating fresh `esports_db` database...")
        cursor.execute("CREATE DATABASE esports_db;")
        conn.commit()
        conn.close()
        print("Successfully wiped and recreated `esports_db`!")
    except Exception as e:
        print(f"Error resetting database: {e}")
        sys.exit(1)

recreate_db()
