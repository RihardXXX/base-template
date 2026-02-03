import express from 'express';
import http from 'http';
import cors from 'cors';
import { Server } from 'socket.io';

const app = express();
const port = Number(process.env.PORT || 3001);
const socketPath = process.env.SOCKET_IO_PATH || '/socket.io';
const corsOrigin = process.env.CORS_ORIGIN || '*';

app.use(cors({ origin: corsOrigin }));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'backend' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'backend', api: true });
});

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from backend' });
});

const server = http.createServer(app);

const io = new Server(server, {
  path: socketPath,
  cors: { origin: corsOrigin },
});

io.on('connection', (socket) => {
  socket.emit('hello', { ok: true, message: 'Hello from socket.io' });
});

server.listen(port, '0.0.0.0', () => {
  console.log(`[backend] listening on :${port}`);
});
