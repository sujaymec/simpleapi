const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String, // The only column you want to retrieve
  // Other columns, like `price`, will be ignored by the API route
  // price: Number,
  details: String
});

module.exports = mongoose.model('Product', productSchema);
