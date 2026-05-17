import sqlite3

conn = sqlite3.connect('gym_control.db')

aluno = conn.execute("SELECT id FROM aluno WHERE cpf = ? OR cpf = ?", ("407.564.738-29", "40756473829")).fetchone()

if aluno:
    id_aluno = aluno[0]
    conn.execute("DELETE FROM mensalidade WHERE id_aluno = ?", (id_aluno,))
    conn.execute("DELETE FROM aluno WHERE id = ?", (id_aluno,))
    conn.commit()
    print(f"Aluno id={id_aluno} deletado com sucesso!")
else:
    print("Aluno não encontrado.")

conn.close()