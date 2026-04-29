const WishlistItem = require('../models/wishlistModel');

const getWishlist = async (req, res) => {
  try {
    const ids = await WishlistItem.findByUserId(req.user.id);
    res.json(ids);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addWishlistItem = async (req, res) => {
  try {
    const { productId } = req.body;
    if (!productId) {
      return res.status(400).json({ message: 'Invalid product id' });
    }

    await WishlistItem.addItem(req.user.id, productId);
    const ids = await WishlistItem.findByUserId(req.user.id);
    res.status(201).json(ids);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const removeWishlistItem = async (req, res) => {
  try {
    const productId = req.params.productId;
    if (!productId) {
      return res.status(400).json({ message: 'Invalid product id' });
    }

    await WishlistItem.removeItem(req.user.id, productId);
    const ids = await WishlistItem.findByUserId(req.user.id);
    res.json(ids);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const clearWishlist = async (req, res) => {
  try {
    await WishlistItem.clear(req.user.id);
    res.status(204).end();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getWishlist, addWishlistItem, removeWishlistItem, clearWishlist };
