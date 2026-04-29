const express = require('express');
const { getWishlist, addWishlistItem, removeWishlistItem, clearWishlist } = require('../controllers/wishlistController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);
router.get('/', getWishlist);
router.post('/', addWishlistItem);
router.delete('/:productId', removeWishlistItem);
router.delete('/', clearWishlist);

module.exports = router;
