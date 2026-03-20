const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');


dotenv.config();

const app = express();
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch((err) => console.error('❌ DB Connection Error:', err));

const authRoutes = require('./routes/authRoutes');
const matchRoutes = require('./routes/matchRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/match', matchRoutes);
app.get('/api/match/test', (req, res) => {
  res.json({ message: "Match API route is active and reachable!" });
});

const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server is strictly running on Port: ${PORT}`);
  console.log(`🔗 API Endpoint: http://127.0.0.1:${PORT}/api/match/random`);
});