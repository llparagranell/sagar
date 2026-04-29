const CartItem = require('../models/cartModel');

const getCart = async (req, res) => {
  try {
    const items = await CartItem.findByUserId(req.user.id);
    const formatted = items.map((item) => ({
      product: {
        id: item.product_id,
        name: item.name,
        price: item.price,
        category: item.category,
        image: item.image,
        description: item.description,
      },
      qty: item.quantity,
    }));
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const normalizedQty = Number(quantity);

    if (!productId || Number.isNaN(normalizedQty)) {
      return res.status(400).json({ message: 'Invalid cart data' });
    }

    await CartItem.upsertItem(req.user.id, productId, normalizedQty);
    const items = await CartItem.findByUserId(req.user.id);
    const formatted = items.map((item) => ({
      product: {
        id: item.product_id,
        name: item.name,
        price: item.price,
        category: item.category,
        image: item.image,
        description: item.description,
      },
      qty: item.quantity,
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const removeCartItem = async (req, res) => {
  try {
    const productId = req.params.productId;
    if (!productId) {
      return res.status(400).json({ message: 'Invalid product ID' });
    }

    await CartItem.removeItem(req.user.id, productId);
    const items = await CartItem.findByUserId(req.user.id);
    const formatted = items.map((item) => ({
      product: {
        id: item.product_id,
        name: item.name,
        price: item.price,
        category: item.category,
        image: item.image,
        description: item.description,
      },
      qty: item.quantity,
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const clearCart = async (req, res) => {
  try {
    await CartItem.clearCart(req.user.id);
    res.status(204).end();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCart, updateCartItem, removeCartItem, clearCart };
