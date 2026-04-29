# Student Management System - Fresh Clean Setup

A full-stack Student Management application with React frontend and Spring Boot backend.

## 🚀 Quick Start

### Backend (Already Running!)
```
The backend is running on: http://localhost:8080/api
```

**API Endpoints:**
- `GET /api/students` - Get all students
- `GET /api/students/1` - Get student by ID
- `POST /api/students` - Create student
- `PUT /api/students/1` - Update student
- `DELETE /api/students/1` - Delete student

### Frontend
```bash
# In a new terminal
cd frontend
npm start
```

The frontend will open at: **http://localhost:3001**

## 📊 Student Object Structure
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "course": "Computer Science"
}
```

## 🏗️ Architecture

```
demo/
├── frontend/                 # React application (port 3001)
│   ├── src/
│   └── package.json
└── demo/                     # Spring Boot backend (port 8080)
    ├── src/
    ├── pom.xml
    └── target/demo-0.0.1-SNAPSHOT.jar
```

## 💾 Database
- **Type**: H2 (In-Memory)
- **Auto-Initialize**: Yes, with sample data
- **Sample Students**: 3 pre-loaded students

## ⚙️ Configuration
- **Backend Port**: 8080
- **Frontend Port**: 3001
- **Context Path**: /api
- **CORS**: Enabled for localhost:3000, localhost:3001

## 🔧 Rebuild Backend (If Needed)
```bash
cd demo
mvnw.cmd clean package -DskipTests
java -jar target/demo-0.0.1-SNAPSHOT.jar
```

## ✨ Features
✅ View all students
✅ Create new students  
✅ Edit existing students
✅ Delete students
✅ Form validation
✅ Error handling
✅ Responsive UI

## 🛠️ Tech Stack
- **Frontend**: React 18, Axios, CSS3
- **Backend**: Spring Boot 4.0.6, JDBC, H2 Database
- **Language**: Java 21, JavaScript ES6+

---

**Enjoy!** 🎉
