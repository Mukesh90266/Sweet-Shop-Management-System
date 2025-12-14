const { Router } = require('express');
const { SweetModel } = require('../models/Sweet');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const router = Router();

// Protected routes (require authentication)
router.use(authenticateToken);

// Get all sweets
router.get('/', async (req, res, next) => {
  try {
    const sweets = await SweetModel.findAll();
    res.json(sweets);
  } catch (error) {
    next(error);
  }
});

// Search sweets
router.get('/search', async (req, res, next) => {
  try {
    const { name, category, minPrice, maxPrice } = req.query;
    const searchParams = {};
    
    if (name) searchParams.name = name;
    if (category) searchParams.category = category;
    if (minPrice) searchParams.minPrice = parseFloat(minPrice);
    if (maxPrice) searchParams.maxPrice = parseFloat(maxPrice);

    const sweets = await SweetModel.search(searchParams);
    res.json(sweets);
  } catch (error) {
    next(error);
  }
});

// Purchase sweet
router.post('/:id/purchase', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { quantity = 1 } = req.body;

    const sweet = await SweetModel.findById(parseInt(id));
    if (!sweet) {
      return res.status(404).json({ error: 'Sweet not found' });
    }

    if (sweet.quantity < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    const newQuantity = sweet.quantity - quantity;
    const updatedSweet = await SweetModel.updateQuantity(parseInt(id), newQuantity);

    res.json({
      message: 'Purchase successful',
      sweet: updatedSweet,
      purchased: quantity,
      totalPrice: sweet.price * quantity
    });
  } catch (error) {
    next(error);
  }
});

// Admin only routes
router.use(requireAdmin);

// Create sweet
router.post('/', async (req, res, next) => {
  try {
    const { name, category, price, quantity, description, image_url } = req.body;

    if (!name || !category || !price || quantity === undefined) {
      return res.status(400).json({ error: 'Name, category, price, and quantity are required' });
    }

    const sweet = await SweetModel.create({
      name,
      category,
      price: parseFloat(price),
      quantity: parseInt(quantity),
      description,
      image_url
    });

    res.status(201).json(sweet);
  } catch (error) {
    next(error);
  }
});

// Update sweet
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const sweet = await SweetModel.update(parseInt(id), updateData);
    if (!sweet) {
      return res.status(404).json({ error: 'Sweet not found' });
    }

    res.json(sweet);
  } catch (error) {
    next(error);
  }
});

// Delete sweet
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const deleted = await SweetModel.delete(parseInt(id));
    if (!deleted) {
      return res.status(404).json({ error: 'Sweet not found' });
    }

    res.json({ message: 'Sweet deleted successfully' });
  } catch (error) {
    next(error);
  }
});

// Restock sweet
router.post('/:id/restock', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({ error: 'Valid quantity is required' });
    }

    const sweet = await SweetModel.findById(parseInt(id));
    if (!sweet) {
      return res.status(404).json({ error: 'Sweet not found' });
    }

    const newQuantity = sweet.quantity + parseInt(quantity);
    const updatedSweet = await SweetModel.updateQuantity(parseInt(id), newQuantity);

    res.json({
      message: 'Sweet restocked successfully',
      sweet: updatedSweet,
      added: parseInt(quantity)
    });
  } catch (error) {
    next(error);
  }
});

module.exports = { sweetRoutes: router };