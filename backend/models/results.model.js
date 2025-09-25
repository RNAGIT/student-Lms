/**
 * @fileoverview Results Model Schema for SCU Student Management System
 * @author RNAGIT
 * @version 1.0.0
 * @description Mongoose schema definition for exam results and academic performance data
 * @purpose Defines the structure and validation rules for student exam results
 * @features Grade validation, performance calculations, academic status tracking
 */

const mongoose = require('mongoose');

/**
 * Results Schema Definition
 * @purpose Define the structure and validation rules for exam results
 * @features Grade validation, performance calculations, academic status tracking
 */
const resultsSchema = new mongoose.Schema({
  // Student Reference
  sid: {
    type: Number,
    required: [true, 'Student ID is required'],
    index: true // Create index for faster queries by student
  },
  
  // Exam Information
  examType: {
    type: String,
    required: [true, 'Exam type is required'],
    enum: ['midterm', 'final', 'quiz', 'assignment', 'project', 'lab'],
    lowercase: true
  },
  
  examDate: {
    type: Date,
    required: [true, 'Exam date is required'],
    default: Date.now
  },
  
  semester: {
    type: String,
    required: [true, 'Semester is required'],
    trim: true,
    match: [/^(Fall|Spring|Summer)\s+\d{4}$/, 'Semester must be in format: Fall 2024, Spring 2024, etc.']
  },
  
  academicYear: {
    type: String,
    required: [true, 'Academic year is required'],
    trim: true,
    match: [/^\d{4}-\d{4}$/, 'Academic year must be in format: 2024-2025']
  },
  
  // Subject and Course Information
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true,
    uppercase: true,
    maxlength: [10, 'Subject code cannot exceed 10 characters']
  },
  
  subjectName: {
    type: String,
    required: [true, 'Subject name is required'],
    trim: true,
    maxlength: [100, 'Subject name cannot exceed 100 characters']
  },
  
  courseCode: {
    type: String,
    required: [true, 'Course code is required'],
    trim: true,
    uppercase: true,
    maxlength: [20, 'Course code cannot exceed 20 characters']
  },
  
  // Grade Information
  marksObtained: {
    type: Number,
    required: [true, 'Marks obtained is required'],
    min: [0, 'Marks cannot be negative'],
    max: [100, 'Marks cannot exceed 100']
  },
  
  totalMarks: {
    type: Number,
    required: [true, 'Total marks is required'],
    min: [1, 'Total marks must be at least 1'],
    default: 100
  },
  
  grade: {
    type: String,
    required: [true, 'Grade is required'],
    enum: ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'D-', 'F'],
    uppercase: true
  },
  
  gpa: {
    type: Number,
    min: [0.0, 'GPA cannot be negative'],
    max: [4.0, 'GPA cannot exceed 4.0'],
    validate: {
      validator: function(value) {
        return value === null || (value >= 0.0 && value <= 4.0);
      },
      message: 'GPA must be between 0.0 and 4.0'
    }
  },
  
  // Performance Metrics
  percentage: {
    type: Number,
    min: [0, 'Percentage cannot be negative'],
    max: [100, 'Percentage cannot exceed 100']
  },
  
  // Additional Information
  instructor: {
    type: String,
    trim: true,
    maxlength: [100, 'Instructor name cannot exceed 100 characters']
  },
  
  remarks: {
    type: String,
    trim: true,
    maxlength: [500, 'Remarks cannot exceed 500 characters']
  },
  
  // Status Information
  status: {
    type: String,
    enum: ['pass', 'fail', 'incomplete', 'withdrawn'],
    default: 'pass',
    lowercase: true
  },
  
  // Credit Hours
  creditHours: {
    type: Number,
    min: [0, 'Credit hours cannot be negative'],
    max: [6, 'Credit hours cannot exceed 6 per subject'],
    default: 3
  },
  
  // Attendance (optional)
  attendance: {
    present: {
      type: Number,
      min: [0, 'Present days cannot be negative'],
      default: 0
    },
    total: {
      type: Number,
      min: [1, 'Total days must be at least 1'],
      default: 1
    },
    percentage: {
      type: Number,
      min: [0, 'Attendance percentage cannot be negative'],
      max: [100, 'Attendance percentage cannot exceed 100']
    }
  }
}, {
  timestamps: true, // Automatically add createdAt and updatedAt fields
  versionKey: false // Disable __v field
});

