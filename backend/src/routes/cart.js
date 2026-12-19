import express from 'express';
import { body, param, query } from 'express-validator';
import * as cartController from '../controllers/cartController.js';

const router = express.Router();

const sessionValidation = [
  query('sessionId').optional().trim().notEmpty(),
  body('sessionId').optional().trim().notEmpty()
];

router.get('/', sessionValidation, cartController.getCart);
router.get('/count', sessionValidation, cartController.getCartCount);
router.post('/add', [
  ...sessionValidation,
  body('productId').optional().isMongoId().withMessage('Invalid product ID'),
  body('designCode').optional().trim().notEmpty().withMessage('Design code is required'),
  body('size').notEmpty().withMessage('Size is required').isIn(['16x16', '18x18', '20x20', '40cm', '45cm', '50cm']).withMessage('Invalid size'),
  body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be at least 1')
], cartController.addToCart);
router.put('/update', [
  ...sessionValidation,
  body('itemId').notEmpty().withMessage('Item ID is required'),
  body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('size').optional().isIn(['16x16', '18x18', '20x20', '40cm', '45cm', '50cm']).withMessage('Invalid size')
], cartController.updateCartItem);
router.delete('/remove/:itemId', [
  ...sessionValidation,
  param('itemId').notEmpty().withMessage('Item ID is required')
], cartController.removeFromCart);
router.delete('/clear', sessionValidation, cartController.clearCart);

export default router;