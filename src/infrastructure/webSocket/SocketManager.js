// src/infrastructure/webSocket/SocketManager.js
import { Server } from 'socket.io';
import webSocketAuthMiddleware from '../../interfaces/webSocket/middleware/auth.js';
import registerHandlers from '../../interfaces/webSocket/handlers.js';

/**
 * Gestiona la configuración y eventos del servidor de Socket.IO.
 */
class SocketManager {
    constructor(httpServer, useCases) {
        if (!httpServer) {
            throw new Error('HTTP server is required for SocketManager.');
        }
        this.io = new Server(httpServer, {
            cors: {
                origin: "*", // En producción, sé más restrictivo
                methods: ["GET", "POST"]
            }
        });
        this.useCases = useCases;
    }

    initialize() {
        // Usar middleware para la autenticación de sockets
        this.io.use(webSocketAuthMiddleware);
        
        this.io.on('connection', (socket) => {
            console.log(`Client connected: ${socket.id} (User: ${socket.user.username})`);

            // Registrar los manejadores de eventos para este socket
            registerHandlers(this.io, socket, this.useCases);
        });
    }
}

export default SocketManager;
