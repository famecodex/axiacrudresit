const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');

// Test Route
router.get('/', (req, res) => {
    res.send('Express + MongoDB CRUD app is running');
});

// Routes
router.post('/items', itemController.createItem);
router.get('/items', itemController.getItems);
router.get('/items/:id', itemController.getItemById);
router.put('/items/:id', itemController.updateItem);
router.delete('/items/:id', itemController.deleteItem);

module.exports = router;
