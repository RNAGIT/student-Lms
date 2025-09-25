/**
 * @fileoverview Vercel API Function - Health Check
 * @author RNAGIT
 * @version 1.0.0
 * @description Serverless API endpoint for health monitoring
 * @purpose Provide system health status and API information
 */

// Load environment variables
require('dotenv').config();

// Import dependencies
const mongoose = require('mongoose');

// MongoDB connection check
const checkDatabase = async () => {
  try {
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
        // Fallback to local MongoDB
        const localURI = 'mongodb://localhost:27017/SCUStudents';
        await mongoose.connect(localURI, {
          serverSelectionTimeoutMS: 5000,
          socketTimeoutMS: 45000,
          bufferCommands: false,
          bufferMaxEntries: 0
        });
      }
    }
    
    return {
      status: 'connected',
      database: mongoose.connection.name,
      host: mongoose.connection.host
    };
  } catch (error) {
    return {
      status: 'disconnected',
      error: error.message
    };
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
    // Check database connection
    const dbStatus = await checkDatabase();
    
    // System information
    const systemInfo = {
      success: true,
      message: 'SCU Student Management System API is running',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      version: '1.0.0',
      database: dbStatus,
      endpoints: {
        students: '/api/students',
        studentsSearch: '/api/students/search/[field]/[value]',
        results: '/api/results',
        subjects: '/api/subjects',
        health: '/api/health'
      }
    };

    res.status(200).json(systemInfo);

  } catch (error) {
    console.error('Health check error:', error);
    res.status(500).json({
      success: false,
      message: 'Health check failed',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
}
