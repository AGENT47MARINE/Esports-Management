import pymysql
try:
    conn = pymysql.connect(host='localhost', user='root', password='kaushik1')
    cursor = conn.cursor()
    cursor.execute('SHOW DATABASES;')
    databases = cursor.fetchall()
    print("Pre-existing databases found:")
    for db in databases:
        print(f"- {db[0]}")
    
    # Create esports_db if it doesn't exist
    cursor.execute('CREATE DATABASE IF NOT EXISTS esports_db;')
    print('\nSuccessfully verified/created esports_db!')
    conn.close()
except Exception as e:
    print(f'Failed: {e}')
