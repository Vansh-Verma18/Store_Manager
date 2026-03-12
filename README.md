# Store Manager API

Store Manager API is a backend project for managing store inventory and products using Node.js, Express.js, and MongoDB.

## Features

- Add, view, update, and delete products
- Search products by name
- Filter products by category
- Enforce schema-level and request-level validation
- Use proper HTTP status codes
- Centralized error handling
- Async/await for database operations
- Ready for GitHub and Render deployment

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

## Project Structure

```text
Store_Manager/
|-- src/
|   |-- config/
|   |   -- db.js
|   |-- controllers/
|   |   -- productController.js
|   |-- middleware/
|   |   |-- errorHandler.js
|   |   |-- notFound.js
|   |   -- validateProduct.js
|   |-- models/
|   |   -- Product.js
|   |-- routes/
|   |   -- productRoutes.js
|   |-- app.js
|   -- server.js
|-- .env.example
|-- .gitignore
|-- package.json
|-- README.md
-- render.yaml
```

## Product Fields

Each product includes:

- id
- productName
- productCode
- category
- supplierName
- quantityInStock
- reorderLevel
- unitPrice
- manufactureDate
- productType
- status

## Validation Rules

- productName: required
- productCode: required and unique
- supplierName: required
- quantityInStock: non-negative number
- reorderLevel: number greater than 0
- unitPrice: positive number
- status: defaults to `Available`

## API Endpoints

### Health Check

- `GET /` -> server status

### Products

- `POST /api/products` -> create a new product
- `GET /api/products` -> get all products
- `GET /api/products/:id` -> get product by id
- `PUT /api/products/:id` -> update product details
- `DELETE /api/products/:id` -> delete a product
- `GET /api/products/search?name=xyz` -> search product by name
- `GET /api/products/category?cat=xyz` -> filter products by category

## Example Request Body

```json
{
  "productName": "Wireless Mouse",
  "productCode": "ELEC-1001",
  "category": "Electronics",
  "supplierName": "Tech Distributors",
  "quantityInStock": 50,
  "reorderLevel": 10,
  "unitPrice": 799,
  "manufactureDate": "2025-10-12",
  "productType": "Non-Perishable",
  "status": "Available"
}
```

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file using `.env.example`.

3. Start the development server:

```bash
npm run dev
```

4. Start the production server:

```bash
npm start
```

## Expected HTTP Status Codes

- `200` Success
- `201` Created
- `400` Bad Request
- `404` Not Found
- `500` Server Error

## Submission Notes

For your report/PDF, include:

- Source code screenshots
- API output screenshots
- Postman request screenshots
- MongoDB product storage screenshots
- Render deployment success screenshot
- GitHub repository link
- Render deployment link

## Render Deployment

1. Push this project to GitHub.
2. Create a MongoDB Atlas database and copy the connection string.
3. Create a new Render Web Service from the GitHub repository.
4. Add `MONGODB_URI` as an environment variable in Render.
5. Deploy using the included `render.yaml` or manual settings.

## Author

Prepared for the AI308B practical store inventory backend case study.