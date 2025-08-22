import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import commentRoutes from './routes/comments.js';
import movieRoutes from './routes/movies.js';
import sessionRoutes from './routes/sessions.js';
import theaterRoutes from './routes/theaters.js';
import userRoutes from './routes/users.js';

dotenv.config();
connectDB();

const app = express();
const PORT = 8080;

app.use(express.json());
app.use('/api/comments/hello', commentRoutes);
app.use('/api/movies', movieRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/theaters', theaterRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
