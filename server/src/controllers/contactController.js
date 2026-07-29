import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/apiError.js';
import ApiResponse from '../utils/apiResponse.js';
import Contact from '../models/Contact.js';
import { sendContactReplyEmail } from '../services/emailService.js';

/**
 * @desc    Submit a contact inquiry
 * @route   POST /api/v1/contacts
 * @access  Public
 */
export const submitContact = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  const contact = await Contact.create({
    name,
    email,
    phone,
    subject,
    message,
  });

  return ApiResponse.send(
    res,
    201,
    contact,
    'Your message has been sent successfully. Our team will get back to you shortly.'
  );
});

/**
 * @desc    Get all contact inquiries
 * @route   GET /api/v1/contacts
 * @access  Private (Admin)
 */
export const getContacts = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;

  const query = {};
  if (status) {
    query.status = status;
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const total = await Contact.countDocuments(query);

  const contacts = await Contact.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  const meta = {
    total,
    page: parseInt(page),
    pages: Math.ceil(total / parseInt(limit)),
  };

  return ApiResponse.send(res, 200, contacts, 'Contact inquiries retrieved', meta);
});

/**
 * @desc    Get single contact inquiry
 * @route   GET /api/v1/contacts/:id
 * @access  Private (Admin)
 */
export const getContactById = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    throw new ApiError(404, 'Contact message not found');
  }

  if (contact.status === 'unread') {
    contact.status = 'read';
    await contact.save();
  }

  return ApiResponse.send(res, 200, contact, 'Contact message details');
});

/**
 * @desc    Reply to contact message
 * @route   PATCH /api/v1/contacts/:id/reply
 * @access  Private (Admin)
 */
export const replyContact = asyncHandler(async (req, res) => {
  const { replyMessage } = req.body;

  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    throw new ApiError(404, 'Contact message not found');
  }

  contact.replyMessage = replyMessage;
  contact.status = 'replied';
  contact.repliedAt = new Date();

  await contact.save();

  // Send reply email via Nodemailer
  sendContactReplyEmail(contact);

  return ApiResponse.send(res, 200, contact, 'Reply sent successfully');
});

/**
 * @desc    Delete contact inquiry
 * @route   DELETE /api/v1/contacts/:id
 * @access  Private (Admin)
 */
export const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findByIdAndDelete(req.params.id);
  if (!contact) {
    throw new ApiError(404, 'Contact message not found');
  }
  return ApiResponse.send(res, 200, null, 'Contact message deleted successfully');
});
