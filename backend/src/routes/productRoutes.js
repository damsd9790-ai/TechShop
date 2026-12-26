const express = require('express');
const router = express.Router();

const {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/productController');

const {
    verifyToken,
    verifyAdmin
} = require('../middlewares/authMiddleware');

// Route publique
router.get('/', getProducts);

// Route réservée aux administrateurs
router.post('/', verifyToken, verifyAdmin, createProduct);

router.put('/:id', verifyToken, verifyAdmin, updateProduct);
router.delete('/:id', verifyToken, verifyAdmin, deleteProduct);
module.exports = router;