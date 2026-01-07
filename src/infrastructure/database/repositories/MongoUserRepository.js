// src/infrastructure/database/repositories/MongoUserRepository.js
import IUserRepository from '../../../application/repositories/IUserRepository.js';
import UserModel from '../models/User.js';
import User from '../../../domain/entities/User.js';

class MongoUserRepository extends IUserRepository {
    async save(user) {
        const userModel = new UserModel({
            username: user.username,
            password: user.password,
        });
        await userModel.save();
        return new User(userModel.id, userModel.username);
    }

    async findById(id) {
        const userModel = await UserModel.findById(id);
        if (!userModel) return null;
        return new User(userModel.id, userModel.username);
    }

    async findByUsername(username) {
        const userModel = await UserModel.findOne({ username });
        if (!userModel) return null;
        return new User(userModel.id, userModel.username);
    }

    async comparePassword(username, password) {
        const userModel = await UserModel.findOne({ username });
        if (!userModel) return false;
        return userModel.comparePassword(password);
    }
}

export default MongoUserRepository;
