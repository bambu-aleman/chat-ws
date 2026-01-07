// src/config/index.js
const config = {
    port: process.env.PORT || 3000,
    mongoURI: process.env.MONGO_URI,
    jwt: {
        secret: process.env.JWT_SECRET,
        expiresIn: process.env.JWT_EXPIRES_IN,
    },
};

export default config;
