# User Registration Form

A full-stack application with React frontend and Node.js/MySQL backend for user registration.

## Features

- React frontend with modern UI
- Form validation and error handling
- Node.js/Express backend
- MySQL database integration
- Responsive design

## Form Fields

- First Name
- Last Name  
- Country (dropdown)
- Gender (radio buttons)
- Professional Background (textarea)
- Message (textarea)

## Setup Instructions

### Prerequisites

- Node.js installed
- MySQL installed and running

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create database:
   ```sql
   mysql -u root -p < database.sql
   ```

4. Configure `.env` file (update with your MySQL credentials):
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=user_registration
   PORT=5000
   ```

5. Start the backend server:
   ```bash
   npm start
   ```

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

## Usage

1. Make sure MySQL is running
2. Start the backend server (port 5000)
3. Start the frontend server (port 3000)
4. Open http://localhost:3000 in your browser
5. Fill out the form and submit

## API Endpoints

- `POST /api/users` - Submit user registration
- `GET /api/users` - Get all registered users

## Database Schema

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  lastname VARCHAR(255) NOT NULL,
  country VARCHAR(100) NOT NULL,
  gender ENUM('male', 'female', 'other') NOT NULL,
  professional_background TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