// Create compound indexes for better query performance
resultsSchema.index({ sid: 1, semester: 1 }); // Index for student semester results
resultsSchema.index({ subject: 1, examType: 1 }); // Index for subject-based queries
resultsSchema.index({ academicYear: 1, semester: 1 }); // Index for academic period queries

// Virtual field for pass/fail status based on grade
resultsSchema.virtual('isPassing').get(function() {
  return !['F'].includes(this.grade);
});

// Virtual field for grade point calculation
resultsSchema.virtual('gradePoints').get(function() {
  const gradePointMap = {
    'A+': 4.0, 'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D+': 1.3, 'D': 1.0, 'D-': 0.7,
    'F': 0.0
  };
  return gradePointMap[this.grade] || 0.0;
});

// Virtual field for weighted grade points
resultsSchema.virtual('weightedGradePoints').get(function() {
  return this.gradePoints * this.creditHours;
});

// Ensure virtual fields are included in JSON output
resultsSchema.set('toJSON', { virtuals: true });
resultsSchema.set('toObject', { virtuals: true });

// Pre-save middleware to calculate percentage and grade
resultsSchema.pre('save', function(next) {
  // Calculate percentage
  if (this.marksObtained && this.totalMarks) {
    this.percentage = Math.round((this.marksObtained / this.totalMarks) * 100);
  }
  
  // Calculate grade based on percentage if not provided
  if (this.percentage && !this.grade) {
    if (this.percentage >= 97) this.grade = 'A+';
    else if (this.percentage >= 93) this.grade = 'A';
    else if (this.percentage >= 90) this.grade = 'A-';
    else if (this.percentage >= 87) this.grade = 'B+';
    else if (this.percentage >= 83) this.grade = 'B';
    else if (this.percentage >= 80) this.grade = 'B-';
    else if (this.percentage >= 77) this.grade = 'C+';
    else if (this.percentage >= 73) this.grade = 'C';
    else if (this.percentage >= 70) this.grade = 'C-';
    else if (this.percentage >= 67) this.grade = 'D+';
    else if (this.percentage >= 65) this.grade = 'D';
    else if (this.percentage >= 60) this.grade = 'D-';
    else this.grade = 'F';
  }
  
  // Calculate GPA based on grade if not provided
  if (this.grade && this.gpa === undefined) {
    const gradePointMap = {
      'A+': 4.0, 'A': 4.0, 'A-': 3.7,
      'B+': 3.3, 'B': 3.0, 'B-': 2.7,
      'C+': 2.3, 'C': 2.0, 'C-': 1.7,
      'D+': 1.3, 'D': 1.0, 'D-': 0.7,
      'F': 0.0
    };
    this.gpa = gradePointMap[this.grade] || 0.0;
  }
  
  // Set status based on grade
  if (this.grade === 'F') {
    this.status = 'fail';
  } else {
    this.status = 'pass';
  }
  
  // Calculate attendance percentage if present and total are provided
  if (this.attendance.present && this.attendance.total) {
    this.attendance.percentage = Math.round((this.attendance.present / this.attendance.total) * 100);
  }
  
  next();
});

// Instance method to get detailed performance summary
resultsSchema.methods.getPerformanceSummary = function() {
  return {
    studentId: this.sid,
    subject: this.subject,
    subjectName: this.subjectName,
    examType: this.examType,
    marks: `${this.marksObtained}/${this.totalMarks}`,
    percentage: this.percentage,
    grade: this.grade,
    gpa: this.gpa,
    status: this.status,
    isPassing: this.isPassing,
    gradePoints: this.gradePoints,
    weightedGradePoints: this.weightedGradePoints,
    semester: this.semester,
    academicYear: this.academicYear
  };
};

// Static method to find results by student and semester
resultsSchema.statics.findByStudentAndSemester = function(studentId, semester) {
  return this.find({ sid: studentId, semester: semester });
};

// Static method to find failing students
resultsSchema.statics.findFailingStudents = function() {
  return this.find({ status: 'fail' });
};

// Static method to calculate semester GPA for a student
resultsSchema.statics.calculateSemesterGPA = async function(studentId, semester) {
  const results = await this.find({ sid: studentId, semester: semester });
  
  if (results.length === 0) return 0.0;
  
  const totalWeightedPoints = results.reduce((sum, result) => sum + result.weightedGradePoints, 0);
  const totalCreditHours = results.reduce((sum, result) => sum + result.creditHours, 0);
  
  return totalCreditHours > 0 ? totalWeightedPoints / totalCreditHours : 0.0;
};

// Export the Result model
module.exports = mongoose.model('Result', resultsSchema);
