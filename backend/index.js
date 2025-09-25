/**
 * @fileoverview SCU Student Management System - Main Backend Server
 * @author RNAGIT
 * @version 1.0.0
 * @description Complete RESTful API server for student management system with MongoDB integration
 * @purpose Provides API endpoints for student, results, and subjects management
 * @features CRUD operations, search functionality, data validation, error handling
 */

// Load environment variables from .env file
require('dotenv').config();

// Import required dependencies
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import database models
const Student = require('./models/student.model');
const Result = require('./models/results.model');
const Subject = require('./models/subjects.model');

// Initialize Express application
const app = express();

// Middleware configuration
app.use(cors()); // Enable CORS for cross-origin requests
app.use(express.json()); // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded request bodies

/**
 * MongoDB Database Connection
 * @purpose Establish connection to MongoDB Atlas or local MongoDB
 * @features Automatic fallback to local MongoDB if Atlas connection fails
 */
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/SCUStudents';

// MongoDB connection options for optimal performance and reliability
const mongooseOptions = {
  serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
  socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
  bufferCommands: false, // Disable mongoose buffering
  bufferMaxEntries: 0 // Disable mongoose buffering
};

// Connect to MongoDB with comprehensive error handling
mongoose.connect(MONGODB_URI, mongooseOptions)
  .then(() => {
    console.log('🔗 Mongoose connected to MongoDB');
    console.log('✅ Successfully connected to MongoDB!');
    console.log(`📊 Database: ${mongoose.connection.name}`);
    console.log(`🌐 Host: ${mongoose.connection.host}`);
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
    
    // Fallback to local MongoDB
    console.log('🔄 Attempting to connect to local MongoDB...');
    const localURI = 'mongodb://localhost:27017/SCUStudents';
    
    mongoose.connect(localURI, mongooseOptions)
      .then(() => {
        console.log('✅ Connected to local MongoDB successfully!');
      })
      .catch((localError) => {
        console.error('❌ Local MongoDB connection failed:', localError.message);
        console.log('💡 Please ensure MongoDB is running locally or check your internet connection for Atlas.');
      });
  });

// Graceful shutdown handling
process.on('SIGINT', () => {
  console.log('\n🛑 Received SIGINT. Graceful shutdown...');
  mongoose.connection.close(() => {
    console.log('✅ MongoDB connection closed.');
    process.exit(0);
  });
});

/**
 * API Routes - Student Management
 * @route /students
 * @purpose Handle all student-related operations (CRUD)
 */

// GET /students - Retrieve all students
app.get('/students', async (req, res) => {
  try {
    const students = await Student.find().sort({ sid: 1 });
    res.json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch students',
      error: error.message
    });
  }
});

// GET /students/:id - Retrieve student by ID
app.get('/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    res.json({
      success: true,
      data: student
    });
  } catch (error) {
    console.error('Error fetching student:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch student',
      error: error.message
    });
  }
});

// GET /students/search/:field/:value - Search students by field
app.get('/students/search/:field/:value', async (req, res) => {
  try {
    const { field, value } = req.params;
    const query = {};
    query[field] = new RegExp(value, 'i'); // Case-insensitive search
    
    const students = await Student.find(query);
    res.json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    console.error('Error searching students:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to search students',
      error: error.message
    });
  }
});

// POST /students - Create new student
app.post('/students', async (req, res) => {
  try {
    const studentData = req.body;
    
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
  } catch (error) {
    console.error('Error creating student:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create student',
      error: error.message
    });
  }
});

// PUT /students/:id - Update existing student
app.put('/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Student updated successfully',
      data: student
    });
  } catch (error) {
    console.error('Error updating student:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update student',
      error: error.message
    });
  }
});

// DELETE /students/:id - Delete student
app.delete('/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    // Also delete associated results
    await Result.deleteMany({ sid: student.sid });
    
    res.json({
      success: true,
      message: 'Student deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting student:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete student',
      error: error.message
    });
  }
});

/**
 * API Routes - Results Management
 * @route /results
 * @purpose Handle exam results and academic performance data
 */

// GET /results - Retrieve all results
app.get('/results', async (req, res) => {
  try {
    const results = await Result.find().populate('sid', 'firstName lastName');
    res.json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    console.error('Error fetching results:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch results',
      error: error.message
    });
  }
});

// GET /results/:id - Retrieve results by student ID
app.get('/results/:id', async (req, res) => {
  try {
    const results = await Result.find({ sid: req.params.id });
    res.json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    console.error('Error fetching student results:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch student results',
      error: error.message
    });
  }
});

// POST /results - Create new result
app.post('/results', async (req, res) => {
  try {
    const resultData = req.body;
    const result = new Result(resultData);
    await result.save();
    
    res.status(201).json({
      success: true,
      message: 'Result created successfully',
      data: result
    });
  } catch (error) {
    console.error('Error creating result:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create result',
      error: error.message
    });
  }
});

/**
 * API Routes - Subjects Management
 * @route /subjects
 * @purpose Handle subject/course information
 */

// GET /subjects - Retrieve all subjects
app.get('/subjects', async (req, res) => {
  try {
    const subjects = await Subject.find().sort({ subject: 1 });
    res.json({
      success: true,
      count: subjects.length,
      data: subjects
    });
  } catch (error) {
    console.error('Error fetching subjects:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch subjects',
      error: error.message
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error('Global error handler:', error);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
});

/**
 * Server Startup Configuration
 * @purpose Start the Express server and log connection details
 */
const PORT = process.env.BACKEND_PORT || 3000;

app.listen(PORT, () => {
  console.log('🚀 SCU Student Management System - Backend API Server');
  console.log(`📡 Server listening on port ${PORT}`);
  console.log(`🔗 API Base URL: http://localhost:${PORT}`);
  console.log(`📊 Database Status: ${mongoose.connection.readyState === 1 ? '✅ Connected' : '❌ Disconnected'}`);
  console.log('📚 Available endpoints:');
  console.log('   - GET    /students          - Get all students');
  console.log('   - GET    /students/:id      - Get student by ID');
  console.log('   - GET    /students/search/:field/:value - Search students');
  console.log('   - POST   /students          - Add new student');
  console.log('   - PUT    /students/:id      - Update student');
  console.log('   - DELETE /students/:id      - Delete student');
  console.log('   - GET    /results           - Get all results');
  console.log('   - GET    /results/:id       - Get results by student ID');
  console.log('   - POST   /results           - Add new result');
  console.log('   - GET    /subjects          - Get all subjects');
  console.log('🎯 Ready to serve requests!');
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});
