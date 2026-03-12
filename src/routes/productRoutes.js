const express = require('express');
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProductsByName,
  filterProductsByCategory,
} = require('../controllers/productController');
const {
  validateProductPayload,
  validateProductUpdatePayload,
} = require('../middleware/validateProduct');

const router = express.Router();

router.get('/search', searchProductsByName);
router.get('/category', filterProductsByCategory);
router.post('/', validateProductPayload, createProduct);
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.put('/:id', validateProductUpdatePayload, updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;