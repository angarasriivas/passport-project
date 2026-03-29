module.exports = {
  db: {
    uri: process.env.MONGO_URI || 'mongodb://localhost/passport_app',
    options: {},
  },
  jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret',
};
