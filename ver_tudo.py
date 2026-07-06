import psycopg2
conn = psycopg2.connect('postgresql://gym_control_user:MUGCIgTttrf2tDLfVrj8zGguf4aX7nY6@dpg-d957s33tqb8s73eh6dlg-a.frankfurt-postgres.render.com/gym_control?sslmode=require')
cur = conn.cursor()

cur.execute("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'")
tabelas = [t[0] for t in cur.fetchall()]
print('TABELAS:', tabelas)

for tabela in tabelas:
    cur.execute(f'SELECT COUNT(*) FROM {tabela}')
    count = cur.fetchone()[0]
    print(f'{tabela}: {count} registros')
    cur.execute(f'SELECT * FROM {tabela} LIMIT 3')
    rows = cur.fetchall()
    for row in rows:
        print(' ', row)

conn.close()
