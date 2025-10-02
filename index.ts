import http from 'http';
import dotenv from 'dotenv';
dotenv.config();
import app from './app';
import { sequelize } from './src/config/database';
import { Server as IOServer } from 'socket.io';

const PORT = Number(process.env.PORT || 4000);

const server = http.createServer(app);

const io = new IOServer(server, {
  cors: { origin: '*', methods: ['GET', 'POST', 'PUT', 'DELETE'] }
});

app.set('io', io);

io.on('connection', (socket) => {
  console.log('Socket connected', socket.id);
  socket.on('join', (room) => {
    socket.join(room);
  });
  socket.on('disconnect', () => {
    console.log('Socket disconnected', socket.id);
  });
});

(async () => {
  try {
    // В продакшне нужно использовать миграции
    await sequelize.sync({ alter: true });
    server.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
})();
