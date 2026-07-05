import sqlite3
import psycopg2

sqlite_conn = sqlite3.connect('gym_control.db')
pg_conn = psycopg2.connect('postgresql://gym_control_user:MUGCIgTttrf2tDLfVrj8zGguf4aX7nY6@dpg-d957s33tqb8s73eh6dlg-a.frankfurt-postgres.render.com/gym_control?sslmode=require')

sqlite_cur = sqlite_conn.cursor()
pg_cur = pg_conn.cursor()

sqlite_cur.execute("SELECT name FROM sqlite_master WHERE type='table'")
tabelas = [t[0] for t in sqlite_cur.fetchall()]
print(f'Tabelas encontradas: {tabelas}')

for tabela in tabelas:
    print(f'Migrando tabela: {tabela}')
    sqlite_cur.execute(f'SELECT * FROM {tabela}')
    rows = sqlite_cur.fetchall()
    if not rows:
        print(f'  Tabela {tabela} vazia, pulando')
        continue
    colunas = len(rows[0])
    placeholders = ','.join(['%s'] * colunas)
    for row in rows:
        try:
            pg_cur.execute(f'INSERT INTO {tabela} VALUES ({placeholders})', row)
        except Exception as e:
            print(f'  Erro na linha {row}: {e}')
            pg_conn.rollback()
            continue
    pg_conn.commit()
    print(f'  {len(rows)} registros inseridos')

sqlite_conn.close()
pg_conn.close()
print('Migracao concluida!')