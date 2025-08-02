const mongoose = require('mongoose');
const User = require('../global/models/User');
require('dotenv').config();

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const exists = await User.findOne({ username: 'teacher1' });
  if (!exists) {
    await User.create({ username: 'teacher1', password: 'secure123', role: 'teacher' });
    console.log('Seeded teacher1');
  }
  process.exit();
})();
