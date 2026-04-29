const Order = require('../models/orderModel');

const getOrders = async (req, res) => {
  try {
    const orders = await Order.findByUserId(req.user.id);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createOrder = async (req, res) => {
  try {
    const order = await Order.createFromCart(req.user.id);
    res.status(201).json(order);
  } catch (error) {
    if (error.message === 'Cart is empty') {
      return res.status(400).json({ message: 'Cart is empty' });
    }
    res.status(500).json({ message: error.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getOrders, createOrder, getAllOrders };
