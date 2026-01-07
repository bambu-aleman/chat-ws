// src/interfaces/webSocket/middleware/auth.js
import jwt from 'jsonwebtoken';
import config from '../../../config/index.js';

/**
 * Middleware de autenticación para Socket.IO.
 * Verifica el token JWT proporcionado en la conexión inicial.
 */
const webSocketAuthMiddleware = (socket, next) => {
    // El token puede venir en el handshake de varias formas.
    // Aquí, asumimos que viene en `socket.handshake.auth.token`.
    const token = socket.handshake.auth.token;

    if (!token) {
        return next(new Error('Authentication error: Token not provided.'));
    }

    jwt.verify(token, config.jwt.secret, (err, decoded) => {
        if (err) {
            return next(new Error('Authentication error: Invalid token.'));
        }
        // Adjuntar la información del usuario al objeto del socket
        // para que esté disponible en los manejadores de eventos.
        socket.user = { id: decoded.id, username: decoded.username };
        next();
    });
};

export default webSocketAuthMiddleware;
