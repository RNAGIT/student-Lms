# # 🎓 SCU Student Management System

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-14+-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green.svg)](https://www.mongodb.com/atlas)
[![Express.js](https://img.shields.io/badge/Express.js-4.18+-blue.svg)](https://expressjs.com/)

## 📋 About

A comprehensive, professional student management system for Santa Clara University (SCU) built with modern web technologies. This full-stack application provides a complete solution for managing student records, academic performance, and administrative tasks with a beautiful, responsive user interface.

### 🌟 Key Highlights

- **Modern Architecture**: Built with Node.js, Express.js, and MongoDB
- **Responsive Design**: Mobile-first approach with professional UI/UX
- **Real-time Analytics**: Interactive dashboards with Chart.js
- **RESTful API**: Clean, well-documented API endpoints
- **Database Integration**: MongoDB Atlas with local fallback
- **Professional UI**: Modern, accessible interface with dark/light themes
- **Mobile Optimized**: Touch-friendly interface for all devices

## 🚀 Features

### Backend Features
- **RESTful API**: Complete CRUD operations for students, results, and subjects
- **Data Validation**: Comprehensive input validation and error handling
- **Database Models**: Well-structured Mongoose schemas with relationships
- **Environment Configuration**: Secure configuration management
- **Error Handling**: Robust error handling with meaningful messages
- **API Documentation**: Self-documenting API with clear endpoints

### Frontend Features
- **Modern Dashboard**: Professional analytics dashboard with real-time data
- **Mobile-First Design**: Responsive design that works on all devices
- **Professional UI Components**: Modern, accessible interface elements
- **Advanced Search**: Powerful search functionality across all fields
- **Interactive Charts**: Data visualization with Chart.js
- **Form Validation**: Client-side and server-side validation
- **Touch Gestures**: Mobile-friendly navigation and interactions

### Student Management System
- **Student Registration**: Complete student enrollment process
- **Academic Records**: Track courses, subjects, and academic progress
- **Performance Analytics**: Comprehensive academic performance tracking
- **Exam Management**: Handle exam results and grade calculations
- **Search & Filter**: Advanced search capabilities across all data
- **Data Export**: Export capabilities for reporting and analysis

### Performance & Accessibility
- **Fast Loading**: Optimized for quick page loads and smooth interactions
- **SEO Friendly**: Proper meta tags and semantic HTML structure
- **Accessibility**: WCAG compliant with screen reader support
- **Cross-Browser**: Compatible with all modern browsers
- **Progressive Enhancement**: Works without JavaScript for basic functionality

## 🛠️ Tech Stack

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database with Mongoose ODM
- **MongoDB Atlas**: Cloud database service
- **dotenv**: Environment variable management
- **CORS**: Cross-origin resource sharing

### Frontend
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)**: Modern JavaScript with async/await
- **jQuery**: DOM manipulation and AJAX requests
- **Chart.js**: Interactive data visualization
- **Font Awesome**: Professional icon library

### Development Tools
- **Nodemon**: Development server with auto-restart
- **Concurrently**: Run multiple processes simultaneously
- **Git**: Version control and collaboration

## 🚀 Quick Start

### Prerequisites
- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)
- MongoDB (local installation or Atlas account)

### One-Command Setup
```bash
# Clone the repository
git clone https://github.com/RNAGIT/student-Lms.git
cd student-Lms

# Install dependencies and start the application
npm install && npm run start:full
```

### Manual Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/RNAGIT/student-Lms.git
   cd student-Lms
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   # Create .env file in the root directory
   echo "MONGODB_URI=your_mongodb_connection_string" > .env
   echo "BACKEND_PORT=3000" >> .env
   echo "FRONTEND_PORT=8080" >> .env
   ```

4. **Database Setup**
   ```bash
   # Seed the database with sample data
   npm run db:setup
   ```

5. **Start the Application**
   ```bash
   # Start both backend and frontend servers
   npm run start:full
   
   # Or start them separately
   npm run server    # Backend only (port 3000)
   npm run frontend  # Frontend only (port 8080)
   ```

6. **Access the Application**
   - Frontend: http://localhost:8080
   - Backend API: http://localhost:3000
   - API Documentation: http://localhost:3000/health

## 📁 Project Structure

```
student-Lms/
├── backend/                 # Backend API server
│   ├── models/             # Database models
│   │   ├── student.model.js
│   │   ├── results.model.js
│   │   └── subjects.model.js
│   └── index.js            # Main server file
├── frontend/               # Frontend application
│   ├── CSS/               # Stylesheets
│   │   ├── professional.css
│   │   └── mobile-optimizations.css
│   ├── JavaScript/        # Client-side scripts
│   │   └── mobile-menu.js
│   ├── HomePage.html      # Main dashboard
│   ├── InsertStudent.html # Student registration
│   ├── Dashboard.html     # Analytics dashboard
│   └── server.js          # Frontend server
├── database/              # Database utilities
│   └── database-setup.js  # Database seeding script
├── package.json           # Project dependencies
├── .env                   # Environment variables
├── .gitignore            # Git ignore rules
├── LICENSE               # MIT License
└── README.md             # Project documentation
```

## 🔗 API Endpoints

### Students
- `GET /students` - Get all students
- `GET /students/:id` - Get student by ID
- `GET /students/search/:field/:value` - Search students
- `POST /students` - Create new student
- `PUT /students/:id` - Update student
- `DELETE /students/:id` - Delete student

### Results
- `GET /results` - Get all results
- `GET /results/:id` - Get results by student ID
- `POST /results` - Create new result

### Subjects
- `GET /subjects` - Get all subjects

### System
- `GET /health` - Health check endpoint

## 📱 Mobile Features

- **Responsive Design**: Optimized for all screen sizes
- **Touch Gestures**: Swipe navigation and touch-friendly controls
- **Mobile Menu**: Collapsible sidebar with hamburger menu
- **Performance**: Optimized for mobile devices
- **Accessibility**: Screen reader support and keyboard navigation

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface
- **Interactive Charts**: Real-time data visualization
- **Form Validation**: Comprehensive input validation
- **Loading States**: Smooth loading indicators
- **Error Handling**: User-friendly error messages
- **Success Feedback**: Clear success notifications

## 🔧 Configuration

### Environment Variables
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
BACKEND_PORT=3000
FRONTEND_PORT=8080
NODE_ENV=development
```

### Database Configuration
- **Local MongoDB**: `mongodb://localhost:27017/SCUStudents`
- **MongoDB Atlas**: Use connection string from Atlas dashboard
- **Fallback**: Automatic fallback to local if Atlas fails

## 📊 Sample Data

The system includes sample data for demonstration:
- **Students**: John Smith, Emily Johnson
- **Subjects**: CS101 (Computer Science), MATH201 (Calculus I)
- **Results**: Sample exam results and grades

## 🚀 Deployment

### Local Development
```bash
npm run dev          # Development mode with auto-restart
npm run start:full   # Production mode
```

### Production Deployment
1. Set up MongoDB Atlas cluster
2. Configure environment variables
3. Deploy to your preferred hosting platform
4. Set up SSL certificates
5. Configure domain and DNS

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **RNAGIT** - *Initial work* - [RNAGIT](https://github.com/RNAGIT)

## 🙏 Acknowledgments

- Santa Clara University for inspiration
- MongoDB for excellent database service
- Chart.js for beautiful data visualization
- Font Awesome for professional icons
- The open-source community for amazing tools

## 📞 Support

For support, email support@scu.edu or create an issue in this repository.

## 🔄 Changelog

### Version 1.0.0
- Initial release
- Complete student management system
- Professional UI/UX design
- Mobile-responsive interface
- RESTful API with MongoDB integration
- Analytics dashboard with charts
- Comprehensive documentation

---

**Built with ❤️ for Santa Clara University**
