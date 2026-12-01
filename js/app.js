const map = L.map("map").setView([-15.8, -47.9], 4);

L.tileLayer(
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: "&copy; OpenStreetMap"
    }
).addTo(map);

let latUsuario = null;
let lonUsuario = null;

function haversine(lat1, lon1, lat2, lon2) {

    const R = 6371;

    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) ** 2;

    return 2 * R * Math.atan2(
        Math.sqrt(a),
        Math.sqrt(1 - a)
    );
}

navigator.geolocation.getCurrentPosition(

    function(position) {

        latUsuario = position.coords.latitude;
        lonUsuario = position.coords.longitude;

        document.getElementById("usuario").innerHTML =

            `📍 Latitude: ${latUsuario.toFixed(5)}
            <br>
            Longitude: ${lonUsuario.toFixed(5)}`;

        L.marker(
            [latUsuario, lonUsuario]
        )
        .addTo(map)
        .bindPopup("Minha posição");

        carregarEstacoes();

    },

    function(error) {

        console.error(error);

        document.getElementById("usuario").innerHTML =
            "Não foi possível obter a localização.";

    }

);

function carregarEstacoes() {

    fetch("data/estacoes.geojson")

    .then(response => response.json())

    .then(data => {

        let menorDistancia = Infinity;
        let estacaoMaisProxima = null;

        data.features.forEach(feature => {

            const lat =
                feature.geometry.coordinates[1];

            const lon =
                feature.geometry.coordinates[0];

            const distancia = haversine(
                latUsuario,
                lonUsuario,
                lat,
                lon
            );

            feature.properties.distancia =
                distancia;

            if (distancia < menorDistancia) {

                menorDistancia = distancia;
                estacaoMaisProxima = feature;

            }

        });

        document.getElementById("estacao").innerHTML =

            `
            🛰 Estação mais próxima

            <br><br>

            <b>
            ${estacaoMaisProxima.properties.mountpoint}
            </b>

            <br>

            ${estacaoMaisProxima.properties.nome}

            <br><br>

            📏 Distância:
            ${menorDistancia.toFixed(2)} km

            <br><br>

            🌎 Bases disponíveis:
            ${data.features.length}
            `;

        data.features.forEach(feature => {

            let cor = "#0066ff";

            if (
                feature.properties.mountpoint ===
                estacaoMaisProxima.properties.mountpoint
            ) {

                cor = "#00aa00";

            }

            const popup =

            `
            <b>
            ${feature.properties.mountpoint}
            </b>

            <br><br>

            Nome:
            ${feature.properties.nome}

            <br>

            Receptor:
            ${feature.properties.receptor}

            <br>

            Rede:
            ${feature.properties.rede}

            <br>

            Constelações:
            ${feature.properties.constelacoes}

            <br><br>

            Distância:
            ${feature.properties.distancia.toFixed(2)} km
            `;

            L.circleMarker(

                [
                    feature.geometry.coordinates[1],
                    feature.geometry.coordinates[0]
                ],

                {
                    radius: 6,
                    color: cor,
                    fillColor: cor,
                    fillOpacity: 0.8
                }

            )

            .addTo(map)

            .bindPopup(
                popup
            );

        });

    })

    .catch(error => {

        console.error(error);

    });

}