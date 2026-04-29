# Spring Boot JDBC CRUD Application - Setup Guide

## Project Overview
This is a Spring Boot application that implements CRUD operations for a Student management system using JDBC (no ORM).

## Architecture
- **Controller**: REST API endpoints (`StudentController`)
- **Service**: Business logic layer (`StudentService`)
- **Repository**: Data access layer using JdbcTemplate (`StudentRepository`)
- **Model**: Student entity class

## Prerequisites
1. PostgreSQL installed and running
2. Java 21 or higher
3. Maven 3.6+

## Database Setup

### Step 1: Create the Database
Open PostgreSQL command line and run:

```sql
CREATE DATABASE student_db;
```

### Step 2: Create the Students Table
Connect to the database and run the schema:

```sql
\c student_db

CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    course VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_email ON students(email);
```

Alternatively, you can use the provided `schema.sql` file located in `src/main/resources/`.

## Configuration

Update the database credentials in `application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/student_db
spring.datasource.username=your_postgres_username
spring.datasource.password=your_postgres_password
```

## Running the Application

### Build the Project
```bash
mvn clean install
```

### Run the Application
```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8080/api`

## REST API Endpoints

### 1. Create a Student
**POST** `/api/students`

Request Body:
```json
{
    "name": "Alice Wilson",
    "email": "alice@example.com",
    "course": "Web Development"
}
```

Response: `Student created successfully` (201 Created)

### 2. Get All Students
**GET** `/api/students`

Response:
```json
[
    {
        "id": 1,
        "name": "John Doe",
        "email": "john@example.com",
        "course": "Java Development"
    },
    ...
]
```

### 3. Get Student by ID
**GET** `/api/students/{id}`

Example: `GET /api/students/1`

Response:
```json
{
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "course": "Java Development"
}
```

### 4. Update a Student
**PUT** `/api/students/{id}`

Example: `PUT /api/students/1`

Request Body:
```json
{
    "name": "John Updated",
    "email": "john.updated@example.com",
    "course": "Advanced Java"
}
```

Response: `Student updated successfully` (200 OK)

### 5. Delete a Student
**DELETE** `/api/students/{id}`

Example: `DELETE /api/students/1`

Response: `Student deleted successfully` (200 OK)

## Testing with cURL

### Create a Student
```bash
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Student","email":"test@example.com","course":"Testing"}'
```

### Get All Students
```bash
curl http://localhost:8080/api/students
```

### Get Student by ID
```bash
curl http://localhost:8080/api/students/1
```

### Update a Student
```bash
curl -X PUT http://localhost:8080/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name","email":"updated@example.com","course":"Updated Course"}'
```

### Delete a Student
```bash
curl -X DELETE http://localhost:8080/api/students/1
```

## Project Structure

```
src/
├── main/
│   ├── java/
│   │   └── com/example/demo/
│   │       ├── DemoApplication.java          (Main Application Class)
│   │       ├── controller/
│   │       │   └── StudentController.java    (REST API Endpoints)
│   │       ├── service/
│   │       │   └── StudentService.java       (Business Logic)
│   │       ├── repository/
│   │       │   └── StudentRepository.java    (JDBC Data Access)
│   │       └── model/
│   │           └── Student.java              (Entity Class)
│   └── resources/
│       ├── application.properties             (Configuration)
│       └── schema.sql                        (Database Schema)
└── test/
    └── java/
        └── com/example/demo/
            └── DemoApplicationTests.java
```

## Technologies Used

- **Spring Boot 4.0.6**
- **Java 21**
- **PostgreSQL**
- **Spring JDBC**
- **Lombok** (for @Data, @NoArgsConstructor, @AllArgsConstructor)
- **Maven**

## Key Features

✅ CRUD Operations using JDBC  
✅ RESTful API Endpoints  
✅ Layered Architecture (Controller → Service → Repository)  
✅ Error Handling  
✅ Database Connection Pooling (HikariCP)  
✅ Manual SQL Query Management (No ORM)  

## Notes

- The application uses JdbcTemplate for database operations
- Email field has a unique constraint to prevent duplicates
- Primary key is auto-generated using SERIAL
- Proper HTTP status codes are returned (201 for CREATE, 200 for OK, 404 for NOT FOUND)
- Database credentials should be updated in `application.properties` before running

---

For more information on Spring Boot and JDBC, visit:
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring JDBC Reference](https://spring.io/guides/gs/relational-data-access/)
