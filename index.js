import express from 'express';
import http from "http"
import { matchRouter } from './src/routes/matches.js';
import { attachWebSocketServer } from './src/ws/server.js';
import { securityMiddleware } from './src/arcjet.js';
import { commentaryRouter } from './src/routes/commentary.js';


const PORT = Number(process.env.PORT || 8000);
const HOST = process.env.HOST || "0.0.0.0"

const app = express();
const server = http.createServer(app)

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello from the server!');
});

app.use(securityMiddleware())

app.use("/matches", matchRouter)
app.use("/matches/:id/commentary", commentaryRouter)

const {broadcastMatchCreated, broadcastCommentary} = attachWebSocketServer(server)
app.locals.broadcastMatchCreated = broadcastMatchCreated
app.locals.broadcastCommentary = broadcastCommentary
server.listen(PORT, HOST, () => {

  const baseUrl = HOST === '0.0.0.0' ? `http://localhost:${PORT}` : `http://${HOST}:${PORT}`

  console.log(`Server is listening on ${baseUrl}`);
  console.log(`WebSocket server is running on ${baseUrl.replace("http", "ws")}/ws`)
});