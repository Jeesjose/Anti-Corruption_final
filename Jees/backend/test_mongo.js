require('dotenv').config();
const mongoose = require('mongoose');

async function testConnection() {
  try {
    const url = process.env.MONGO_URL; // Using the long non-srv URL
    console.log(`Connecting to URL: ${url}`);
    
    // Enable mongoose debug events
    mongoose.connection.on('error', err => console.error('Mongoose error event:', err));
    mongoose.connection.on('connecting', () => console.log('Mongoose connecting event'));
    mongoose.connection.on('connected', () => console.log('Mongoose connected event'));
    
    await mongoose.connect(url, {
      serverSelectionTimeoutMS: 5000, // Short timeout for testing
    });
    
    console.log('Successfully connected!');
    process.exit(0);
  } catch (err) {
    console.error('Connection failed:', err);
    process.exit(1);
  }
}

testConnection();
