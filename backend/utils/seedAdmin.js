// Run with: npm run seed:admin
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Admin = require('../models/Admin');

(async () => {
  await connectDB();

  const email = process.env.SEED_ADMIN_EMAIL;
  const existing = await Admin.findOne({ email });

  if (existing) {
    console.log(`Admin with email ${email} already exists. Skipping.`);
    process.exit(0);
  }

  await Admin.create({
    name: process.env.SEED_ADMIN_NAME || 'Grisha Admin',
    email,
    password: process.env.SEED_ADMIN_PASSWORD,
    role: 'admin',
  });

  console.log(`Admin account created: ${email}`);
  mongoose.connection.close();
})();
