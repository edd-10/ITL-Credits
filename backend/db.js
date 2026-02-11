const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Conexión exitosa a MongoDB Atlas');
  } catch (err) {
    console.error('Error al conectar a la DB:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;