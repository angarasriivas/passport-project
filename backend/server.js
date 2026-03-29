const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const config = require('./config');
const authRoutes = require('./routes/authRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const User = require('./models/User');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);

app.get('/', (req, res) => {
  res.send('Passport App API');
});

// Start server immediately, connect to MongoDB asynchronously
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

mongoose.connect(config.db.uri, config.db.options)
  .then(async () => {
    console.log('MongoDB connected');

    const demoEmail = 'hire-me@anshumat.org';
    const demoUser = await User.findOne({ email: demoEmail });
    if (!demoUser) {
      await User.create({
        name: 'Demo User',
        email: demoEmail,
        password: 'HireMe@2025!',
      });
      console.log(`Demo user seeded: ${demoEmail}`);
    }
  })
  .catch((err) => {
    console.error('MongoDB connection error (non-blocking):', err.message);
  });
