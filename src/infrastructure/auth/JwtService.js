// src/infrastructure/auth/JwtService.js
import jwt from 'jsonwebtoken';
import config from '../../config/index.js';

class JwtService {
    generateToken(payload) {
        return jwt.sign(payload, config.jwt.secret, {
            expiresIn: config.jwt.expiresIn,
        });
    }

    verifyToken(token) {
        try {
            return jwt.verify(token, config.jwt.secret);
        } catch (error) {
            return null;
        }
    }
}

export default JwtService;
