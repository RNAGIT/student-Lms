/**
 * @fileoverview Database Setup Script for SCU Student Management System
 * @author RNAGIT
 * @version 1.0.0
 * @description MongoDB database initialization and seeding script
 * @purpose Initialize database connection and populate with sample data
 * @features Database connection, data seeding, sample records creation
 */

// Load environment variables from .env file
require('dotenv').config();

// Import required dependencies
const mongoose = require('mongoose');

// Import database models
const Student = require('../backend/models/student.model');
const Result = require('../backend/models/results.model');
const Subject = require('../backend/models/subjects.model');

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
        process.exit(1);
      });
  });

/**
 * Database Setup and Seeding Functions
 * @purpose Initialize database with sample data for testing and demonstration
 */

// Sample subjects data
const sampleSubjects = [
  {
    subject: 'CS101',
    title: 'Introduction to Computer Science',
    description: 'Fundamental concepts of computer science and programming',
    creditHours: 3,
    semester: '1st',
    academicYear: '2024-2025',
    department: 'CS',
    category: 'core',
    level: 'undergraduate',
    theoryHours: 3,
    practicalHours: 0,
    tutorialHours: 0,
    prerequisites: [],
    corequisites: [],
    assessmentMethods: {
      midterm: { weight: 30, duration: 90 },
      final: { weight: 40, duration: 180 },
      assignments: { weight: 20, count: 3 },
      quizzes: { weight: 10, count: 2 }
    },
    instructor: {
      name: 'Dr. Sarah Johnson',
      email: 'sarah.johnson@scu.edu',
      office: 'CS-201',
      officeHours: 'Mon, Wed 2:00-4:00 PM'
    },
    schedule: {
      day: 'Monday',
      time: { start: '09:00', end: '10:30' },
      room: 'CS-101'
    },
    status: 'active',
    resources: {
      textbooks: [
        { title: 'Computer Science: An Overview', author: 'Brookshear', edition: '13th', isbn: '9780134875460', required: true }
      ],
      onlineResources: ['Coursera', 'Khan Academy'],
      software: ['Visual Studio Code', 'Python']
    },
    learningOutcomes: [
      'Understand basic programming concepts',
      'Write simple programs in Python',
      'Analyze algorithm complexity'
    ],
    objectives: [
      'Introduce students to computer science fundamentals',
      'Develop problem-solving skills',
      'Learn basic programming concepts'
    ]
  },
  {
    subject: 'MATH201',
    title: 'Calculus I',
    description: 'Differential and integral calculus of single variable functions',
    creditHours: 4,
    semester: '1st',
    academicYear: '2024-2025',
    department: 'MATH',
    category: 'core',
    level: 'undergraduate',
    theoryHours: 4,
    practicalHours: 0,
    tutorialHours: 1,
    prerequisites: [],
    corequisites: [],
    assessmentMethods: {
      midterm: { weight: 35, duration: 90 },
      final: { weight: 45, duration: 180 },
      assignments: { weight: 15, count: 4 },
      quizzes: { weight: 5, count: 1 }
    },
    instructor: {
      name: 'Prof. Michael Chen',
      email: 'michael.chen@scu.edu',
      office: 'MATH-105',
      officeHours: 'Tue, Thu 3:00-5:00 PM'
    },
    schedule: {
      day: 'Tuesday',
      time: { start: '10:00', end: '11:30' },
      room: 'MATH-201'
    },
    status: 'active',
    resources: {
      textbooks: [
        { title: 'Calculus: Early Transcendentals', author: 'Stewart', edition: '8th', isbn: '9781285741550', required: true }
      ],
      onlineResources: ['Wolfram Alpha', 'Khan Academy'],
      software: ['MATLAB', 'Desmos']
    },
    learningOutcomes: [
      'Understand limits and continuity',
      'Master differentiation techniques',
      'Apply integration methods'
    ],
    objectives: [
      'Develop calculus problem-solving skills',
      'Understand mathematical concepts',
      'Apply calculus to real-world problems'
    ]
  }
];

// Sample students data
const sampleStudents = [
  {
    sid: 1001,
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@student.scu.edu',
    phone: '+1-555-0123',
    course: 'Computer Science',
    subjects: ['CS101', 'MATH201', 'ENG101'],
    address: {
      street: '123 University Ave',
      city: 'Santa Clara',
      state: 'California',
      zipCode: '95050',
      country: 'United States'
    },
    enrollmentDate: new Date('2024-08-15'),
    status: 'active',
    dateOfBirth: new Date('2003-05-15'),
    gender: 'male',
    emergencyContact: {
      name: 'Jane Smith',
      relationship: 'Mother',
      phone: '+1-555-0124'
    }
  },
  {
    sid: 1002,
    firstName: 'Emily',
    lastName: 'Johnson',
    email: 'emily.johnson@student.scu.edu',
    phone: '+1-555-0125',
    course: 'Computer Science',
    subjects: ['CS101', 'MATH201', 'PHYS101'],
    address: {
      street: '456 College St',
      city: 'Santa Clara',
      state: 'California',
      zipCode: '95051',
      country: 'United States'
    },
    enrollmentDate: new Date('2024-08-15'),
    status: 'active',
    dateOfBirth: new Date('2003-08-22'),
    gender: 'female',
    emergencyContact: {
      name: 'Robert Johnson',
      relationship: 'Father',
      phone: '+1-555-0126'
    }
  }
];

