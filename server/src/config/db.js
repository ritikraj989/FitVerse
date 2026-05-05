const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    throw new Error('MONGO_URI environment variable is not set. Cannot connect to MongoDB.');
  }

  const autoIndexEnv = String(process.env.MONGOOSE_AUTO_INDEX || '').toLowerCase();
  const autoIndex =
    autoIndexEnv === 'true'
      ? true
      : autoIndexEnv === 'false'
        ? false
        : process.env.NODE_ENV !== 'production';

  await mongoose.connect(mongoURI, {
    autoIndex,
  });

  console.log(`MongoDB connected: ${mongoose.connection.host}`);
};

module.exports = connectDB;
