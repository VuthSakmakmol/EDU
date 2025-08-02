require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const cors = require('cors');
const rateLimiter = require('./global/middleware/rateLimiter');

const app = express();

// ✅ Secure headers
app.use(helmet());

// ✅ CORS for local + production
const allowedOrigins = ['http://localhost:9000', 'https://yourfrontend.com'];
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('❌ Not allowed by CORS'));
  },
  credentials: true
}));

// ✅ JSON body parser
app.use(express.json());

// ✅ Rate limiter
app.use(rateLimiter);

// ✅ MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// ✅ Auth routes
app.use('/api/auth', require('./global/routes/auth'));

// ✅ Grade 6 - Math routes
app.use('/api/grade6/math/questions', require('./grade6/math/routes/questionRoutes'));
app.use('/api/grade6/math/practice', require('./grade6/math/routes/practiceRoutes'));

// ✅ Error handling middleware (optional)
app.use((err, req, res, next) => {
  console.error('❌ Server Error:', err.message);
  res.status(500).json({ error: err.message });
});

// ✅ Start server
const PORT = process.env.PORT || 4120;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
