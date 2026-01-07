// src/application/repositories/IUserRepository.js

/**
 * Interfaz para el repositorio de usuarios.
 */
class IUserRepository {
    /**
     * Guarda un nuevo usuario.
     * @param {User} user
     * @returns {Promise<User>}
     */
    async save(user) {
        throw new Error('METHOD_NOT_IMPLEMENTED');
    }

    /**
     * Busca un usuario por su ID.
     * @param {string} id
     * @returns {Promise<User|null>}
     */
    async findById(id) {
        throw new Error('METHOD_NOT_IMPLEMENTED');
    }

    /**
     * Busca un usuario por su nombre de usuario.
     * @param {string} username
     * @returns {Promise<User|null>}
     */
    async findByUsername(username) {
        throw new Error('METHOD_NOT_IMPLEMENTED');
    }
}

export default IUserRepository;
