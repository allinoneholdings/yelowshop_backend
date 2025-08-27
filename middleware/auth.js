import jwt from 'jsonwebtoken';
import { AppError, asyncHandler } from './errorHandler.js';

// Protect routes - verify JWT token
export const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Check if token exists in headers
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Check if token exists
  if (!token) {
    return next(new AppError('Not authorized to access this route', 401));
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // TODO: Get user from database and attach to req.user
    // req.user = await User.findById(decoded.id);
    
    next();
  } catch (error) {
    return next(new AppError('Not authorized to access this route', 401));
  }
});

// Grant access to specific roles
export const authorize = (...roles) => {
  return (req, res, next) => {
    // TODO: Check if user has required role
    // if (!roles.includes(req.user.role)) {
    //   return next(new AppError(`User role ${req.user.role} is not authorized to access this route`, 403));
    // }
    
    // For now, just pass through - implement when user system is ready
    next();
  };
};
