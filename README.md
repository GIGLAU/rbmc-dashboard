 # 📡 Monitor RBMC-IP / NTRIP IBGE

Aplicação web desenvolvida para agilizar a escolha da base NTRIP  nos trabalhos de campo em topografia e geodésia, transformando a sourcetable bruta do caster NTRIP do IBGE (`gps-ntrip.ibge.gov.br:2101`) em um mapa interativo, leve e fácil de consultar.

## 🎯 O Problema e a Solução

Para conectar um receptor GNSS em campo à Rede Brasileira de Monitoramento Contínuo em Tempo Real (RBMC-IP), normalmente é necessário consultar a sourcetable diretamente no servidor do IBGE (`http://170.84.40`), que retorna os dados em texto puro e dificulta a busca rápida.

Este aplicativo resolve esse gargalo oferecendo:
* **Mapa Interativo:** Visualização geográfica de todas as bases ativas em tempo real.
* **Cálculo de Distância:** Identificação imediata da linha de base (distância entre a posição do usuário em campo e as estações disponíveis).
* **Detalhes Técnicos da Base:** Exibição clara do *mountpoint* (ex.: `POLI0`, `BRAZ0`), constelações rastreadas (`GPS`, `GLONASS`, `Galileo`, `BeiDou`, `SBAS`), versão do protocolo (`RTCM 3.0`, `3.2` ou `3.3`) e modelo do receptor (Trimble, Leica, Septentrio).
* **Atualização Periódica:** Sincronização automática com os dados do IBGE realizada 4 vezes ao dia.

## 🚀 Funcionalidades e Roadmap

- [x] Coleta e tratamento da sourcetable NTRIP (`STR` records) da rede RBMC-IP via Python
- [x] Plotagem das estações ativas em mapa interativo com Leaflet.js
- [x] Exibição de constelações ativas, mensagens RTCM e equipamentos por estação
- [x] Cálculo de distância entre a posição do usuário e as bases
- [ ] **Histórico de Disponibilidade (Offline Log):** Registro de quedas e tempo contínuo online das estações — *informação essencial para planejar levantamentos que exigem horas ininterruptas de rastreio para o ajustamento da medida.*

## 🛠️ Tecnologias Utilizadas

* **Backend / Processamento:** Python
* **Frontend:** HTML5, CSS3 e JavaScript (Vanilla)
* **Mapas:** [Leaflet.js](https://leafletjs.com) *(única biblioteca de terceiros utilizada no projeto, responsável pela renderização e manipulação do mapa interativo)*
* **Fonte de Dados:** Caster NTRIP IBGE (`gps-ntrip.ibge.gov.br` / Porta `2101`)

## 💻 Como Executar Localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd SEU-REPOSITORIO
   ```
3. *(Opcional)* Crie e ative um ambiente virtual Python:
   ```bash
   python -m venv venv
   # No Linux/macOS:
   source venv/bin/activate
   # No Windows:
   venv\Scripts\activate
   ```
4. Instale as dependências (caso utilize bibliotecas externas no Python):
   ```bash
   pip install -r requirements.txt
   ```
5. Execute o script principal e abra a interface no navegador:
   ```bash
   python app.py
   ```

---

## ✍️ Autor

  <tr>
    <td align="center">
      <a href="https://github.com/GIGLAU">
        <sub><b>GIGLAU</b></sub><br></br>
      </a>
    </td>
    <td>
      💻 <a href="https://github.com/GIGLAU/rbmc-dashboard">Repositório do projeto</a>
    </td>
  </tr>

