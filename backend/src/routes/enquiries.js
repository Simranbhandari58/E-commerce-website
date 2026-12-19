import express from 'express';
import { body, param, query } from 'express-validator';
import * as enquiryController from '../controllers/enquiryController.js';

const router = express.Router();

router.post('/', [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('boutiqueName').trim().notEmpty().withMessage('Boutique name is required').isLength({ max: 150 }),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('phone').optional().trim(),
  body('country').optional().trim().default('UK'),
  body('designInterest').optional().isArray(),
  body('designInterest.*').optional().trim(),
  body('designCodes').optional().isArray(),
  body('designCodes.*').optional().trim().isUppercase(),
  body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('message').optional().trim().isLength({ max: 2000 }),
  body('customizationRequest.customColors').optional().isBoolean(),
  body('customizationRequest.customPrints').optional().isBoolean(),
  body('customizationRequest.privateLabel').optional().isBoolean(),
  body('customizationRequest.details').optional().trim().isLength({ max: 1000 })
], enquiryController.createEnquiry);

router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('status').optional().isIn(['new', 'contacted', 'quoted', 'negotiating', 'converted', 'closed']),
  query('country').optional().trim(),
  query('search').optional().trim()
], enquiryController.getEnquiries);

router.get('/:id', [
  param('id').isMongoId().withMessage('Invalid enquiry ID')
], enquiryController.getEnquiryById);

router.patch('/:id/status', [
  param('id').isMongoId().withMessage('Invalid enquiry ID'),
  body('status').isIn(['new', 'contacted', 'quoted', 'negotiating', 'converted', 'closed']).withMessage('Invalid status'),
  body('notes').optional().trim().isLength({ max: 1000 }),
  body('assignedTo').optional().trim(),
  body('followUpDate').optional().isISO8601().withMessage('Invalid date format')
], enquiryController.updateEnquiryStatus);

router.delete('/:id', [
  param('id').isMongoId().withMessage('Invalid enquiry ID')
], enquiryController.deleteEnquiry);

export default router;