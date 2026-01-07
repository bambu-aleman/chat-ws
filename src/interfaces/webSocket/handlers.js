// src/interfaces/webSocket/handlers.js

/**
 * Registra los manejadores de eventos de Socket.IO para un cliente conectado.
 * @param {SocketIO.Server} io - La instancia del servidor de Socket.IO.
 * @param {SocketIO.Socket} socket - El socket del cliente.
 * @param {object} useCases - Los casos de uso de la aplicación.
 */
const registerHandlers = (io, socket, useCases) => {
    const { sendMessageUseCase, joinRoomUseCase, leaveRoomUseCase } = useCases;

    // Unirse a una sala
    socket.on('join_room', (data) => {
        try {
            const { roomId } = data;
            const result = joinRoomUseCase.execute(socket, roomId);
            socket.emit('joined_room', { ...result, roomId });
        } catch (error) {
            socket.emit('error', { message: error.message });
        }
    });

    // Enviar un mensaje
    socket.on('send_message', async (data) => {
        try {
            const { content, roomId } = data;
            const message = await sendMessageUseCase.execute({
                content,
                userId: socket.user.id,
                room: roomId,
            });

            // Enviar el mensaje a todos en la sala, incluido el emisor
            io.to(roomId).emit('new_message', {
                id: message.id,
                content: message.content,
                room: message.room,
                createdAt: message.createdAt,
                user: {
                    id: message.user.id,
                    username: message.user.username,
                }
            });
        } catch (error) {
            socket.emit('error', { message: error.message });
        }
    });
    
    // Desconexión
    socket.on('disconnect', () => {
        console.log(`Client disconnected: ${socket.id}`);
        // Aquí puedes implementar la lógica para sacar al usuario de todas las salas en las que estaba
        // Por simplicidad, lo omitimos, pero RoomManager podría extenderse para manejar esto.
    });
};

export default registerHandlers;
