const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/product'); // Import the Product model

const app = express();
const PORT = 3000;

// Middleware to parse JSON requests
app.use(express.json());

// Hardcode your MongoDB connection string here.
// Replace `<your-mongodb-uri>` and `<your-database-name>`
const MONGO_URI = 'mongodb://localhost:27017/yourDatabaseName';

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// POST API endpoint to insert data
app.post('/api/products', async (req, res) => {
  try {
    const { name, details } = req.body;
    
    // Validate required fields
    if (!name || !details) {
      return res.status(400).json({ 
        message: 'Both name and details are required',
        example: { name: 'Product Name', details: 'Product Details' }
      });
    }

    // Create new product
    const newProduct = new Product({
      name: name,
      details: details
    });

    // Save to database
    const savedProduct = await newProduct.save();
    
    res.status(201).json({
      message: 'Product created successfully',
      product: savedProduct
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET API endpoint to retrieve all products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({});
    
    res.status(200).json({
      message: 'Products retrieved successfully',
      count: products.length,
      products: products
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET API endpoint to get only names and details in arrays (keeping your original functionality)
app.get('/api/product-names', async (req, res) => {
  try {
    // Get all products with both name and details
    const products = await Product.find({}).select('name details -_id');

    // Extract names and details into separate arrays
    const productNames = products.map(product => product.name);
    const productDetails = products.map(product => product.details);

    res.status(200).json({
      message: 'Product names and details retrieved successfully',
      count: products.length,
      names: productNames,
      details: productDetails
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
