// src/application/repositories/IMessageRepository.js

/**
 * Interfaz para el repositorio de mensajes.
 * Define los métodos que cualquier implementación de repositorio de mensajes debe tener.
 */
class IMessageRepository {
    /**
     * Guarda un mensaje en la persistencia.
     * @param {Message} message - El objeto de mensaje a guardar.
     * @returns {Promise<Message>}
     */
    async save(message) {
        throw new Error('METHOD_NOT_IMPLEMENTED');
    }

    /**
     * Busca mensajes por sala.
     * @param {string} roomId
     * @returns {Promise<Message[]>}
     */
    async findByRoom(roomId) {
        throw new Error('METHOD_NOT_IMPLEMENTED');
    }
}

export default IMessageRepository;
