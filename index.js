import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import schoolsRoutes from './routes/schools.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/schools', schoolsRoutes);

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('School Management API is live!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
