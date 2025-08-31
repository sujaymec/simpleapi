const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/product'); // Import the Product model

const app = express();
const PORT = 3000;

// Hardcode your MongoDB connection string here.
// Replace `<your-mongodb-uri>` and `<your-database-name>`
const MONGO_URI = 'mongodb://localhost:27017/yourDatabaseName';

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// API endpoint to get a single column
app.get('/api/product-names', async (req, res) => {
  try {
    // The .select('name -_id') method retrieves only the 'name' field
    // and explicitly excludes the default '_id' field.
    const products = await Product.find({}).select('name -_id');
    const productD = await Product.find({}).select('details -_id');

    // Extract the names into a simple array
    const productNames = products.map(product => product.name);
    const productDetails = productD.map(product => product.details);


    res.status(200).json([productNames, productDetails]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
