# School Management API
A RESTful Node.js API for managing schools, built with **Express.js** and **PostgreSQL**.  
Supports CRUD operations for schools and is ready for deployment on **Render** or any Node.js hosting service.

## Features
- **Create** a new school with name, address, latitude, and longitude.
- **Retrieve** all schools or a specific school by ID.
- **Update** school details.
- **Delete** schools.
- **Environment variable support** for database credentials.
- **Ready for production** deployment with SSL-enabled PostgreSQL connections.

## Tech Stack
- **Node.js** (v18+)
- **Express.js**
- **PostgreSQL** with `pg` package
- **dotenv** for configuration
- **CORS** enabled

## Installation
1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/school-management-api.git
   cd school-management-api

2. **Install dependencies**
npm install

3. **Set up environment variables**
Create a .env file in the project root:
env
DATABASE_URL=postgresql://<username>:<password>@<host>:<port>/<database>
PORT=3000
4. **Run locally**
npm run dev
or
npm start

**API Endpoints**
Base URL:
/api/schools

1. Create a school
POST /api/schools
{
  "name": "ABC International School",
  "address": "123 Main Street",
  "latitude": 28.7041,
  "longitude": 77.1025
}

2. Get all schools
GET /api/schools

3. Get a school by ID
GET /api/schools/:id

4. Update a school
PUT /api/schools/:id
{
  "name": "Updated School",
  "address": "456 Park Avenue",
  "latitude": 28.7041,
  "longitude": 77.1025
}

5. Delete a school
DELETE /api/schools/:id

## Author:
Kartik Sharma