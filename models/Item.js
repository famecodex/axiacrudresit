const mongoose = require('mongoose');

// Define schema (structure of a document in MongoDB)
const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,   // name must be provided
    trim: true        // remove extra spaces
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create model (links schema with MongoDB collection "items")
const Item = mongoose.model('Item', itemSchema);

module.exports = Item;
