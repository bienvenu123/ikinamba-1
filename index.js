require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const usersRouter = require('./routes/users');
const servicesRouter = require('./routes/services');
const serviceRecordsRouter = require('./routes/serviceRecords');
const materialsRouter = require('./routes/materials');
const driversRouter = require('./routes/drivers');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// API routes
app.use('/api/users', usersRouter);
app.use('/api/services', servicesRouter);
app.use('/api/service-records', serviceRecordsRouter);
app.use('/api/materials', materialsRouter);
app.use('/api/drivers', driversRouter);

// Health check for Render
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/', (req, res) => {
  res.json({ message: 'Ikinamba API', version: '1.0.0' });
});

const MONGODB_URI = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/ikinamba';

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
