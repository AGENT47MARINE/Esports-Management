import pymysql

try:
    conn = pymysql.connect(host='localhost', user='root', password='kaushik1', database='esports_db')
    cursor = conn.cursor()
    
    # Use backticks for reserved keywords like 'match'
    tables = ['game', 'tournament', '`team`', '`player`', '`match`', 'match_team', 'player_stats', 'users']
    
    print("Database Contents (Verified Row Counts):")
    for table in tables:
        cursor.execute(f"SELECT COUNT(*) FROM {table}")
        count = cursor.fetchone()[0]
        print(f"- Table {table}: {count} rows")
        
    conn.close()
except Exception as e:
    print(f"Error checking database: {e}")
