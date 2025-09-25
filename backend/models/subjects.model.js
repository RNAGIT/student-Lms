/**
 * @fileoverview Subjects Model Schema for SCU Student Management System
 * @author RNAGIT
 * @version 1.0.0
 * @description Mongoose schema definition for subject/course information
 * @purpose Defines the structure and validation rules for academic subjects
 * @features Subject categorization, prerequisite tracking, credit hour management
 */

const mongoose = require('mongoose');

/**
 * Subjects Schema Definition
 * @purpose Define the structure and validation rules for academic subjects
 * @features Subject categorization, prerequisite tracking, credit hour management
 */
const subjectsSchema = new mongoose.Schema({
  // Subject Identification
  subject: {
    type: String,
    required: [true, 'Subject code is required'],
    unique: true,
    trim: true,
    uppercase: true,
    maxlength: [10, 'Subject code cannot exceed 10 characters'],
    match: [/^[A-Z]{2,4}\d{3,4}$/, 'Subject code must be in format: CS101, MATH201, etc.'],
    index: true // Create index for faster subject code lookups
  },
  
  // Subject Information
  title: {
    type: String,
    required: [true, 'Subject title is required'],
    trim: true,
    maxlength: [200, 'Subject title cannot exceed 200 characters']
  },
  
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  
  // Academic Information
  creditHours: {
    type: Number,
    required: [true, 'Credit hours is required'],
    min: [1, 'Credit hours must be at least 1'],
    max: [6, 'Credit hours cannot exceed 6 per subject'],
    default: 3
  },
  
  semester: {
    type: String,
    required: [true, 'Semester is required'],
    enum: ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'],
    trim: true
  },
  
  academicYear: {
    type: String,
    required: [true, 'Academic year is required'],
    trim: true,
    match: [/^\d{4}-\d{4}$/, 'Academic year must be in format: 2024-2025']
  },
  
  // Subject Classification
  department: {
    type: String,
    required: [true, 'Department is required'],
    trim: true,
    uppercase: true,
    maxlength: [50, 'Department name cannot exceed 50 characters']
  },
  
  category: {
    type: String,
    required: [true, 'Subject category is required'],
    enum: ['core', 'elective', 'general', 'lab', 'project', 'thesis'],
    lowercase: true,
    default: 'core'
  },
  
  level: {
    type: String,
    required: [true, 'Subject level is required'],
    enum: ['undergraduate', 'graduate', 'doctoral'],
    lowercase: true,
    default: 'undergraduate'
  },
  
  // Course Structure
  theoryHours: {
    type: Number,
    min: [0, 'Theory hours cannot be negative'],
    default: 3
  },
  
  practicalHours: {
    type: Number,
    min: [0, 'Practical hours cannot be negative'],
    default: 0
  },
  
  tutorialHours: {
    type: Number,
    min: [0, 'Tutorial hours cannot be negative'],
    default: 0
  },
  
  // Prerequisites and Dependencies
  prerequisites: [{
    type: String,
    trim: true,
    uppercase: true,
    maxlength: [10, 'Prerequisite subject code cannot exceed 10 characters']
  }],
  
  corequisites: [{
    type: String,
    trim: true,
    uppercase: true,
    maxlength: [10, 'Corequisite subject code cannot exceed 10 characters']
  }],
  
  // Assessment Information
  assessmentMethods: {
    midterm: {
      weight: {
        type: Number,
        min: [0, 'Midterm weight cannot be negative'],
        max: [100, 'Midterm weight cannot exceed 100'],
        default: 30
      },
      duration: {
        type: Number,
        min: [30, 'Midterm duration must be at least 30 minutes'],
        default: 90
      }
    },
    final: {
      weight: {
        type: Number,
        min: [0, 'Final weight cannot be negative'],
        max: [100, 'Final weight cannot exceed 100'],
        default: 40
      },
      duration: {
        type: Number,
        min: [30, 'Final duration must be at least 30 minutes'],
        default: 180
      }
    },
    assignments: {
      weight: {
        type: Number,
        min: [0, 'Assignment weight cannot be negative'],
        max: [100, 'Assignment weight cannot exceed 100'],
        default: 20
      },
      count: {
        type: Number,
        min: [0, 'Assignment count cannot be negative'],
        default: 3
      }
    },
    quizzes: {
      weight: {
        type: Number,
        min: [0, 'Quiz weight cannot be negative'],
        max: [100, 'Quiz weight cannot exceed 100'],
        default: 10
      },
      count: {
        type: Number,
        min: [0, 'Quiz count cannot be negative'],
        default: 2
      }
    }
  },
  
  // Instructor Information
  instructor: {
    name: {
      type: String,
      trim: true,
      maxlength: [100, 'Instructor name cannot exceed 100 characters']
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid instructor email']
    },
    office: {
      type: String,
      trim: true,
      maxlength: [50, 'Office location cannot exceed 50 characters']
    },
    officeHours: {
      type: String,
      trim: true,
      maxlength: [200, 'Office hours cannot exceed 200 characters']
    }
  },
  
  // Schedule Information
  schedule: {
    day: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      trim: true
    },
    time: {
      start: {
        type: String,
        match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Time must be in HH:MM format'],
        trim: true
      },
      end: {
        type: String,
        match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Time must be in HH:MM format'],
        trim: true
      }
    },
    room: {
      type: String,
      trim: true,
      maxlength: [50, 'Room number cannot exceed 50 characters']
    }
  },
  
  // Status Information
  status: {
    type: String,
    enum: ['active', 'inactive', 'archived'],
    default: 'active',
    lowercase: true
  },
  
  // Additional Resources
  resources: {
    textbooks: [{
      title: String,
      author: String,
      edition: String,
      isbn: String,
      required: { type: Boolean, default: true }
    }],
    onlineResources: [String],
    software: [String]
  },
  
  // Learning Outcomes
  learningOutcomes: [{
    type: String,
    trim: true,
    maxlength: [500, 'Learning outcome cannot exceed 500 characters']
  }],
  
  // Course Objectives
  objectives: [{
    type: String,
    trim: true,
    maxlength: [500, 'Course objective cannot exceed 500 characters']
  }]
}, {
  timestamps: true, // Automatically add createdAt and updatedAt fields
  versionKey: false // Disable __v field
});

