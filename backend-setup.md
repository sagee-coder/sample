# Express.js Server with MongoDB Setup

This is a Node.js Express server application that uses MongoDB as the database with Mongoose ODM.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (version 16 or higher) - [Download from nodejs.org](https://nodejs.org/)
- **MongoDB** - You can use:
  - MongoDB Atlas (cloud database) - [Sign up at mongodb.com](https://www.mongodb.com/atlas)
  - Local MongoDB installation - [Download from mongodb.com](https://www.mongodb.com/try/download/community)

## Project Structure

```
server/
├── index.js          # Main server file
├── package.json      # Dependencies and scripts
├── models/
│   └── User.js       # User model schema
└── README.md         # This file
```

## Installation

1. **Navigate to the server directory:**

   ```bash
   cd server
   ```
2. **Initialize the project**

    ```bash
    npm init -y
    ```
    

3. **Install dependencies:**

   ```bash
   npm install
   ```

   This will install all the required packages:
   - `express` - Web framework for Node.js
   - `mongoose` - MongoDB object modeling
   - `mongodb` - MongoDB Database
   - `cors` - Cross-origin resource sharing
   - `nodemon` - Development server with auto-restart

# Update Package.json file

Update the `package.json` file to include the scripts and module type:

```json
{
  "name": "server",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "dev": "nodemon index.js",
    "start": "node index.js"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "module",
  "dependencies": {
    "cors": "^2.8.6",
    "express": "^5.2.1",
    "mongoose": "^7.0.0",
    "nodemon": "^3.1.11"
}
```

## Running the Server

### Development Mode

To run the server in development mode with auto-restart:

```bash
npm run dev
```

### Production Mode

To run the server in production mode:

```bash
npm start
```

The server will start on `http://localhost:3000` by default.

## API Endpoints

The server provides the following REST API endpoints:

### GET /

- **Description:** Health check endpoint
- **Response:** `{ "message": "Hello World!", "status": 200 }`

### POST /user-add

`Note: In MongoDB, the Atlas tab will only show data when it is inserted, so we need to create a POST route to insert data.`

- **Description:** Create a new user 
- **Request Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepassword"
  }
  ```
- **Response (Success):** `{ "message": "User created successfully." }`
- **Response (Error):** `{ "message": "All fields are required." }` or `{ "message": "Error creating user." }`

### GET /users

- **Description:** Get all users
- **Response:** Array of user objects

## User Model

The User model has the following schema:

```javascript
{
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
}
```

## CORS Configuration

The server is configured to accept requests from `http://localhost:5173` (typical Vite development server port) with the following methods:

- GET
- POST
- DELETE
- PATCH



## Troubleshooting

### Common Issues:

1. **MongoDB Connection Error:**
   - Verify your MongoDB URI is correct
   - Check if your IP address is whitelisted in MongoDB Atlas
   - Ensure your MongoDB cluster is running

2. **CORS Errors:**
   - Check the `corsOptions` in `index.js`
   - Ensure the frontend is running on the allowed origin


## Dependencies

- **express:** ^5.2.1 - Fast, unopinionated web framework
- **mongoose:** ^9.1.5 - MongoDB object modeling tool
- **cors:** ^2.8.6 - Cross-origin resource sharing
- **nodemon:** ^3.1.11 - Development utility for auto-restarting
