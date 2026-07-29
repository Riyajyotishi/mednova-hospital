import express from 'express';
import {
  getBlogs,
  getBlogBySlug,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
} from '../controllers/blogController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';
import validate from '../middleware/validateMiddleware.js';
import { blogValidator } from '../validators/blogValidator.js';

const router = express.Router();

router.get('/', getBlogs);
router.get('/slug/:slug', getBlogBySlug);
router.get('/:id', getBlogById);

router.post(
  '/',
  protect,
  authorize('admin', 'doctor'),
  upload.single('image'),
  blogValidator,
  validate,
  createBlog
);

router.put(
  '/:id',
  protect,
  authorize('admin', 'doctor'),
  upload.single('image'),
  updateBlog
);

router.delete('/:id', protect, authorize('admin'), deleteBlog);

export default router;
