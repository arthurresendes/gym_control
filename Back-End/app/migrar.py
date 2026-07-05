import sqlite3
import psycopg2

PG_URL = 'postgresql://gym_control_user:MUGCIgTttrf2tDLfVrj8zGguf4aX7nY6@dpg-d957s33tqb8s73eh6dlg-a.frankfurt-postgres.render.com/gym_control?sslmode=require'

sqlite_conn = sqlite3.connect('gym_control.db')
pg_conn = psycopg2.connect(PG_URL)
sqlite_cur = sqlite_conn.cursor()
pg_cur = pg_conn.cursor()

print("Limpando banco...")
pg_cur.execute("TRUNCATE TABLE manutencao, mensalidade, equipamento, academia, endereco_academia, aluno, planos, funcionario RESTART IDENTITY CASCADE")
pg_conn.commit()
print("Banco limpo!")

# Ordem correta respeitando foreign keys
ordem_tabelas = [
    'funcionario',
    'endereco_academia',
    'academia',
    'planos',
    'aluno',
    'mensalidade',
    'equipamento',
    'manutencao',
]

tabelas_bool = {
    'aluno': [5]  # índice da coluna ja_treinou
}

for tabela in ordem_tabelas:
    print(f'Migrando: {tabela}')
    sqlite_cur.execute(f'SELECT * FROM {tabela}')
    rows = sqlite_cur.fetchall()
    if not rows:
        print(f'  Vazia, pulando')
        continue

    colunas_bool = tabelas_bool.get(tabela, [])
    placeholders = ','.join(['%s'] * len(rows[0]))
    inseridos = 0

    for row in rows:
        row = list(row)
        for i in colunas_bool:
            if row[i] is not None:
                row[i] = bool(row[i])
        try:
            pg_cur.execute(f'INSERT INTO {tabela} VALUES ({placeholders})', row)
            pg_conn.commit()
            inseridos += 1
        except Exception as e:
            print(f'  Erro na linha {row}: {e}')
            pg_conn.rollback()

    print(f'  {inseridos} registros inseridos')

sqlite_conn.close()
pg_conn.close()
print('Concluido!')