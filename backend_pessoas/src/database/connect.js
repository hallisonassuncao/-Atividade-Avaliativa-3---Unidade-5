// src/database/connect.js
import mongoose from 'mongoose';

const DEFAULT_URI = 'mongodb://127.0.0.1:27017/pessoas_db';
const MONGO_URI = process.env.MONGO_URI || DEFAULT_URI;
const DB_NAME = process.env.MONGO_DBNAME || 'pessoas_db';

export async function connectDatabase() {
  try {
    await mongoose.connect(MONGO_URI, { dbName: DB_NAME });
    console.log('✅ MongoDB conectado:', { uri: MONGO_URI, dbName: DB_NAME });
  } catch (err) {
    console.error('❌ Erro ao conectar no MongoDB:', err.message);
    throw err;
  }
}

export function disconnectDatabase() {
  return mongoose.disconnect();
}