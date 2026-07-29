import express from 'express';
import upload from '../middleware/uploadMiddleware.js';
import { uploadFileToCloudOrLocal } from '../services/uploadService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/apiResponse.js';
import ApiError from '../utils/apiError.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post(
  '/',
  protect,
  upload.single('file'),
  asyncHandler(async (req, res) => {
    if (!req.file) {
      throw new ApiError(400, 'Please select a file to upload');
    }

    const fileUrl = await uploadFileToCloudOrLocal(req.file, 'mednova/uploads');

    return ApiResponse.send(
      res,
      200,
      {
        url: fileUrl,
        filename: req.file.filename,
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size,
      },
      'File uploaded successfully'
    );
  })
);

export default router;
