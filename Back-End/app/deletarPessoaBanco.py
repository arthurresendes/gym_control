import sqlite3

conn = sqlite3.connect('gym_control.db')

conn.execute("DELETE FROM mensalidade WHERE id_aluno = ?", (30,))
conn.execute("DELETE FROM aluno WHERE id = ?", (30,))
conn.commit()
print(f"Aluno id={30} deletado com sucesso!")

conn.close()