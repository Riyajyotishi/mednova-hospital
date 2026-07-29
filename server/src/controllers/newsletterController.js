import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/apiError.js';
import ApiResponse from '../utils/apiResponse.js';
import Newsletter from '../models/Newsletter.js';

/**
 * @desc    Subscribe to newsletter
 * @route   POST /api/v1/newsletters/subscribe
 * @access  Public
 */
export const subscribeNewsletter = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    throw new ApiError(400, 'Email address is required');
  }

  let subscriber = await Newsletter.findOne({ email });

  if (subscriber) {
    if (subscriber.status === 'subscribed') {
      return ApiResponse.send(res, 200, subscriber, 'You are already subscribed to our newsletter');
    }
    subscriber.status = 'subscribed';
    subscriber.subscribedAt = new Date();
    await subscriber.save();
    return ApiResponse.send(res, 200, subscriber, 'Resubscribed to newsletter successfully');
  }

  subscriber = await Newsletter.create({ email });
  return ApiResponse.send(res, 201, subscriber, 'Subscribed to newsletter successfully');
});

/**
 * @desc    Unsubscribe from newsletter
 * @route   POST /api/v1/newsletters/unsubscribe
 * @access  Public
 */
export const unsubscribeNewsletter = asyncHandler(async (req, res) => {
  const { email } = req.body;

  const subscriber = await Newsletter.findOne({ email });
  if (!subscriber) {
    throw new ApiError(404, 'Subscriber email not found');
  }

  subscriber.status = 'unsubscribed';
  await subscriber.save();

  return ApiResponse.send(res, 200, subscriber, 'Unsubscribed from newsletter successfully');
});

/**
 * @desc    Get all newsletter subscribers
 * @route   GET /api/v1/newsletters
 * @access  Private (Admin)
 */
export const getSubscribers = asyncHandler(async (req, res) => {
  const subscribers = await Newsletter.find().sort({ createdAt: -1 });
  return ApiResponse.send(res, 200, subscribers, 'Newsletter subscribers retrieved');
});

/**
 * @desc    Delete subscriber record
 * @route   DELETE /api/v1/newsletters/:id
 * @access  Private (Admin)
 */
export const deleteSubscriber = asyncHandler(async (req, res) => {
  const subscriber = await Newsletter.findByIdAndDelete(req.params.id);
  if (!subscriber) {
    throw new ApiError(404, 'Subscriber record not found');
  }
  return ApiResponse.send(res, 200, null, 'Subscriber removed successfully');
});
