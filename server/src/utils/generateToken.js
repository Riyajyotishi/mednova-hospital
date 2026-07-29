import jwt from 'jsonwebtoken';

/**
 * Generate JWT token for an authenticated user
 */
export const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET || 'mednova_jwt_secret', {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

/**
 * Send Token via HTTP-Only Cookie and return response data structure
 */
export const sendTokenResponse = (user, statusCode, res, message = 'Authenticated successfully') => {
  const token = generateToken({
    id: user._id,
    role: user.role,
    email: user.email,
  });

  const cookieOptions = {
    expires: new Date(
      Date.now() + (parseInt(process.env.COOKIE_EXPIRES_DAYS || '7')) * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  };

  // Convert Mongoose doc to object if necessary and sanitize sensitive fields
  const userObj = user.toObject ? user.toObject() : { ...user };
  delete userObj.password;

  res.cookie('token', token, cookieOptions);

  return res.status(statusCode).json({
    success: true,
    message,
    token,
    data: userObj,
  });
};
