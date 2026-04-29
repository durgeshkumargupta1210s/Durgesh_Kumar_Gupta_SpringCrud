# Student Management Frontend

A modern React application for managing students, with a clean UI to interact with the Student Management REST API backend.

## Features

- 📋 View all students in a responsive table
- ➕ Create new students with validation
- ✏️ Edit existing student information
- 🗑️ Delete students with confirmation
- 🎨 Modern UI with gradient design
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Real-time error handling

## Tech Stack

- React 18
- Axios (HTTP client)
- CSS3 with gradients and animations
- JavaScript ES6+

## Prerequisites

- Node.js (v14+)
- npm
- Spring Boot backend running on `http://localhost:8080`

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Make Sure Backend is Running
```bash
# In another terminal
cd backend
mvn spring-boot:run
```

### 3. Start Frontend
```bash
npm start
```

The app will open at `http://localhost:3000`

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── StudentForm.js
│   │   ├── StudentForm.css
│   │   ├── StudentList.js
│   │   └── StudentList.css
│   ├── services/
│   │   └── StudentService.js      # API communication
│   ├── App.js                     # Main component
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## API Integration

The frontend connects to backend at: `http://localhost:8080/api/students`

Edit `src/services/StudentService.js` to change the API URL:
```javascript
const API_BASE_URL = 'http://localhost:8080/api/students';
```

## Available Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## How to Use

1. **View Students** - All students display in a table when the page loads
2. **Add Student** - Click "Add New Student" button to open the form
3. **Edit Student** - Click "Edit" button on any student row
4. **Delete Student** - Click "Delete" button to remove a student
5. **Form Validation** - Name, email, and course are required fields

## Form Validation

- **Name**: Required, any text
- **Email**: Required, must be valid email format
- **Course**: Required, any text

## Troubleshooting

### Backend Connection Error
If you see connection error:
1. Check backend is running on `http://localhost:8080`
2. Make sure the database is set up and connected
3. Check backend CORS is enabled for `http://localhost:3000`

### Port 3000 Already in Use
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Modules Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Styling

The app uses:
- Gradient background (purple to violet)
- Clean card-based layout
- Hover effects on buttons
- Responsive table design
- Smooth animations

## License

MIT License
