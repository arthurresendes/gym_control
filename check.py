import psycopg2
conn = psycopg2.connect('postgresql://gym_control_user:MUGCIgTttrf2tDLfVrj8zGguf4aX7nY6@dpg-d957s33tqb8s73eh6dlg-a.frankfurt-postgres.render.com/gym_control?sslmode=require')
cur = conn.cursor()
cur.execute('SELECT id, cpf, email FROM aluno ORDER BY id')
for row in cur.fetchall():
    print(row)
conn.close()
