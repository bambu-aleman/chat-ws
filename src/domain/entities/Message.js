// src/domain/entities/Message.js
class Message {
    constructor(id, content, user, room, createdAt = new Date()) {
        this.id = id;
        this.content = content;
        this.user = user;
        this.room = room;
        this.createdAt = createdAt;
    }
}

export default Message;
