/**
 * @fileoverview Vercel API Function - Results CRUD Operations
 * @author RNAGIT
 * @version 1.0.0
 * @description Serverless API endpoint for exam results management
 * @purpose Handle all results-related operations in Vercel serverless environment
 */

// Load environment variables
require('dotenv').config();

// Import dependencies
const mongoose = require('mongoose');

// Import models
const Result = require('../../backend/models/results.model');
const Student = require('../../backend/models/student.model');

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
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    // Connect to database
    await connectDB();

    const { method, query, body } = req;
    const { id } = query;

    switch (method) {
      case 'GET':
        if (id) {
          // Get results by student ID
          const results = await Result.find({ sid: id });
          res.status(200).json({
            success: true,
            count: results.length,
            data: results
          });
        } else {
          // Get all results
          const results = await Result.find().populate('sid', 'firstName lastName');
          res.status(200).json({
            success: true,
            count: results.length,
            data: results
          });
        }
        break;

      case 'POST':
        // Create new result
        const resultData = body;
        
        // Validate required fields
        if (!resultData.sid || !resultData.subject || !resultData.marksObtained) {
          return res.status(400).json({
            success: false,
            message: 'Student ID, subject, and marks obtained are required'
          });
        }
        
        // Check if student exists
        const student = await Student.findOne({ sid: resultData.sid });
        if (!student) {
          return res.status(404).json({
            success: false,
            message: 'Student not found'
          });
        }
        
        const result = new Result(resultData);
        await result.save();
        
        res.status(201).json({
          success: true,
          message: 'Result created successfully',
          data: result
        });
        break;

      default:
        res.setHeader('Allow', ['GET', 'POST', 'OPTIONS']);
        res.status(405).json({
          success: false,
          message: `Method ${method} not allowed`
        });
        break;
    }

  } catch (error) {
    console.error('Results API Error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
}
