import express from 'express';
import { body, param, query } from 'express-validator';
import * as orderController from '../controllers/orderController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', [
  body('sessionId').optional().trim().notEmpty(),
  body('customer.name').trim().notEmpty().withMessage('Customer name is required'),
  body('customer.email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('customer.phone').optional().trim(),
  body('customer.boutiqueName').trim().notEmpty().withMessage('Boutique name is required'),
  body('customer.country').optional().trim().default('UK'),
  body('customer.address.street').optional().trim(),
  body('customer.address.city').optional().trim(),
  body('customer.address.county').optional().trim(),
  body('customer.address.postcode').optional().trim(),
  body('customer.address.country').optional().trim().default('UK'),
  body('billingAddress.firstName').optional().trim(),
  body('billingAddress.lastName').optional().trim(),
  body('billingAddress.street').optional().trim(),
  body('billingAddress.city').optional().trim(),
  body('billingAddress.postcode').optional().trim(),
  body('billingAddress.country').optional().trim(),
  body('items').optional().isArray(),
  body('items.*.product').optional().isMongoId(),
  body('items.*.designCode').optional().trim(),
  body('items.*.name').optional().trim(),
  body('items.*.size').optional().trim().notEmpty(),
  body('items.*.quantity').optional().isInt({ min: 1 }),
  body('items.*.price').optional().isFloat({ min: 0 }),
  body('items.*.image').optional().trim(),
  body('shippingAddress.street').optional().trim(),
  body('shippingAddress.city').optional().trim(),
  body('shippingAddress.county').optional().trim(),
  body('shippingAddress.postcode').optional().trim(),
  body('shippingAddress.country').optional().trim().default('UK'),
  body('notes').optional().trim().isLength({ max: 1000 }),
  body('paymentMethod').optional().isIn(['bank_transfer', 'paypal', 'stripe', 'invoice'])
], orderController.createOrder);

router.get('/my-orders', protect, orderController.getMyOrders);
router.get('/download/:id/invoice', protect, orderController.downloadInvoice);

router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('status').optional().isIn(['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']),
  query('customerEmail').optional().isEmail()
], orderController.getOrders);

router.get('/:id', [
  param('id').isMongoId().withMessage('Invalid order ID')
], orderController.getOrderById);

router.get('/number/:orderNumber', [
  param('orderNumber').trim().notEmpty().withMessage('Order number is required')
], orderController.getOrderByNumber);

router.patch('/:id/status', [
  param('id').isMongoId().withMessage('Invalid order ID'),
  body('status').isIn(['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']).withMessage('Invalid status'),
  body('trackingNumber').optional().trim(),
  body('notes').optional().trim().isLength({ max: 1000 })
], orderController.updateOrderStatus);

router.patch('/:id/payment', [
  param('id').isMongoId().withMessage('Invalid order ID'),
  body('paymentStatus').isIn(['pending', 'paid', 'partial', 'refunded', 'failed']).withMessage('Invalid payment status')
], orderController.updatePaymentStatus);

export default router;