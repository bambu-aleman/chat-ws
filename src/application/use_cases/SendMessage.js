// src/application/use_cases/SendMessage.js
import Message from '../../domain/entities/Message.js';

class SendMessage {
    constructor(messageRepository, userRepository) {
        this.messageRepository = messageRepository;
        this.userRepository = userRepository;
    }

    async execute({ content, userId, room }) {
        if (!content || !userId || !room) {
            throw new Error('Content, userId, and room are required.');
        }

        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new Error('User not found.');
        }

        // Creamos una entidad de dominio
        const message = new Message(null, content, user, room);

        // La guardamos usando el repositorio
        const savedMessage = await this.messageRepository.save(message);

        return savedMessage;
    }
}

export default SendMessage;
