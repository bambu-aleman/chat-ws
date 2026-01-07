// src/interfaces/http/routes/auth.js
import {Router} from 'express';
import JwtService from '../../../infrastructure/auth/JwtService.js';

const authRouter = (authenticateUserUseCase) => {
    const router = Router();
    const jwtService = new JwtService();

    router.post('/register', async (req, res) => {
        try {
            const { username, password } = req.body;
            const user = await authenticateUserUseCase.register(username, password);
            res.status(201).json({ id: user.id, username: user.username });
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    });

    router.post('/login', async (req, res) => {
        try {
            const { username, password } = req.body;
            const user = await authenticateUserUseCase.execute(username, password);
            const token = jwtService.generateToken({ id: user.id, username: user.username });
            res.json({ token });
        } catch (error) {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    });

    return router;
};

export default authRouter;
