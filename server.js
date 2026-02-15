const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoose = require('mongoose');
const Lead = require('./models/Lead');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(helmet());
app.use(express.json());

const connectToDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully.');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

app.post('/api/leads', async (req, res) => {
  try {
    const payload = req.body;
    const userAgent = req.headers['user-agent'];

    const lead = new Lead({
      ...payload,
      userAgent,
    });

    await lead.save({ validateBeforeSave: true });

    return res.status(201).json({ message: 'Welcome to the VIP Circle!' });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ error: 'This email is already on our VIP list!' });
    }

    if (error?.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        error: 'Validation failed.',
        details: validationErrors,
      });
    }

    console.error('Unexpected error creating lead:', error);
    return res.status(500).json({ error: 'Something went wrong. Please try again later.' });
  }
});

connectToDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
