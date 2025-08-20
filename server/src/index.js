const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const apiRoutes = require('./routes/api');
require('dotenv').config();

const app = express();
const PORT = process.env.EXPRESS_PORT || 3000;

// Middleware:
app.use(cors());
app.use(express.json());

// MongoDB:
mongoose
  .connect(process.env.MONGO_URI, { dbName: 'notesapp' })
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('Failed to connect to MongoDB', err));

// Routes:
app.use('/api', apiRoutes);

// React UI:
const staticPath = path.resolve(__dirname, '../../ui/dist');
app.use(express.static(staticPath));

app.use((req, res) => {
  res.sendFile(path.join(staticPath, 'index.html'));
});

// Start:
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});