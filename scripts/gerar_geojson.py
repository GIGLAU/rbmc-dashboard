import json
import socket
import os
from datetime import datetime

HOST = "170.84.40.52"
PORT = 2101

historico_path = "data/historico.json"

# ==========================
# Carrega histórico existente
# ==========================

if os.path.exists(historico_path):

    with open(
        historico_path,
        "r",
        encoding="utf-8"
    ) as f:

        historico = json.load(f)

else:

    historico = {

        "ultima_atualizacao": "",
        "estacoes": {},
        "eventos": []

    }

# ==========================
# Consulta Source Table
# ==========================

requisicao = (
    "GET / HTTP/1.0\r\n"
    "User-Agent: NTRIP RBMC\r\n"
    "\r\n"
)

print("Conectando ao servidor do IBGE...")

s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)

s.settimeout(30)

s.connect((HOST, PORT))

s.send(requisicao.encode())

dados = b""

while True:

    bloco = s.recv(4096)

    if not bloco:
        break

    dados += bloco

s.close()

texto = dados.decode(
    errors="ignore"
)

# ==========================
# Processa estações
# ==========================

features = []

for linha in texto.splitlines():

    linha = linha.strip()

    if not linha.startswith("STR;"):
        continue

    campos = linha.split(";")

    if len(campos) < 19:
        continue

    try:

        mountpoint = campos[1]
        nome = campos[2]
        formato = campos[3]
        mensagens = campos[4]
        constelacoes = campos[6]
        rede = campos[7]
        pais = campos[8]

        latitude = float(campos[9])
        longitude = float(campos[10])

        receptor = campos[13]

        eventos_offline = 0
        ultima_queda = None

        for evento in historico["eventos"]:

            if evento["mountpoint"] != mountpoint:
                continue

            if evento["tipo"] == "OFFLINE":

                eventos_offline += 1
                ultima_queda = evento["data"]

        feature = {

            "type": "Feature",

            "properties": {

                "mountpoint": mountpoint,
                "nome": nome,
                "formato": formato,
                "mensagens": mensagens,
                "constelacoes": constelacoes,

                "ultima_queda": ultima_queda,
                "eventos_offline": eventos_offline,

                "rede": rede,
                "pais": pais,
                "receptor": receptor

            },

            "geometry": {

                "type": "Point",

                "coordinates": [

                    longitude,
                    latitude

                ]

            }

        }

        features.append(feature)

    except Exception as erro:

        print(
            f"Erro ao processar estação: {erro}"
        )

# ==========================
# Atualiza histórico
# ==========================

agora = datetime.now().isoformat()

mountpoints_atuais = {

    feature["properties"]["mountpoint"]

    for feature in features

}

mountpoints_anteriores = set(

    historico["estacoes"].keys()

)

offline = (

    mountpoints_anteriores

    -

    mountpoints_atuais

)

for mountpoint in offline:

    historico["eventos"].append(

        {

            "tipo": "OFFLINE",

            "mountpoint": mountpoint,

            "data": agora

        }

    )

online = (

    mountpoints_atuais

    -

    mountpoints_anteriores

)

for mountpoint in online:

    historico["eventos"].append(

        {

            "tipo": "ONLINE",

            "mountpoint": mountpoint,

            "data": agora

        }

    )

historico["ultima_atualizacao"] = agora

historico["estacoes"] = {

    mp: agora

    for mp in mountpoints_atuais

}

# ==========================
# Salva GeoJSON
# ==========================

geojson = {

    "type": "FeatureCollection",

    "features": features

}