// Create compound indexes for better query performance
subjectsSchema.index({ department: 1, semester: 1 }); // Index for department semester queries
subjectsSchema.index({ category: 1, level: 1 }); // Index for category and level filtering
subjectsSchema.index({ academicYear: 1, status: 1 }); // Index for academic year and status queries

// Create text index for search functionality
subjectsSchema.index({ title: 'text', description: 'text', learningOutcomes: 'text' });

// Virtual field for total contact hours
subjectsSchema.virtual('totalContactHours').get(function() {
  return this.theoryHours + this.practicalHours + this.tutorialHours;
});

// Virtual field for assessment weight validation
subjectsSchema.virtual('totalAssessmentWeight').get(function() {
  const weights = this.assessmentMethods;
  return weights.midterm.weight + weights.final.weight + 
         weights.assignments.weight + weights.quizzes.weight;
});

// Virtual field for subject code with department
subjectsSchema.virtual('subjectWithDepartment').get(function() {
  return `${this.subject} - ${this.department}`;
});

// Ensure virtual fields are included in JSON output
subjectsSchema.set('toJSON', { virtuals: true });
subjectsSchema.set('toObject', { virtuals: true });

// Pre-save middleware to validate assessment weights
subjectsSchema.pre('save', function(next) {
  // Validate that total assessment weights equal 100%
  const totalWeight = this.totalAssessmentWeight;
  if (totalWeight !== 100) {
    const error = new Error(`Total assessment weights must equal 100%. Current total: ${totalWeight}%`);
    error.name = 'ValidationError';
    return next(error);
  }
  
  // Validate that total contact hours match credit hours (typically 1 credit = 1 hour)
  const expectedContactHours = this.creditHours;
  const actualContactHours = this.totalContactHours;
  
  if (actualContactHours > expectedContactHours * 2) {
    const error = new Error(`Total contact hours (${actualContactHours}) should not exceed 2x credit hours (${expectedContactHours})`);
    error.name = 'ValidationError';
    return next(error);
  }
  
  next();
});

// Pre-save middleware to validate subject code format
subjectsSchema.pre('save', function(next) {
  if (this.isModified('subject')) {
    // Ensure subject code follows standard format: DEPT### or DEPT####
    const subjectCodeRegex = /^[A-Z]{2,4}\d{3,4}$/;
    if (!subjectCodeRegex.test(this.subject)) {
      const error = new Error('Subject code must be in format: CS101, MATH201, etc.');
      error.name = 'ValidationError';
      return next(error);
    }
  }
  next();
});

// Instance method to get subject summary
subjectsSchema.methods.getSubjectSummary = function() {
  return {
    subjectCode: this.subject,
    title: this.title,
    department: this.department,
    category: this.category,
    creditHours: this.creditHours,
    semester: this.semester,
    academicYear: this.academicYear,
    instructor: this.instructor.name,
    totalContactHours: this.totalContactHours,
    status: this.status
  };
};

// Instance method to get assessment breakdown
subjectsSchema.methods.getAssessmentBreakdown = function() {
  return {
    subjectCode: this.subject,
    midterm: `${this.assessmentMethods.midterm.weight}%`,
    final: `${this.assessmentMethods.final.weight}%`,
    assignments: `${this.assessmentMethods.assignments.weight}%`,
    quizzes: `${this.assessmentMethods.quizzes.weight}%`,
    totalWeight: `${this.totalAssessmentWeight}%`
  };
};

// Static method to find subjects by department
subjectsSchema.statics.findByDepartment = function(department) {
  return this.find({ department: department.toUpperCase() });
};

// Static method to find subjects by semester
subjectsSchema.statics.findBySemester = function(semester) {
  return this.find({ semester: semester });
};

// Static method to find core subjects
subjectsSchema.statics.findCoreSubjects = function() {
  return this.find({ category: 'core' });
};

// Static method to find elective subjects
subjectsSchema.statics.findElectiveSubjects = function() {
  return this.find({ category: 'elective' });
};

// Static method to search subjects by text
subjectsSchema.statics.searchSubjects = function(searchText) {
  return this.find({ $text: { $search: searchText } });
};

// Export the Subject model
module.exports = mongoose.model('Subject', subjectsSchema);
