import cloudinary from '../config/cloudinary.js';
import fs from 'fs';

/**
 * Upload file helper: Handles Cloudinary upload or local server fallback
 */
export const uploadFileToCloudOrLocal = async (file, folder = 'mednova') => {
  if (!file) return null;

  try {
    // If Cloudinary is configured
    if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY) {
      const result = await cloudinary.uploader.upload(file.path, {
        folder,
        resource_type: 'auto',
      });
      // Optionally clean up local temp file after cloud upload
      if (fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
      return result.secure_url;
    }

    // Local fallback: return local static URL path
    return `/uploads/${file.filename}`;
  } catch (error) {
    console.error('[Upload Service Error]:', error.message);
    // Return local upload path on Cloudinary failure
    return `/uploads/${file.filename}`;
  }
};
