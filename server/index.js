const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/internships', require('./routes/internships'));
app.use('/api/applications', require('./routes/applications'));
app.use('/api/companies', require('./routes/companies'));
app.use('/api/users', require('./routes/users'));
app.use('/api/admin', require('./routes/admin'));

async function start() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/internpro';
  try {
    await mongoose.connect(uri, { dbName: 'internpro' });
    console.log('Connected to MongoDB');
  } catch (err) {
    console.warn('MongoDB connection failed:', err.message);
  }

  app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
}

start();
