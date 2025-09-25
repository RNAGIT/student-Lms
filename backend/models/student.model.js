/**
 * @fileoverview Student Model Schema for SCU Student Management System
 * @author RNAGIT
 * @version 1.0.0
 * @description Mongoose schema definition for student data with comprehensive validation
 * @purpose Defines the structure and validation rules for student records
 * @features Data validation, indexing, timestamps, virtual fields
 */

const mongoose = require('mongoose');

/**
 * Student Schema Definition
 * @purpose Define the structure and validation rules for student records
 * @features Comprehensive validation, automatic timestamps, database indexing
 */
const studentSchema = new mongoose.Schema({
  // Student Identification
  sid: {
    type: Number,
    required: [true, 'Student ID is required'],
    unique: true,
    min: [1, 'Student ID must be a positive number'],
    index: true // Create index for faster queries
  },
  
  // Personal Information
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters']
  },
  
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters']
  },
  
  // Contact Information
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email address'],
    index: true // Create index for faster email lookups
  },
  
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    match: [/^[\+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number']
  },
  
  // Academic Information
  course: {
    type: String,
    required: [true, 'Course is required'],
    trim: true,
    maxlength: [100, 'Course name cannot exceed 100 characters']
  },
  
  subjects: [{
    type: String,
    trim: true,
    maxlength: [50, 'Subject name cannot exceed 50 characters']
  }],
  
  // Address Information
  address: {
    street: {
      type: String,
      trim: true,
      maxlength: [100, 'Street address cannot exceed 100 characters']
    },
    city: {
      type: String,
      trim: true,
      maxlength: [50, 'City name cannot exceed 50 characters']
    },
    state: {
      type: String,
      trim: true,
      maxlength: [50, 'State name cannot exceed 50 characters']
    },
    zipCode: {
      type: String,
      trim: true,
      match: [/^\d{5}(-\d{4})?$/, 'Please enter a valid ZIP code']
    },
    country: {
      type: String,
      trim: true,
      maxlength: [50, 'Country name cannot exceed 50 characters'],
      default: 'United States'
    }
  },
  
  // Academic Status
  enrollmentDate: {
    type: Date,
    required: [true, 'Enrollment date is required'],
    default: Date.now
  },
  
  status: {
    type: String,
    enum: ['active', 'inactive', 'graduated', 'suspended'],
    default: 'active'
  },
  
  // Additional Information
  dateOfBirth: {
    type: Date,
    validate: {
      validator: function(date) {
        return date < new Date();
      },
      message: 'Date of birth must be in the past'
    }
  },
  
  gender: {
    type: String,
    enum: ['male', 'female', 'other', 'prefer-not-to-say'],
    lowercase: true
  },
  
  // Emergency Contact
  emergencyContact: {
    name: {
      type: String,
      trim: true,
      maxlength: [100, 'Emergency contact name cannot exceed 100 characters']
    },
    relationship: {
      type: String,
      trim: true,
      maxlength: [50, 'Relationship cannot exceed 50 characters']
    },
    phone: {
      type: String,
      trim: true,
      match: [/^[\+]?[1-9][\d]{0,15}$/, 'Please enter a valid emergency contact phone number']
    }
  }
}, {
  timestamps: true, // Automatically add createdAt and updatedAt fields
  versionKey: false // Disable __v field
});

// Create compound indexes for better query performance
studentSchema.index({ firstName: 1, lastName: 1 }); // Index for name searches
studentSchema.index({ course: 1, status: 1 }); // Index for course and status filtering

// Virtual field for full name
studentSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Virtual field for age calculation
studentSchema.virtual('age').get(function() {
  if (!this.dateOfBirth) return null;
  const today = new Date();
  const birthDate = new Date(this.dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
});

// Ensure virtual fields are included in JSON output
studentSchema.set('toJSON', { virtuals: true });
studentSchema.set('toObject', { virtuals: true });

// Pre-save middleware to validate student ID uniqueness
studentSchema.pre('save', async function(next) {
  if (this.isModified('sid')) {
    const existingStudent = await this.constructor.findOne({ 
      sid: this.sid, 
      _id: { $ne: this._id } 
    });
    
    if (existingStudent) {
      const error = new Error('Student ID already exists');
      error.name = 'ValidationError';
      return next(error);
    }
  }
  next();
});

// Pre-save middleware to validate email uniqueness
studentSchema.pre('save', async function(next) {
  if (this.isModified('email')) {
    const existingStudent = await this.constructor.findOne({ 
      email: this.email, 
      _id: { $ne: this._id } 
    });
    
    if (existingStudent) {
      const error = new Error('Email already exists');
      error.name = 'ValidationError';
      return next(error);
    }
  }
  next();
});

// Instance method to get student's academic summary
studentSchema.methods.getAcademicSummary = function() {
  return {
    studentId: this.sid,
    fullName: this.fullName,
    course: this.course,
    subjects: this.subjects,
    status: this.status,
    enrollmentDate: this.enrollmentDate,
    isActive: this.status === 'active'
  };
};

// Static method to find students by course
studentSchema.statics.findByCourse = function(courseName) {
  return this.find({ course: new RegExp(courseName, 'i') });
};

// Static method to find active students
studentSchema.statics.findActiveStudents = function() {
  return this.find({ status: 'active' });
};

// Export the Student model
module.exports = mongoose.model('Student', studentSchema);
