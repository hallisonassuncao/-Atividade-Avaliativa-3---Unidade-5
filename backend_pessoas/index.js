// index.js
import { createServer } from './src/server.js';
import { connectDatabase } from './src/database/connect.js';

const PORT = process.env.PORT || 3000;

await connectDatabase();

const app = createServer();

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});