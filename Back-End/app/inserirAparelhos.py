import sqlite3

conn = sqlite3.connect('gym_control.db')
cursor = conn.cursor()
id_academia = 1
cursor.execute("INSERT INTO equipamento (nome, id_academia) VALUES (?,?) ", ("Leg-Press",id_academia))
conn.commit()
print(f"Equipamentos cadastrado")

conn.close()