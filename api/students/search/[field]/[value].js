/**
 * @fileoverview Vercel API Function - Student Search
 * @author RNAGIT
 * @version 1.0.0
 * @description Serverless API endpoint for searching students by field and value
 * @purpose Handle student search operations in Vercel serverless environment
 */

// Load environment variables
require('dotenv').config();

// Import dependencies
const mongoose = require('mongoose');

// Import models
const Student = require('../../../../backend/models/student.model');

// MongoDB connection
const connectDB = async () => {
  if (mongoose.connection.readyState === 0) {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/SCUStudents';
    
    try {
      await mongoose.connect(MONGODB_URI, {
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        bufferCommands: false,
        bufferMaxEntries: 0
      });
    } catch (error) {
      console.error('MongoDB connection error:', error);
      // Fallback to local MongoDB
      const localURI = 'mongodb://localhost:27017/SCUStudents';
      try {
        await mongoose.connect(localURI, {
          serverSelectionTimeoutMS: 5000,
          socketTimeoutMS: 45000,
          bufferCommands: false,
          bufferMaxEntries: 0
        });
      } catch (localError) {
        console.error('Local MongoDB connection failed:', localError);
        throw localError;
      }
    }
  }
};

// Main handler function
export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Only allow GET requests
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET', 'OPTIONS']);
    return res.status(405).json({
      success: false,
      message: `Method ${req.method} not allowed`
    });
  }

  try {
    // Connect to database
    await connectDB();

    const { field, value } = req.query;

    if (!field || !value) {
      return res.status(400).json({
        success: false,
        message: 'Field and value parameters are required'
      });
    }

    // Validate field parameter
    const allowedFields = ['sid', 'firstName', 'lastName', 'email', 'course'];
    if (!allowedFields.includes(field)) {
      return res.status(400).json({
        success: false,
        message: `Invalid field. Allowed fields: ${allowedFields.join(', ')}`
      });
    }

    // Build search query
    const query = {};
    query[field] = new RegExp(value, 'i'); // Case-insensitive search
    
    // Execute search
    const students = await Student.find(query).sort({ sid: 1 });
    
    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
      searchParams: {
        field,
        value
      }
    });

  } catch (error) {
    console.error('Search API Error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
}
