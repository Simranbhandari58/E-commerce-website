import express from 'express';
import { body, param, query } from 'express-validator';
import * as productController from '../controllers/productController.js';

const router = express.Router();

const productValidation = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('designCode').trim().notEmpty().withMessage('Design code is required').isUppercase(),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ max: 2000 }),
  body('fabric').optional().trim(),
  body('sizes').isArray({ min: 1 }).withMessage('At least one size is required'),
  body('sizes.*.size').isIn(['16x16', '18x18', '20x20', '40cm', '45cm', '50cm']).withMessage('Invalid size'),
  body('sizes.*.stock').optional().isInt({ min: 0 }).withMessage('Stock must be a positive number'),
  body('moq').optional().isInt({ min: 1 }).withMessage('MOQ must be at least 1'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('currency').optional().isIn(['GBP', 'USD', 'EUR', 'INR']),
  body('images').isArray({ min: 1 }).withMessage('At least one image is required'),
  body('images.*.url').notEmpty().withMessage('Image URL is required'),
  body('category').isIn(['Heritage', 'Peacock', 'Floral', 'Animal', 'Traditional', 'Geometric', 'Infinity', 'Camel', 'Elephant']).withMessage('Invalid category'),
  body('craftTechniques').optional().isArray(),
  body('craftTechniques.*').optional().isIn(['Hand Embroidery', 'Beadwork', 'Pearl Work', 'Zardozi', 'Thread Work', 'Mirror Work']),
  body('tags').optional().isArray(),
  body('isActive').optional().isBoolean(),
  body('isFeatured').optional().isBoolean(),
  body('weight').optional().isFloat({ min: 0 }),
  body('customizationOptions.customColors').optional().isBoolean(),
  body('customizationOptions.customPrints').optional().isBoolean(),
  body('customizationOptions.privateLabel').optional().isBoolean()
];

const idValidation = [
  param('id').isMongoId().withMessage('Invalid product ID')
];

const designCodeValidation = [
  param('designCode').trim().notEmpty().withMessage('Design code is required')
];

router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
  query('category').optional().isIn(['Heritage', 'Peacock', 'Floral', 'Animal', 'Traditional', 'Geometric', 'Infinity', 'Camel', 'Elephant']),
  query('featured').optional().isBoolean(),
  query('search').optional().trim(),
  query('sort').optional().isIn(['price-asc', 'price-desc', 'newest', 'oldest', 'name-asc', 'name-desc']),
  query('minPrice').optional().isFloat({ min: 0 }),
  query('maxPrice').optional().isFloat({ min: 0 }),
  query('craftTechnique').optional().isIn(['Hand Embroidery', 'Beadwork', 'Pearl Work', 'Zardozi', 'Thread Work', 'Mirror Work'])
], productController.getProducts);

router.get('/featured', [
  query('limit').optional().isInt({ min: 1, max: 20 })
], productController.getFeaturedProducts);

router.get('/categories', productController.getCategories);

router.get('/design-code/:designCode', designCodeValidation, productController.getProductByDesignCode);

router.get('/:id', idValidation, productController.getProductById);

router.post('/', productValidation, productController.createProduct);
router.put('/:id', [...idValidation, ...productValidation], productController.updateProduct);
router.delete('/:id', idValidation, productController.deleteProduct);

export default router;