// src/domain/RoomManager.js

/**
 * Gestor simple para la lógica de negocio de las salas de chat.
 * Mantiene un registro de qué usuarios están en qué salas.
 * En una aplicación real, esto podría ser más complejo y persistirse (ej. en Redis).
 */
class RoomManager {
    constructor() {
        this.rooms = new Map(); // Map<roomId, Set<socketId>>
    }

    joinRoom(socket, roomId) {
        socket.join(roomId);

        if (!this.rooms.has(roomId)) {
            this.rooms.set(roomId, new Set());
        }
        this.rooms.get(roomId).add(socket.id);
    }

    leaveRoom(socket, roomId) {
        socket.leave(roomId);
        
        if (this.rooms.has(roomId)) {
            this.rooms.get(roomId).delete(socket.id);
            if (this.rooms.get(roomId).size === 0) {
                this.rooms.delete(roomId);
            }
        }
    }

    getUsersInRoom(roomId) {
        return this.rooms.get(roomId) || new Set();
    }
}

// Exportamos una única instancia (Singleton)
export default new RoomManager();
