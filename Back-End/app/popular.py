import asyncio
from datetime import date
from sqlalchemy.ext.asyncio import AsyncSession
from core.database import Session
from core.security import CRIPTO
from models.funcionario_model import FuncionarioModel
from models.aluno_model import AlunoModel
from models.plano_model import PlanosModel
from models.mensalidade_model import MensalidadeModel
from models.academia_model import AcademiaModel, EnderecoAcademiaModel
from models.equipamentos_manutencao_model import EquipamentoModel
from dateutil.relativedelta import relativedelta

vencimento = date.today() + relativedelta(months=1)

async def popular():
    async with Session() as session:
        async with session.begin():

            aluno1 = AlunoModel(
                nome="Roberto Moreira da Silva",
                cpf="482.931.057-13",
                email="robemorrr@gmail.com",
                idade=39,
                ja_treinou= True
            )
            session.add(aluno1)
            await session.flush()

            aluno2 = AlunoModel(
                nome="Mariana Souza Oliveira",
                cpf="715.402.398-45",
                email="mari.souza@outlook.com",
                idade=27,
                ja_treinou=False
            )
            session.add(aluno2)
            await session.flush()

            aluno3 = AlunoModel(
                nome="Carlos Eduardo Santos",
                cpf="153.902.484-21",
                email="cadu.santos@gmail.com",
                idade=34,
                ja_treinou=True
            )
            session.add(aluno3)
            await session.flush()

            aluno4 = AlunoModel(
                nome="Beatriz Ferreira Lima",
                cpf="829.103.572-04",
                email="bia.lima@hotmail.com",
                idade=21,
                ja_treinou=False
            )
            session.add(aluno4)
            await session.flush()

            aluno5 = AlunoModel(
                nome="Ricardo Alves Pereira",
                cpf="304.918.273-55",
                email="ric.alves@yahoo.com",
                idade=45,
                ja_treinou=True
            )
            session.add(aluno5)
            await session.flush()

            aluno6 = AlunoModel(
                nome="Fernanda Costa Ribeiro",
                cpf="612.345.987-10",
                email="fecosta.rib@gmail.com",
                idade=29,
                ja_treinou=True
            )
            session.add(aluno6)
            await session.flush()

            aluno7 = AlunoModel(
                nome="Gustavo Henrique Mendes",
                cpf="205.819.374-68",
                email="guga.mendes@uol.com.br",
                idade=31,
                ja_treinou=False
            )
            session.add(aluno7)
            await session.flush()

            aluno8 = AlunoModel(
                nome="Juliana Paes Gomes",
                cpf="918.273.645-09",
                email="jupaes.fitness@gmail.com",
                idade=38,
                ja_treinou=True
            )
            session.add(aluno8)
            await session.flush()

            aluno9 = AlunoModel(
                nome="Lucas Taveira Rocha",
                cpf="445.566.778-90",
                email="lucas.taveira@icloud.com",
                idade=24,
                ja_treinou=False
            )
            session.add(aluno9)
            await session.flush()

            aluno10 = AlunoModel(
                nome="Patrícia Heloísa Melo",
                cpf="112.223.334-45",
                email="patty.melo@gmail.com",
                idade=42,
                ja_treinou=True
            )
            session.add(aluno10)
            await session.flush()

            aluno11 = AlunoModel(
                nome="André Luiz Barbosa",
                cpf="556.667.778-89",
                email="andre.luiz@empresa.com.br",
                idade=50,
                ja_treinou=False
            )
            session.add(aluno11)
            await session.flush()

            aluno12 = AlunoModel(
                nome="Camila Vitoria Neves",
                cpf="334.445.556-67",
                email="camila.vitoria@gmail.com",
                idade=19,
                ja_treinou=False
            )
            session.add(aluno12)
            await session.flush()

            aluno13 = AlunoModel(
                nome="Thiago Fragoso Neto",
                cpf="889.990.001-12",
                email="thiago.fn@bol.com.br",
                idade=33,
                ja_treinou=True
            )
            session.add(aluno13)
            await session.flush()

            aluno14 = AlunoModel(
                nome="Vanessa Cristina Dias",
                cpf="223.334.445-56",
                email="van.cristina@outlook.com",
                idade=26,
                ja_treinou=True
            )
            session.add(aluno14)
            await session.flush()

            aluno15 = AlunoModel(
                nome="Marcos Paulo Viegas",
                cpf="778.889.990-01",
                email="mp.viegas@gmail.com",
                idade=40,
                ja_treinou=False
            )
            session.add(aluno15)
            await session.flush()

            aluno16 = AlunoModel(
                nome="Letícia Maria Fagundes",
                cpf="667.778.889-90",
                email="le.fagundes@terra.com.br",
                idade=23,
                ja_treinou=True
            )
            session.add(aluno16)
            await session.flush()

            aluno17 = AlunoModel(
                nome="Daniel Amaral Lopes",
                cpf="123.456.789-01",
                email="daniel.lopes@gmail.com",
                idade=35,
                ja_treinou=False
            )
            session.add(aluno17)
            await session.flush()

            aluno18 = AlunoModel(
                nome="Sônia Regina Duarte",
                cpf="990.001.112-23",
                email="sonia.reg@gmail.com",
                idade=55,
                ja_treinou=True
            )
            session.add(aluno18)
            await session.flush()

            aluno19 = AlunoModel(
                nome="Felipe Jorge Antunes",
                cpf="554.443.332-21",
                email="felipe.ant@hotmail.com",
                idade=28,
                ja_treinou=True
            )
            session.add(aluno19)
            await session.flush()

            aluno20 = AlunoModel(
                nome="Renata Silveira Campos",
                cpf="887.776.665-54",
                email="renata.campos@gmail.com",
                idade=32,
                ja_treinou=False
            )
            session.add(aluno20)
            await session.flush()


            mensalidade1 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno1.id,
                id_plano=1
            )
            session.add(mensalidade1)
            await session.flush()

            mensalidade2 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno2.id,
                id_plano=3
            )
            session.add(mensalidade2)
            await session.flush()

            mensalidade3 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno3.id,
                id_plano=1
            )
            session.add(mensalidade3)
            await session.flush()

            mensalidade4 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno4.id,
                id_plano=3
            )
            session.add(mensalidade4)
            await session.flush()

            mensalidade5 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno5.id,
                id_plano=1
            )
            session.add(mensalidade5)
            await session.flush()

            mensalidade6 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno6.id,
                id_plano=1
            )
            session.add(mensalidade6)
            await session.flush()

            mensalidade7 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno7.id,
                id_plano=2
            )
            session.add(mensalidade7)
            await session.flush()

            mensalidade8 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno8.id,
                id_plano=3
            )
            session.add(mensalidade8)
            await session.flush()

            mensalidade9 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno9.id,
                id_plano=3
            )
            session.add(mensalidade9)
            await session.flush()

            mensalidade10 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno10.id,
                id_plano=1
            )
            session.add(mensalidade10)
            await session.flush()

            mensalidade11 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno11.id,
                id_plano=1
            )
            session.add(mensalidade11)
            await session.flush()

            mensalidade12 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno12.id,
                id_plano=1
            )
            session.add(mensalidade12)
            await session.flush()

            mensalidade13 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno13.id,
                id_plano=1
            )
            session.add(mensalidade13)
            await session.flush()

            mensalidade14 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno14.id,
                id_plano=2
            )
            session.add(mensalidade14)
            await session.flush()

            mensalidade15 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno15.id,
                id_plano=2
            )
            session.add(mensalidade15)
            await session.flush()

            mensalidade16 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno16.id,
                id_plano=2
            )
            session.add(mensalidade16)
            await session.flush()

            mensalidade17 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno17.id,
                id_plano=2
            )
            session.add(mensalidade17)
            await session.flush()

            mensalidade18 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno18.id,
                id_plano=3
            )
            session.add(mensalidade18)
            await session.flush()

            mensalidade19 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno19.id,
                id_plano=1
            )
            session.add(mensalidade19)
            await session.flush()

            mensalidade20 = MensalidadeModel(
                data_pag=date.today(),
                data_ven=vencimento,
                id_aluno=aluno20.id,
                id_plano=3
            )
            session.add(mensalidade20)
            await session.flush()
            
            equipamento1 = EquipamentoModel(
                nome="Esteira Profissional X1",
                id_academia=1
            )
            session.add(equipamento1)
            await session.flush()

            equipamento2 = EquipamentoModel(
                nome="Esteira Profissional X1",
                id_academia=1
            )
            session.add(equipamento2)
            await session.flush()

            equipamento3 = EquipamentoModel(
                nome="Bicicleta Ergométrica Vertical",
                id_academia=1
            )
            session.add(equipamento3)
            await session.flush()

            equipamento4 = EquipamentoModel(
                nome="Bicicleta Ergométrica Horizontal",
                id_academia=1
            )
            session.add(equipamento4)
            await session.flush()

            equipamento5 = EquipamentoModel(
                nome="Elíptico Magnético E3",
                id_academia=1
            )
            session.add(equipamento5)
            await session.flush()

            equipamento6 = EquipamentoModel(
                nome="Máquina de Supino Articulado",
                id_academia=1
            )
            session.add(equipamento6)
            await session.flush()

            equipamento7 = EquipamentoModel(
                nome="Leg Press 45 Graus",
                id_academia=1
            )
            session.add(equipamento7)
            await session.flush()

            equipamento8 = EquipamentoModel(
                nome="Cadeira Extensora Hidráulica",
                id_academia=1
            )
            session.add(equipamento8)
            await session.flush()

            equipamento9 = EquipamentoModel(
                nome="Mesa Flexora Profissional",
                id_academia=1
            )
            session.add(equipamento9)
            await session.flush()

            equipamento10 = EquipamentoModel(
                nome="Crossover Industrial",
                id_academia=1
            )
            session.add(equipamento10)
            await session.flush()

            equipamento11 = EquipamentoModel(
                nome="Smith Machine (Barra Guiada)",
                id_academia=1
            )
            session.add(equipamento11)
            await session.flush()

            equipamento12 = EquipamentoModel(
                nome="Hack Squat",
                id_academia=1
            )
            session.add(equipamento12)
            await session.flush()

            equipamento13 = EquipamentoModel(
                nome="Puxador Alto (Lat Pulldown)",
                id_academia=1
            )
            session.add(equipamento13)
            await session.flush()

            equipamento14 = EquipamentoModel(
                nome="Remada Baixa Sentada",
                id_academia=1
            )
            session.add(equipamento14)
            await session.flush()

            equipamento15 = EquipamentoModel(
                nome="Desenvolvimento de Ombros (Shoulder Press)",
                id_academia=1
            )
            session.add(equipamento15)
            await session.flush()

            equipamento16 = EquipamentoModel(
                nome="Banco de Supino Reto",
                id_academia=1
            )
            session.add(equipamento16)
            await session.flush()

            equipamento17 = EquipamentoModel(
                nome="Banco de Supino Inclinado",
                id_academia=1
            )
            session.add(equipamento17)
            await session.flush()

            equipamento18 = EquipamentoModel(
                nome="Suporte de Halteres (Rack)",
                id_academia=1
            )
            session.add(equipamento18)
            await session.flush()

            equipamento19 = EquipamentoModel(
                nome="Estação de Abdominais",
                id_academia=1
            )
            session.add(equipamento19)
            await session.flush()

            equipamento20 = EquipamentoModel(
                nome="Peck Deck (Voador)",
                id_academia=1
            )
            session.add(equipamento20)
            await session.flush()

            await session.commit()
            print("Banco de dados alimentado!")

if __name__ == "__main__":
    asyncio.run(popular())