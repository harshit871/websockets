import { WebSocketServer, WebSocket } from "ws";

// WebSocket States
// 0 => Connecting
// 1 => Open (The only state where you can safely .send()), Same as Websocket.OPEN
// 2 => Closing
// 3 => Closed

const wss = new WebSocketServer({ port: 8080 }); // Ye line WebSocket server create karti hai jo port 8080 par incoming WebSocket connections listen karega.

// Connection Event - Will fire when 101 handshake is verified for each new client connection
wss.on("connection", (socket, request) => {
    console.log("New Client Connected");

    // socket contains info about individual client and also method like => socket.send(), socket.on("message"), socket.on("close")
    // request contains headers of the HTTP request => cookies, IP Address and more

    const ip = request.socket.remoteAddress;

    socket.on("message", (rawData) => { // message is the message received from the client
        const message = rawData.toString(); // rawData is received as Buffer
        console.log({ rawData });

        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(`Server Broadcast: ${message}`);
            }
        })
    });

    socket.on("error", (err) => {
        console.error(`Error: ${err.message}: ${ip}`);
    })

    socket.on("close", () => {
        console.log("Client Disconnected")
    })
})

console.log(`WebSocket Server is live on ws://localhost:8080`)