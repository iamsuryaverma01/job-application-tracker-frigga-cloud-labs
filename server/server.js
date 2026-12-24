import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import applicationRoutes from './routes/applicationRoutes.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '32kb' }));
app.use('/api/applications', applicationRoutes);
app.get('/api/health', (req, res) => res.json({ message: 'API is running' }));
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError) return res.status(400).json({ message: 'Invalid JSON.' });
  console.error(error);
  res.status(500).json({ message: 'Something went wrong.' });
});

const port = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
}).catch(error => {
  console.error('Could not start server:', error.message);
  process.exit(1);
});
