require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const email = 'admin@example.com';
  const existing = await User.findOne({ email });
  if (!existing) await User.create({ name: 'System Admin', email, password: await bcrypt.hash('ChangeMe_Admin_123!', 12), role: 'admin' });
  console.log('Admin seed complete. Development password: ChangeMe_Admin_123! Change it before deployment.');
  await mongoose.disconnect();
})().catch((e) => { console.error(e); process.exit(1); });
