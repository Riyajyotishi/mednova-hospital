import express from 'express';
import {
  submitContact,
  getContacts,
  getContactById,
  replyContact,
  deleteContact,
} from '../controllers/contactController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import validate from '../middleware/validateMiddleware.js';
import { contactValidator, replyContactValidator } from '../validators/contactValidator.js';

const router = express.Router();

router.post('/', contactValidator, validate, submitContact);

// Protected Admin routes
router.get('/', protect, authorize('admin'), getContacts);
router.get('/:id', protect, authorize('admin'), getContactById);
router.patch(
  '/:id/reply',
  protect,
  authorize('admin'),
  replyContactValidator,
  validate,
  replyContact
);
router.delete('/:id', protect, authorize('admin'), deleteContact);

export default router;
