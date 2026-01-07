// src/application/use_cases/AuthenticateUser.js
import bcrypt from 'bcryptjs';

class AuthenticateUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async execute(username, password) {
        const user = await this.userRepository.findByUsername(username);
        if (!user) {
            throw new Error('Authentication failed');
        }

        const isMatch = await this.userRepository.comparePassword(username, password);

        if (!isMatch) {
            throw new Error('Authentication failed');
        }

        return user;
    }
    async register(username, password) {
        const existingUser = await this.userRepository.findByUsername(username);
        if (existingUser) {
            throw new Error('User already exists');
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await this.userRepository.save({ username, password: hashedPassword });
        return newUser;
    }
}

export default AuthenticateUser;
