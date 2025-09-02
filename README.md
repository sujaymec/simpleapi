# Simple API - Product Management System

A simple Node.js REST API for managing products with MongoDB integration. This API allows you to create and retrieve products with name and details fields.

## Prerequisites

### MongoDB Installation

Before running this API, you need to have MongoDB installed and running on your system.

#### macOS Installation (using Homebrew)

1. **Install Homebrew** (if not already installed):
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

2. **Add MongoDB tap and install**:
   ```bash
   brew tap mongodb/brew
   brew install mongodb-community
   ```

3. **Start MongoDB service**:
   ```bash
   brew services start mongodb-community
   ```

4. **Verify MongoDB is running**:
   ```bash
   mongosh --eval "db.runCommand('ping')"
   ```
   You should see: `{ ok: 1 }`

#### Other Operating Systems

- **Windows**: Download and install from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
- **Linux**: Follow instructions at [MongoDB Installation Guide](https://docs.mongodb.com/manual/installation/)

## Project Setup

1. **Clone or navigate to the project directory**:
   ```bash
   cd /path/to/simpleapi
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the server**:
   ```bash
   node server.js
   ```

   You should see:
   ```
   Server is running on http://localhost:3000
   Connected to MongoDB
   ```

## API Endpoints

### Base URL
```
http://localhost:3000
```

---

## POST - Create Product

### Endpoint
```
POST /api/products
```

### Description
Creates a new product with name and details.

### Request Headers
```
Content-Type: application/json
```

### Request Body
```json
{
  "name": "Product Name",
  "details": "Product Details"
}
```

### Examples

#### Example 1: Create iPhone Product
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "iPhone 15",
    "details": "Latest Apple smartphone with advanced camera features"
  }'
```

**Response:**
```json
{
  "message": "Product created successfully",
  "product": {
    "name": "iPhone 15",
    "details": "Latest Apple smartphone with advanced camera features",
    "_id": "68b67a3a16e9ba3aaa1316e8",
    "__v": 0
  }
}
```

#### Example 2: Create Laptop Product
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "MacBook Pro",
    "details": "Powerful laptop with M3 chip and Retina display"
  }'
```

**Response:**
```json
{
  "message": "Product created successfully",
  "product": {
    "name": "MacBook Pro",
    "details": "Powerful laptop with M3 chip and Retina display",
    "_id": "68b67a4f16e9ba3aaa1316ea",
    "__v": 0
  }
}
```

#### Example 3: Create Book Product
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "JavaScript: The Good Parts",
    "details": "A comprehensive guide to JavaScript programming best practices"
  }'
```

### Error Response (Missing Fields)
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Incomplete Product"
  }'
```

**Response:**
```json
{
  "message": "Both name and details are required",
  "example": {
    "name": "Product Name",
    "details": "Product Details"
  }
}
```

---

## GET - Retrieve Products

### Endpoint 1: Get All Products
```
GET /api/products
```

### Description
Retrieves all products with complete information including MongoDB IDs.

### Example
```bash
curl -X GET http://localhost:3000/api/products
```

**Response:**
```json
{
  "message": "Products retrieved successfully",
  "count": 3,
  "products": [
    {
      "_id": "68b67a3a16e9ba3aaa1316e8",
      "name": "iPhone 15",
      "details": "Latest Apple smartphone with advanced camera features",
      "__v": 0
    },
    {
      "_id": "68b67a4f16e9ba3aaa1316ea",
      "name": "MacBook Pro",
      "details": "Powerful laptop with M3 chip and Retina display",
      "__v": 0
    },
    {
      "_id": "68b67a5216e9ba3aaa1316ec",
      "name": "JavaScript: The Good Parts",
      "details": "A comprehensive guide to JavaScript programming best practices",
      "__v": 0
    }
  ]
}
```

---

### Endpoint 2: Get Product Names and Details (Arrays)
```
GET /api/product-names
```

### Description
Retrieves product names and details as separate arrays (useful for frontend processing).

### Example
```bash
curl -X GET http://localhost:3000/api/product-names
```

**Response:**
```json
{
  "message": "Product names and details retrieved successfully",
  "count": 3,
  "names": [
    "iPhone 15",
    "MacBook Pro",
    "JavaScript: The Good Parts"
  ],
  "details": [
    "Latest Apple smartphone with advanced camera features",
    "Powerful laptop with M3 chip and Retina display",
    "A comprehensive guide to JavaScript programming best practices"
  ]
}
```

## Testing the API

### Quick Test Sequence

1. **Start the server**:
   ```bash
   node server.js
   ```

2. **Add some products**:
   ```bash
   # Add first product
   curl -X POST http://localhost:3000/api/products \
     -H "Content-Type: application/json" \
     -d '{"name": "Test Product 1", "details": "This is a test product"}'
   
   # Add second product
   curl -X POST http://localhost:3000/api/products \
     -H "Content-Type: application/json" \
     -d '{"name": "Test Product 2", "details": "Another test product"}'
   ```

3. **Retrieve all products**:
   ```bash
   curl -X GET http://localhost:3000/api/products
   ```

4. **Get names and details arrays**:
   ```bash
   curl -X GET http://localhost:3000/api/product-names
   ```

## Project Structure

```
simpleapi/
├── models/
│   └── product.js          # MongoDB Product schema
├── node_modules/           # Dependencies
├── package.json            # Project dependencies
├── package-lock.json       # Lock file
├── server.js              # Main server file
└── README.md              # This file
```

## Database

- **Database Name**: `yourDatabaseName`
- **Collection**: `products`
- **Schema**: 
  ```javascript
  {
    name: String,      // Product name (required)
    details: String    // Product details (required)
  }
  ```

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**:
   - Ensure MongoDB is running: `brew services start mongodb-community`
   - Check if MongoDB is accessible: `mongosh --eval "db.runCommand('ping')"`

2. **Port Already in Use**:
   - Check if port 3000 is occupied: `lsof -i :3000`
   - Kill the process or change the PORT in server.js

3. **Cannot POST /api/products**:
   - Ensure the server is running
   - Check that you're sending proper JSON with Content-Type header

### Dependencies

The project uses:
- **express**: Web framework
- **mongoose**: MongoDB object modeling
- **Node.js**: JavaScript runtime

## License

This is a simple educational project for learning Node.js and MongoDB integration.
