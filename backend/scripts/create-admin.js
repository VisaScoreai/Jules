// This script creates a new admin user in the database.
// Usage: node scripts/create-admin.js <email> <password>

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: './.env' });

const User = require('../models/User');
const connectDB = require('../config/db');

const createAdmin = async (email, password) => {
  if (!email || !password) {
    console.log('Please provide both an email and a password.');
    process.exit(1);
  }

  // Connect to database
  await connectDB();

  try {
    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      console.log('User with this email already exists.');
      mongoose.connection.close();
      process.exit(1);
    }

    // Create new admin user
    user = new User({
      email,
      password,
      role: 'admin',
    });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();
    console.log(`Admin user ${email} created successfully!`);
  } catch (err) {
    console.error('Error creating admin user:', err.message);
  } finally {
    // Disconnect from database
    mongoose.connection.close();
  }
};

const args = process.argv.slice(2);
const email = args[0];
const password = args[1];

createAdmin(email, password);
