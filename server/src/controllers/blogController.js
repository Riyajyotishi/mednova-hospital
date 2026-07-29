import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/apiError.js';
import ApiResponse from '../utils/apiResponse.js';
import Blog from '../models/Blog.js';
import { uploadFileToCloudOrLocal } from '../services/uploadService.js';

/**
 * @desc    Get all blogs (filtering, pagination, search)
 * @route   GET /api/v1/blogs
 * @access  Public
 */
export const getBlogs = asyncHandler(async (req, res) => {
  const { category, search, tag, status = 'published', page = 1, limit = 10 } = req.query;

  const query = {};
  if (status !== 'all') {
    query.status = status;
  }

  if (category) {
    query.category = { $regex: category, $options: 'i' };
  }

  if (tag) {
    query.tags = tag;
  }

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { content: { $regex: search, $options: 'i' } },
      { excerpt: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const total = await Blog.countDocuments(query);

  const blogs = await Blog.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  const meta = {
    total,
    page: parseInt(page),
    pages: Math.ceil(total / parseInt(limit)),
  };

  return ApiResponse.send(res, 200, blogs, 'Blogs retrieved successfully', meta);
});

/**
 * @desc    Get blog by slug
 * @route   GET /api/v1/blogs/slug/:slug
 * @access  Public
 */
export const getBlogBySlug = asyncHandler(async (req, res) => {
  const blog = await Blog.findOneAndUpdate(
    { slug: req.params.slug },
    { $inc: { views: 1 } },
    { new: true }
  );

  if (!blog) {
    throw new ApiError(404, 'Blog article not found');
  }

  return ApiResponse.send(res, 200, blog, 'Blog article retrieved');
});

/**
 * @desc    Get blog by ID
 * @route   GET /api/v1/blogs/:id
 * @access  Public
 */
export const getBlogById = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) {
    throw new ApiError(404, 'Blog article not found');
  }
  return ApiResponse.send(res, 200, blog, 'Blog details retrieved');
});

/**
 * @desc    Create blog post
 * @route   POST /api/v1/blogs
 * @access  Private (Admin, Doctor)
 */
export const createBlog = asyncHandler(async (req, res) => {
  let imageUrl;
  if (req.file) {
    imageUrl = await uploadFileToCloudOrLocal(req.file, 'mednova/blogs');
  }

  const authorName = req.user.name || 'MedNova Healthcare';
  const authorModel = req.user.role === 'doctor' ? 'Doctor' : 'Admin';

  const blog = await Blog.create({
    ...req.body,
    author: authorName,
    authorId: req.user._id,
    authorModel,
    ...(imageUrl && { image: imageUrl }),
  });

  return ApiResponse.send(res, 201, blog, 'Blog created successfully');
});

/**
 * @desc    Update blog post
 * @route   PUT /api/v1/blogs/:id
 * @access  Private (Admin, Doctor author)
 */
export const updateBlog = asyncHandler(async (req, res) => {
  let blog = await Blog.findById(req.params.id);
  if (!blog) {
    throw new ApiError(404, 'Blog article not found');
  }

  if (req.file) {
    const imageUrl = await uploadFileToCloudOrLocal(req.file, 'mednova/blogs');
    req.body.image = imageUrl;
  }

  blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  return ApiResponse.send(res, 200, blog, 'Blog updated successfully');
});

/**
 * @desc    Delete blog post
 * @route   DELETE /api/v1/blogs/:id
 * @access  Private (Admin)
 */
export const deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findByIdAndDelete(req.params.id);
  if (!blog) {
    throw new ApiError(404, 'Blog article not found');
  }
  return ApiResponse.send(res, 200, null, 'Blog deleted successfully');
});
