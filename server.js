// Carga las variables de entorno
import 'dotenv/config.js';

import { createServer } from 'http';
import express from 'express';
import cors from 'cors';

import config from './src/config/index.js';
import connectDB from './src/infrastructure/database/connect.js';
import SocketManager from './src/infrastructure/webSocket/SocketManager.js';
import authRouter from './src/interfaces/http/routes/auth.js';

// Casos de uso
import AuthenticateUser from './src/application/use_cases/AuthenticateUser.js';
import SendMessage from './src/application/use_cases/SendMessage.js';
import JoinRoom from './src/application/use_cases/JoinRoom.js';
import LeaveRoom from './src/application/use_cases/LeaveRoom.js';

// Repositorios
import MongoUserRepository from './src/infrastructure/database/repositories/MongoUserRepository.js';
import MongoMessageRepository from './src/infrastructure/database/repositories/MongoMessageRepository.js';

const main = async () => {
    // Conectar a la base de datos
    await connectDB();

    // Crear instancias de las dependencias (Inyección de Dependencias manual)
    const userRepository = new MongoUserRepository();
    const messageRepository = new MongoMessageRepository();

    const authenticateUserUseCase = new AuthenticateUser(userRepository);
    const sendMessageUseCase = new SendMessage(messageRepository, userRepository);
    const joinRoomUseCase = new JoinRoom();
    const leaveRoomUseCase = new LeaveRoom();

    const app = express();
    const httpServer = createServer(app);

    // Middleware de Express
    app.use(cors()); // Add this line to enable CORS
    app.use(express.json());

    // Rutas HTTP
    app.use('/api/auth', authRouter(authenticateUserUseCase));

    // Inicializar el gestor de Sockets
    const socketManager = new SocketManager(httpServer, {
        sendMessageUseCase,
        joinRoomUseCase,
        leaveRoomUseCase,
    });
    
    socketManager.initialize();

    httpServer.listen(config.port, () => {
        console.log(`🚀 Server running on port ${config.port}`);
        console.log(`🔌 Socket.IO initialized.`);
    });
};

main().catch(err => {
    console.error('💥 Failed to start server:', err);
    process.exit(1);
});
