const https = require('https');
const fs = require('fs');
const WebSocket = require('ws');

const options = {
    key: fs.readFileSync('key.pem'),
    cert: fs.readFileSync('cert.pem')
};

const server = https.createServer(options, (req, res) => {
    res.writeHead(200);
    res.end("Servidor WSS funcionando 🚀");
});

const wss = new WebSocket.Server({ server });

wss.on('connection', (socket) => {
    console.log("Cliente conectado");
});

server.listen(8081, () => {
    console.log("🚀 Servidor HTTPS + WSS en https://localhost:8081");
});

// Función para generar datos aleatorios
const generarDatos = () => {
    const nombres = ["Sensor_Alfa", "Sensor_Beta", "Sensor_Gamma", "Sensor_Delta"];
    return JSON.stringify({
        id: Math.floor(Math.random() * 1000),
        nombre: nombres[Math.floor(Math.random() * nombres.length)],
        temperatura: (Math.random() * (40 - 20) + 20).toFixed(2) + "°C"
    });
};

wss.on('connection', (socket) => {
    console.log("✅ Nuevo cliente conectado");

    const intervalo = setInterval(() => {
        if (socket.readyState === WebSocket.OPEN) {
            socket.send(generarDatos());
        }
    }, 2000);

    socket.on('close', () => {
        console.log("❌ Cliente desconectado");
        clearInterval(intervalo);
    });
});