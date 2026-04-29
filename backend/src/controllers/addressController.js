const Address = require('../models/addressModel');

const getAddresses = async (req, res) => {
  try {
    const addresses = await Address.findByUserId(req.user.id);
    res.json(addresses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addAddress = async (req, res) => {
  try {
    const { first_name, last_name, address, city, pincode, phone } = req.body;
    
    if (!first_name || !last_name || !address || !city || !pincode || !phone) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newAddress = await Address.create(req.user.id, {
      first_name, last_name, address, city, pincode, phone
    });

    res.status(201).json(newAddress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteAddress = async (req, res) => {
  try {
    const addressId = req.params.id;
    await Address.delete(req.user.id, addressId);
    res.status(204).end();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAddresses, addAddress, deleteAddress };
