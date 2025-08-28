import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Customer from '../models/Customer.js';

const router = express.Router();

// @desc    Register user
// @route   POST /auth/register
// @access  Public
router.post('/register', async (req, res) => {
  try {
    const { email, password, first_name, last_name, phone_no } = req.body;

    // Validate required fields
    if (!email || !password || !first_name || !last_name) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide email, password, first_name, and last_name'
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide a valid email address'
      });
    }

    // Validate password strength (minimum 6 characters)
    if (password.length < 6) {
      return res.status(400).json({
        status: 'error',
        message: 'Password must be at least 6 characters long'
      });
    }

    // Check if user already exists
    const existingCustomer = await Customer.findOne({ email });
    if (existingCustomer) {
      return res.status(409).json({
        status: 'error',
        message: 'User with this email already exists'
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Generate unique user_id
    const user_id = `CUST_${String((await Customer.countDocuments() + 1)).padStart(4, '0')}`;

    // Create new customer
    const customer = await Customer.create({
      user_id,
      user_name: `${first_name} ${last_name}`,
      first_name,
      last_name,
      email,
      phone_no: phone_no || '',
      password: hashedPassword,
      is_active: true
    });

    // Generate JWT token
    const token = jwt.sign(
      { id: customer._id, user_id: customer.user_id },
      process.env.JWT_SECRET ,
      { expiresIn: process.env.JWT_EXPIRES_IN  }
    );

    // Remove password from response
    const customerResponse = customer.toObject();
    delete customerResponse.password;

    // Set token in response header
    res.setHeader('Authorization', `Bearer ${token}`);
    
    res.status(201).json({
      data: {
        customer: customerResponse
      },
      status: 201,
      message: 'User registered successfully',
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error during registration'
    });
  }
});

// @desc    Login user
// @route   POST /auth/login
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide email and password'
      });
    }

    // Find customer by email and include password field
    const customer = await Customer.findOne({ email }).select('+password');
    if (!customer) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials'
      });
    }

    // Check if customer is active
    if (!customer.is_active) {
      return res.status(401).json({
        status: 'error',
        message: 'Account is deactivated. Please contact support.'
      });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, customer.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials'
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: customer._id, user_id: customer.user_id },
      process.env.JWT_SECRET ,
      { expiresIn: process.env.JWT_EXPIRES_IN  }
    );

    // Remove password from response
    const customerResponse = customer.toObject();
    delete customerResponse.password;

    // Set token in response header
    res.setHeader('Authorization', `Bearer ${token}`);

    res.status(200).json({
      data: {
        customer: customerResponse
      },
      status: 200,
      message: 'Login successful',
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error during login'
    });
  }
});

// @desc    Logout user
// @route   POST /auth/logout
// @access  Private
router.post('/logout', async (req, res) => {
  try {
    // For JWT-based auth, logout is handled by client-side
    // by removing the token. This endpoint can be used for additional cleanup
    res.status(200).json({
      status: 200,
      message: 'User logged out successfully',
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// @desc    Get current user
// @route   GET auth/me
// @access  Private
router.get('/me', async (req, res) => {
  try {
    // TODO: Implement get current user logic
    // - Extract user from JWT token
    // - Fetch user data from database
    
    res.status(200).json({
      status: 200,
      message: 'Get current user endpoint - to be implemented',
      data: { user: 'User data will be here' },
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// @desc    Refresh token
// @route   POST /auth/refresh
// @access  Public
router.post('/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body;
    
    if (!refreshToken) {
      return res.status(400).json({
        status: 'error',
        message: 'Refresh token is required'
      });
    }

    try {
      // Verify refresh token
      const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET );
      
      // Find customer
      const customer = await Customer.findById(decoded.id);
      if (!customer) {
        return res.status(401).json({
          status: 'error',
          message: 'Invalid refresh token'
        });
      }

      // Generate new access token
      const newToken = jwt.sign(
        { id: customer._id, user_id: customer.user_id },
        process.env.JWT_SECRET ,
        { expiresIn: process.env.JWT_EXPIRES_IN  }
      );

      res.status(200).json({
        data: {
          token: newToken,
        },
        status: 200,
        message: 'Token refreshed successfully',
      });
    } catch (error) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid refresh token'
      });
    }
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

export default router;
