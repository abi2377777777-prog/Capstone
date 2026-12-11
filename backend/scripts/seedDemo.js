require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Task = require('../models/Task');
(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  let employee = await User.findOne({ email: 'employee@example.com' });
  if (!employee) employee = await User.create({
    name: 'Alex Employee', email: 'employee@example.com',
    password: await bcrypt.hash('ChangeMe_Employee_123!', 12), role: 'employee'
  });
  if (!(await Task.exists({ employeeId: employee._id }))) {
    await Task.insertMany([
      { title: 'Submit joining documents', description: 'Upload required identity and education documents.', employeeId: employee._id },
      { title: 'Attend HR orientation', description: 'Complete the HR introduction session.', employeeId: employee._id },
      { title: 'Set up company email', description: 'Activate your company email account.', employeeId: employee._id },
      { title: 'Complete security training', description: 'Read the security guide and complete training.', employeeId: employee._id },
      { title: 'Read the employee handbook', description: 'Review the latest uploaded handbook.', employeeId: employee._id }
    ]);
  }
  console.log('Demo employee and tasks ready. Development password: ChangeMe_Employee_123!');
  await mongoose.disconnect();
})().catch((e) => { console.error(e); process.exit(1); });
