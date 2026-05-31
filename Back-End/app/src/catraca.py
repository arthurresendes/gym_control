import cv2
import os
import numpy as np

def carregar_fotos(tipo):
    pasta = f"imagemPessoal/{tipo}"
    fotos = []
    ids = []

    if not os.path.exists(pasta):
        return fotos, ids

    for arquivo in os.listdir(pasta):
        if arquivo.endswith(".jpg"):
            id_ = int(arquivo.replace(".jpg", ""))
            caminho = os.path.join(pasta, arquivo)
            img = cv2.imread(caminho, cv2.IMREAD_GRAYSCALE)
            if img is not None:
                fotos.append(cv2.resize(img, (200, 200)))
                ids.append(id_)

    return fotos, ids

def treinar():
    detector = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
    recognizer = cv2.face.LBPHFaceRecognizer_create()

    todas_fotos = []
    todos_ids = []
    mapa = {}
    contador = 0

    for tipo in ["aluno", "funcionario"]:
        fotos, ids = carregar_fotos(tipo)
        for foto, id_ in zip(fotos, ids):
            rostos = detector.detectMultiScale(foto, 1.1, 5)
            if len(rostos) > 0:
                x, y, w, h = rostos[0]
                rosto = cv2.resize(foto[y:y+h, x:x+w], (200, 200))
                todas_fotos.append(rosto)
                todos_ids.append(contador)
                mapa[contador] = (id_, tipo)
                contador += 1

    if not todas_fotos:
        print("Nenhuma foto encontrada nas pastas.")
        return None, None, None

    recognizer.train(todas_fotos, np.array(todos_ids))
    return recognizer, detector, mapa

def catraca():
    recognizer, detector, mapa = treinar()
    if recognizer is None:
        return

    print(f"Abrindo câmera...")
    cap = cv2.VideoCapture(0)

    acesso_liberado_timer = 0 

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        rostos = detector.detectMultiScale(gray, 1.1, 5)

        if len(rostos) == 0:
            cv2.putText(frame, "Aguardando...", (20, 40), cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 165, 0), 2)

        for (x, y, w, h) in rostos:
            rosto = cv2.resize(gray[y:y+h, x:x+w], (200, 200))
            label, confianca = recognizer.predict(rosto)

            if confianca < 80:
                cor = (0, 255, 0)
                cv2.rectangle(frame, (x, y), (x+w, y+h), cor, 2)
                acesso_liberado_timer = 30
            else:
                cor = (0, 0, 255)
                cv2.rectangle(frame, (x, y), (x+w, y+h), cor, 2)

        if acesso_liberado_timer > 0:
            cv2.rectangle(frame, (0, 0), (frame.shape[1], 60), (0, 255, 0), -1)
            cv2.putText(frame, "ACESSO LIBERADO", (20, 42), cv2.FONT_HERSHEY_SIMPLEX, 1.2, (255, 255, 255), 3)
            acesso_liberado_timer -= 1

        cv2.imshow("Catraca - Q para sair", frame)
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    cap.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    catraca()