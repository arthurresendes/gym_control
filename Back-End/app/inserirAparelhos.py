import sqlite3

conn = sqlite3.connect('gym_control.db')
cursor = conn.cursor()
id_academia = 1
novos_equipamentos = [
    ("Cadeira Flexora (Sentada)",),
    ("Cadeira Abdutora",),
    ("Cadeira Adutora",),
    ("Máquina de Elevação Pélvica (Hip Thrust)",),
    ("Máquina de Panturrilha Sentado (Solear)",),
    ("Gaiola de Agachamento Livre (Squat Rack)",),
    ("Remada Articulada Convergente",),
    ("Banco Scott (Preacher Bench)",),
    ("Máquina de Tríceps Dip",),
    ("Graviton (Pull-up / Dip Assist)",),
    ("Crucifixo Inverso Articulado",),
    ("Máquina de Supino Declinado Articulado",),
    ("Máquina de Elevação Lateral",),
    ("Banco Romano (Extensão Lombar 45°)",),
    ("Máquina de Abdominal Crunch Articulado",)
]

def adicionar_novos(lista_equipamentos):
    dados = [(item[0], id_academia) for item in lista_equipamentos]
    
    cursor.executemany("INSERT INTO equipamento (nome, id_academia) VALUES (?,?)", dados)

adicionar_novos(novos_equipamentos)
conn.commit()

print(f"{len(novos_equipamentos)} novos equipamentos estratégicos adicionados com sucesso!")
conn.close()