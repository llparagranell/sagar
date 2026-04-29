const express = require('express');
const { getAddresses, addAddress, deleteAddress } = require('../controllers/addressController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);
router.get('/', getAddresses);
router.post('/', addAddress);
router.delete('/:id', deleteAddress);

module.exports = router;
