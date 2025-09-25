/**
 * @fileoverview Vercel API Function - Students CRUD Operations
 * @author RNAGIT
 * @version 1.0.0
 * @description Serverless API endpoint for student management
 * @purpose Handle all student-related operations in Vercel serverless environment
 */

// Load environment variables
require('dotenv').config();

// Import dependencies
const mongoose = require('mongoose');

// Import models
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
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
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
          // Get student by ID
          const student = await Student.findById(id);
          if (!student) {
            return res.status(404).json({
              success: false,
              message: 'Student not found'
            });
          }
          res.status(200).json({
            success: true,
            data: student
          });
        } else {
          // Get all students
          const students = await Student.find().sort({ sid: 1 });
          res.status(200).json({
            success: true,
            count: students.length,
            data: students
          });
        }
        break;

      case 'POST':
        // Create new student
        const studentData = body;
        
        // Check if student ID already exists
        const existingStudent = await Student.findOne({ sid: studentData.sid });
        if (existingStudent) {
          return res.status(400).json({
            success: false,
            message: 'Student ID already exists'
          });
        }
        
        const student = new Student(studentData);
        await student.save();
        
        res.status(201).json({
          success: true,
          message: 'Student created successfully',
          data: student
        });
        break;

      case 'PUT':
        // Update student
        if (!id) {
          return res.status(400).json({
            success: false,
            message: 'Student ID is required'
          });
        }
        
        const updatedStudent = await Student.findByIdAndUpdate(
          id,
          body,
          { new: true, runValidators: true }
        );
        
        if (!updatedStudent) {
          return res.status(404).json({
            success: false,
            message: 'Student not found'
          });
        }
        
        res.status(200).json({
          success: true,
          message: 'Student updated successfully',
          data: updatedStudent
        });
        break;

      case 'DELETE':
        // Delete student
        if (!id) {
          return res.status(400).json({
            success: false,
            message: 'Student ID is required'
          });
        }
        
        const deletedStudent = await Student.findByIdAndDelete(id);
        
        if (!deletedStudent) {
          return res.status(404).json({
            success: false,
            message: 'Student not found'
          });
        }
        
        // Also delete associated results
        const Result = require('../../backend/models/results.model');
        await Result.deleteMany({ sid: deletedStudent.sid });
        
        res.status(200).json({
          success: true,
          message: 'Student deleted successfully'
        });
        break;

      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']);
        res.status(405).json({
          success: false,
          message: `Method ${method} not allowed`
        });
        break;
    }

  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
}
