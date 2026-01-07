// src/infrastructure/database/repositories/MongoMessageRepository.js
import IMessageRepository from '../../../application/repositories/IMessageRepository.js';
import MessageModel from '../models/Message.js';
import Message from '../../../domain/entities/Message.js';
import User from '../../../domain/entities/User.js';

class MongoMessageRepository extends IMessageRepository {
    async save(message) {
        const messageModel = new MessageModel({
            content: message.content,
            user: message.user.id,
            room: message.room,
        });
        await messageModel.save();
        await messageModel.populate('user');
        
        const userEntity = new User(messageModel.user.id, messageModel.user.username);
        return new Message(messageModel.id, messageModel.content, userEntity, messageModel.room, messageModel.createdAt);
    }

    async findByRoom(roomId) {
        const messages = await MessageModel.find({ room: roomId }).populate('user').sort({ createdAt: 1 });
        return messages.map(msg => {
            const userEntity = new User(msg.user.id, msg.user.username);
            return new Message(msg.id, msg.content, userEntity, msg.room, msg.createdAt);
        });
    }
}

export default MongoMessageRepository;
