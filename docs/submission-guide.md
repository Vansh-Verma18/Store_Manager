# Submission Guide

## What This Project Covers

This backend project satisfies the practical requirements shown in the question paper:

- Express.js backend setup
- MongoDB integration using Mongoose
- dotenv for environment variables
- `express.json()` middleware
- Product schema with required validations
- CRUD API endpoints
- Search by product name
- Filter by category
- Proper HTTP status codes
- Centralized error handling middleware
- Async/await database operations
- Render deployment support

## Recommended Report Sections

1. Title page
2. Problem statement
3. Technologies used
4. Project folder structure
5. Database schema explanation
6. API endpoint explanation
7. Code screenshots
8. Postman request and response screenshots
9. MongoDB collection screenshots
10. Render deployment screenshot
11. GitHub repository link
12. Render deployment link

## Screenshots You Should Capture

- VS Code project structure
- Product schema code
- Product controller code
- Routes file
- Terminal showing server running
- Postman create product request and response
- Postman get all products response
- Postman search by name response
- Postman category filter response
- MongoDB collection documents
- Render successful deployment page

## Deployment Steps

1. Create a GitHub repository.
2. Push this project to the GitHub repository.
3. Create a MongoDB Atlas cluster.
4. Add a database user and whitelist your IP or allow access if needed.
5. Copy the MongoDB connection string into Render as `MONGODB_URI`.
6. Create a Render Web Service using the GitHub repo.
7. Verify the deployed health endpoint and product endpoints.

## Quick Viva Notes

- `201` is used when a product is created.
- `200` is used for successful fetch, update, and delete operations.
- `400` is used for bad input, invalid IDs, validation failures, or missing query parameters.
- `404` is used when the route or product does not exist.
- `500` is reserved for unexpected server errors.