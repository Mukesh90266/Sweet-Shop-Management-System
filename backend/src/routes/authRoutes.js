const { Router } = require('express');
const { AuthService } = require('../services/authService');
const { generateOTP, sendEmailOTP, sendSMSOTP, storeOTP, verifyOTP, resendOTP } = require('../services/otpService');
const { isValidPhoneNumber } = require('../utils/phoneFormatter');

const router = Router();
const authService = new AuthService();

// Use the utility function for phone validation
const validatePhone = isValidPhoneNumber;

// Validate email format
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Register endpoint
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    // Basic validation
    if (!name || !email || !password || !phone) {
      return res.status(400).json({ error: 'Name, email, password, and phone are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address' });
    }

    if (!validatePhone(phone)) {
      return res.status(400).json({ error: 'Please enter a valid phone number' });
    }

    const result = await authService.register({ name, email, password, phone });
    
    if (result.success) {
      // Generate and send OTPs
      const emailOTP = generateOTP();
      const phoneOTP = generateOTP();
      
      // Store OTPs in database
      await storeOTP(result.user.id, emailOTP, phoneOTP);
      
      // Send OTPs
      const emailResult = await sendEmailOTP(email, emailOTP);
      const smsResult = await sendSMSOTP(phone, phoneOTP);
      
      res.status(201).json({
        success: true,
        message: 'Registration successful. Please verify your email and phone.',
        userId: result.user.id,
        emailSent: emailResult.success,
        smsSent: smsResult.success,
        requiresVerification: true
      });
    } else {
      res.status(400).json(result);
    }
  } catch (error) {
    if (error.message === 'User already exists') {
      return res.status(409).json({ error: error.message });
    }
    next(error);
  }
});

// Verify OTP endpoint
router.post('/verify-otp', async (req, res, next) => {
  try {
    const { userId, emailOTP, phoneOTP } = req.body;

    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    // Allow partial verification - at least one OTP must be provided
    if (!emailOTP && !phoneOTP) {
      return res.status(400).json({ error: 'At least one OTP (email or phone) is required' });
    }

    const result = await verifyOTP(userId, emailOTP || '', phoneOTP || '');
    
    if (result.success) {
      // User is now fully verified, generate login token
      const loginResult = await authService.loginById(userId);
      res.json({
        success: true,
        message: result.message,
        token: loginResult.token,
        user: loginResult.user,
        fullyVerified: true
      });
    } else {
      // Check if partial verification occurred
      if (result.partialSuccess) {
        res.json({
          success: false,
          message: result.message,
          partialSuccess: true,
          emailVerified: result.emailVerified,
          phoneVerified: result.phoneVerified
        });
      } else {
        res.status(400).json(result);
      }
    }
  } catch (error) {
    next(error);
  }
});

// Resend OTP endpoint
router.post('/resend-otp', async (req, res, next) => {
  try {
    const { userId, type } = req.body;

    if (!userId || !type) {
      return res.status(400).json({ error: 'User ID and OTP type are required' });
    }

    if (type !== 'email' && type !== 'phone') {
      return res.status(400).json({ error: 'OTP type must be either "email" or "phone"' });
    }

    const result = await resendOTP(userId, type);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

// Login endpoint
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const result = await authService.login({ email, password });
    
    if (result.success && result.user) {
      // Check if user is verified
      if (!result.user.email_verified || !result.user.phone_verified) {
        return res.status(403).json({
          error: 'Account not verified',
          requiresVerification: true,
          userId: result.user.id,
          emailVerified: result.user.email_verified,
          phoneVerified: result.user.phone_verified
        });
      }
    }
    
    res.json(result);
  } catch (error) {
    if (error.message === 'User not found') {
      return res.status(404).json({ error: error.message });
    }
    if (error.message === 'Invalid credentials') {
      return res.status(401).json({ error: error.message });
    }
    next(error);
  }
});

module.exports = { authRoutes: router };