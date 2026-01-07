// src/application/use_cases/JoinRoom.js
import RoomManager from '../../domain/RoomManager.js';

class JoinRoom {
    execute(socket, roomId) {
        if (!socket || !roomId) {
            throw new Error('Socket and roomId are required.');
        }
        
        RoomManager.joinRoom(socket, roomId);
        console.log(`Socket ${socket.id} joined room ${roomId}`);

        socket.to(roomId).emit('user_joined', { userId: socket.user.id, username: socket.user.username });

        return { status: 'success', message: `Joined room ${roomId}` };
    }
}

export default JoinRoom;
