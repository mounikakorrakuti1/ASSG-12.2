# Assignment 2: Blog System with Authors

## Project Description

This project is a RESTful Blog API developed using Node.js, Express.js, MongoDB, and Mongoose.

The application manages Users and Blog Posts with relationships between them. Each post is linked to an author using MongoDB Object References and Mongoose Populate.

The project demonstrates CRUD operations, data relationships, validation, pagination, sorting, population of related data, and REST API development.

---

## Features Implemented

### User Management

- Create User
- Get All Users
- Get User By ID
- Update User Profile

### Blog Post Management

- Create Post
- Get All Posts
- Get Post By ID
- Update Post
- Delete Post

### Author Relationships

- Post linked to User using ObjectId reference
- Mongoose Populate used to fetch author details
- Retrieve user information along with authored posts

### Additional Features

- Pagination
- Sorting
- Validation using Mongoose Schema
- Async/Await implementation
- Error Handling using try-catch
- RESTful API Architecture

---

## Technologies Used

- Node.js
- Express.js
- MongoDB
- MongoDB Compass
- Mongoose
- Postman
- JavaScript

---

## Database Structure

### User Model

Fields:

- name
- email
- bio
- createdAt
- updatedAt

### Post Model

Fields:

- title
- content
- author (Reference to User)
- likes
- createdAt
- updatedAt

---

## API Endpoints

### User Endpoints

#### Create User

```http
POST /api/users
```

#### Get All Users

```http
GET /api/users
```

#### Get User By ID

```http
GET /api/users/:id
```

#### Update User

```http
PUT /api/users/:id
```

---

### Post Endpoints

#### Create Post

```http
POST /api/posts
```

#### Get All Posts

```http
GET /api/posts
```

#### Get Post By ID

```http
GET /api/posts/:id
```

#### Update Post

```http
PUT /api/posts/:id
```

#### Delete Post

```http
DELETE /api/posts/:id
```

#### Like Post

```http
PUT /api/posts/:id/like
```

---

## Project Screenshots

### 1. Create User

![Create User](./screenshots/1.png)

### 2. Create First Post

![Create First Post](./screenshots/2.png)

### 3. Get All Posts with Author Details (Populate)

![Get All Posts](./screenshots/3.png)

### 4. Update User

![Update User](./screenshots/4.png)

### 5. Update Post

![Update Post](./screenshots/5.png)

### 6. Like Post

![Like Post](./screenshots/6.png)

### 7. Delete Post

![Delete Post](./screenshots/7.png)

---

## Steps to Run

### Clone Repository

```bash
git clone https://github.com/mounikakorrakuti1/ASSG-12.2.git
```

### Navigate to Project

```bash
cd ASSG-12.2
```

### Install Dependencies

```bash
npm install
```

### Create .env File

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blog_system
```

### Run Server

```bash
npm run dev
```

### Server Output

```bash
MongoDB Connected
Server running on 5000
```

---

## Concepts Covered

### Node.js

- Modules
- NPM Packages
- Environment Variables

### Express.js

- Routing
- Middleware
- REST APIs
- Request Handling
- Response Handling

### MongoDB

- Collections
- Documents
- CRUD Operations

### Mongoose

- Schemas
- Models
- Validation
- References
- Populate
- Query Methods

### JavaScript

- Async/Await
- Promises
- Arrow Functions
- Object Destructuring
- Error Handling

### API Testing

- Postman
- JSON Requests
- JSON Responses
- Status Codes

---

## Assignment Requirements Covered

✔ User Model

✔ Post Model

✔ User CRUD Operations

✔ Post CRUD Operations

✔ Author Relationships

✔ Populate Author Details

✔ Pagination

✔ Sorting

✔ Validation

✔ Like Count Increment

✔ Async/Await

✔ Try-Catch Error Handling

✔ MongoDB Integration

✔ Postman Testing

✔ MongoDB Compass Verification