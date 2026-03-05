require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const driversRouter = require('./routes/drivers');
const usersRouter = require('./routes/users');
const servicesRouter = require('./routes/services');
const serviceRecordsRouter = require('./routes/serviceRecords');
const materialsRouter = require('./routes/materials');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/drivers', driversRouter);
app.use('/api/users', usersRouter);
app.use('/api/services', servicesRouter);
app.use('/api/service-records', serviceRecordsRouter);
app.use('/api/materials', materialsRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Ikinamba API', version: '1.0.0' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
