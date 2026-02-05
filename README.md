# College-Management-System# College Management System API

A RESTful API built with AdonisJS v6 and PostgreSQL for managing college data including students, departments, sections, and academic performance.

## 🚀 Tech Stack

- **Framework:** AdonisJS v6
- **Database:** PostgreSQL 17
- **ORM:** Lucid ORM
- **Authentication:** JWT (Access Tokens)
- **Language:** TypeScript

## 📋 Features

- ✅ JWT Authentication (Login/Logout)
- ✅ Student Management (CRUD with filters)
- ✅ Marks/Grades Entry
- ✅ Analytics (Section strength, Department strength, Student performance)
- ✅ Complex relational queries
- ✅ Input validation and error handling

## 🗄️ Database Schema

The system models a college hierarchy:
```
College
  └── Department (CSE, ECE, MECH)
       └── Year (1, 2, 3, 4)
            └── Section (A, B, C)
                 └── Students
                      └── Marks (in Subjects)
```

### Entity Relationship Diagram

![Database Schema](./database-schema.png)

### Tables:
- `colleges` - College information
- `departments` - Academic departments
- `years` - Year levels (1st, 2nd, 3rd, 4th)
- `sections` - Class sections
- `students` - Student records
- `subjects` - Course subjects
- `marks` - Student marks/grades
- `users` - Admin/Professor accounts (not shown in diagram)
- `tokens` - JWT tokens (not shown in diagram)

### Key Relationships:
- **College → Departments**: One-to-Many (1:N)
- **College → Years**: One-to-Many (1:N)
- **Department → Sections**: One-to-Many (1:N)
- **Year → Sections**: One-to-Many (1:N)
- **Section → Students**: One-to-Many (1:N)
- **Student → Marks**: One-to-Many (1:N)
- **Subject → Marks**: One-to-Many (1:N)
- **Department → Subjects**: One-to-Many (1:N)
- **Year → Subjects**: One-to-Many (1:N)

### Constraints:
- ✅ `UNIQUE(student_id, subject_id)` on marks - prevents duplicate entries
- ✅ `CASCADE DELETE` on all foreign keys
- ✅ `UNIQUE(roll_number, email, subject code)`

## ⚙️ Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/SharathKasthala/College-Management-System
cd college-management
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Create a `.env` file in the root directory:
```env
TZ=UTC
PORT=3333
HOST=0.0.0.0
LOG_LEVEL=info
APP_KEY=<your-app-key>
NODE_ENV=development

DB_HOST=127.0.0.1
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password_here
DB_DATABASE=college_db
```

4. **Create database**
```bash
psql -U postgres
CREATE DATABASE college_db;
\q
```

5. **Run migrations**
```bash
node ace migration:run
```

6. **Seed the database**
```bash
node ace db:seed --files=database/seeders/college_seeder.ts
node ace db:seed --files=database/seeders/department_seeder.ts
node ace db:seed --files=database/seeders/year_seeder.ts
node ace db:seed --files=database/seeders/section_seeder.ts
node ace db:seed --files=database/seeders/student_seeder.ts
node ace db:seed --files=database/seeders/subject_seeder.ts
node ace db:seed --files=database/seeders/mark_seeder.ts
node ace db:seed --files=database/seeders/user_seeder.ts
```

7. **Start the server**
```bash
node ace serve --watch
```

The server will start at `http://localhost:3333`

## 📚 API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/login` | Login and get JWT token | No |
| POST | `/logout` | Logout and invalidate token | Yes |

**Login Credentials:**
- Email: `admin@sicet.edu`
- Password: `admin123`

### Students

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/students` | Get all students | Yes |
| GET | `/students?dept=CSE&year=2` | Filter students by department and/or year | Yes |
| GET | `/students/:id` | Get single student | Yes |
| POST | `/students` | Create new student | Yes |
| PUT | `/students/:id` | Update student | Yes |
| DELETE | `/students/:id` | Delete student | Yes |

### Marks

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/marks/:id` | Get mark record | Yes |
| POST | `/marks` | Add marks for student | Yes |
| PUT | `/marks/:id` | Update marks | Yes |
| DELETE | `/marks/:id` | Delete mark record | Yes |

### Analytics

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/analytics/section/:id/count` | Get student count in section | Yes |
| GET | `/analytics/department/:id/count` | Get student count in department | Yes |
| GET | `/analytics/year/:id/count` | Get student count in year | Yes |
| GET | `/analytics/student/:id/performance` | Get student performance report | Yes |

## 🧪 Testing with Postman

1. Import the Postman collection: `college-management-api.postman_collection.json`
2. **Login first** to get authentication token:
   - Use the `Login` request
   - Copy the token from response
3. Add token to other requests:
   - Authorization tab → Type: `Bearer Token`
   - Paste the token
4. Test all endpoints

## 📦 Project Structure
```
college-management/
├── app/
│   ├── controllers/          # Request handlers
│   │   ├── auth_controller.ts
│   │   ├── students_controller.ts
│   │   ├── marks_controller.ts
│   │   └── analytics_controller.ts
│   └── models/              # Database models
│       ├── college.ts
│       ├── department.ts
│       ├── year.ts
│       ├── section.ts
│       ├── student.ts
│       ├── subject.ts
│       ├── mark.ts
│       └── user.ts
├── database/
│   ├── migrations/          # Database schema
│   └── seeders/            # Sample data
├── start/
│   └── routes.ts           # API routes
├── .env                    # Environment variables
└── README.md              # This file
```

## 🔑 Key Features Implemented

### Input Validation
- Required field validation
- Marks range validation (0 to totalMarks)
- Duplicate entry prevention
- Foreign key validation

### Error Handling
- Proper HTTP status codes
- Descriptive error messages
- Not found handling
- Unauthorized access handling

### Database Design
- Normalized schema
- Foreign key constraints
- Cascade deletions
- Unique constraints

### Clean API Responses
- Formatted JSON responses
- Only necessary data returned
- Consistent response structure

## 👨‍💻 Author

**Sharath Chandra Kasthala**

## 📄 License

This project is created as part of a technical assignment.