// Sample results data
const sampleResults = [
  {
    sid: 1001,
    examType: 'midterm',
    examDate: new Date('2024-10-15'),
    semester: 'Fall 2024',
    academicYear: '2024-2025',
    subject: 'CS101',
    subjectName: 'Introduction to Computer Science',
    courseCode: 'CS101',
    marksObtained: 85,
    totalMarks: 100,
    grade: 'B+',
    gpa: 3.3,
    percentage: 85,
    instructor: 'Dr. Sarah Johnson',
    remarks: 'Good understanding of basic concepts',
    status: 'pass',
    creditHours: 3,
    attendance: {
      present: 12,
      total: 15,
      percentage: 80
    }
  },
  {
    sid: 1001,
    examType: 'midterm',
    examDate: new Date('2024-10-20'),
    semester: 'Fall 2024',
    academicYear: '2024-2025',
    subject: 'MATH201',
    subjectName: 'Calculus I',
    courseCode: 'MATH201',
    marksObtained: 92,
    totalMarks: 100,
    grade: 'A-',
    gpa: 3.7,
    percentage: 92,
    instructor: 'Prof. Michael Chen',
    remarks: 'Excellent work on derivatives',
    status: 'pass',
    creditHours: 4,
    attendance: {
      present: 14,
      total: 15,
      percentage: 93
    }
  },
  {
    sid: 1002,
    examType: 'midterm',
    examDate: new Date('2024-10-15'),
    semester: 'Fall 2024',
    academicYear: '2024-2025',
    subject: 'CS101',
    subjectName: 'Introduction to Computer Science',
    courseCode: 'CS101',
    marksObtained: 78,
    totalMarks: 100,
    grade: 'C+',
    gpa: 2.3,
    percentage: 78,
    instructor: 'Dr. Sarah Johnson',
    remarks: 'Needs improvement in algorithm analysis',
    status: 'pass',
    creditHours: 3,
    attendance: {
      present: 13,
      total: 15,
      percentage: 87
    }
  }
];

/**
 * Database Setup Function
 * @purpose Clear existing data and populate with sample data
 */
async function setupDatabase() {
  try {
    console.log('🔄 Starting database setup...');
    
    // Clear existing collections
    console.log('🗑️  Clearing existing data...');
    await Student.deleteMany({});
    await Result.deleteMany({});
    await Subject.deleteMany({});
    console.log('✅ Existing data cleared successfully');
    
    // Insert sample subjects
    console.log('📚 Inserting sample subjects...');
    const insertedSubjects = await Subject.insertMany(sampleSubjects);
    console.log(`✅ ${insertedSubjects.length} subjects inserted successfully`);
    
    // Insert sample students
    console.log('👥 Inserting sample students...');
    const insertedStudents = await Student.insertMany(sampleStudents);
    console.log(`✅ ${insertedStudents.length} students inserted successfully`);
    
    // Insert sample results
    console.log('📊 Inserting sample results...');
    const insertedResults = await Result.insertMany(sampleResults);
    console.log(`✅ ${insertedResults.length} results inserted successfully`);
    
    console.log('🎉 Database setup completed successfully!');
    console.log('\n📋 Summary:');
    console.log(`   - Subjects: ${insertedSubjects.length}`);
    console.log(`   - Students: ${insertedStudents.length}`);
    console.log(`   - Results: ${insertedResults.length}`);
    
    // Display sample data
    console.log('\n📊 Sample Data Created:');
    console.log('   Students:');
    insertedStudents.forEach(student => {
      console.log(`     - ${student.sid}: ${student.firstName} ${student.lastName} (${student.course})`);
    });
    
    console.log('   Subjects:');
    insertedSubjects.forEach(subject => {
      console.log(`     - ${subject.subject}: ${subject.title} (${subject.department})`);
    });
    
    console.log('\n🚀 Database is ready for use!');
    
  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    console.error('Full error:', error);
  } finally {
    // Close database connection
    await mongoose.connection.close();
    console.log('🔐 Database connection closed');
    process.exit(0);
  }
}

// Run database setup if this script is executed directly
if (require.main === module) {
  setupDatabase();
}

module.exports = { setupDatabase, sampleSubjects, sampleStudents, sampleResults };
