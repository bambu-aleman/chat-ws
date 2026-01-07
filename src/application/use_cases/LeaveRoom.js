// src/application/use_cases/LeaveRoom.js
import RoomManager from '../../domain/RoomManager.js';

class LeaveRoom {
    execute(socket, roomId) {
        if (!socket || !roomId) {
            throw new Error('Socket and roomId are required.');
        }

        RoomManager.leaveRoom(socket, roomId);
        console.log(`Socket ${socket.id} left room ${roomId}`);

        // Notificar a otros en la sala
        socket.to(roomId).emit('user_left', { userId: socket.user.id, username: socket.user.username });
        
        return { status: 'success', message: `Left room ${roomId}` };
    }
}

export default LeaveRoom;
