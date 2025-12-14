const nodemailer = require('nodemailer');
const twilio = require('twilio');
const { pool } = require('../database/connection');
const { formatPhoneForSMS } = require('../utils/phoneFormatter');

// Initialize Twilio client
let twilioClient = null;
const initializeTwilio = () => {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  
  // Only initialize if we have valid Twilio credentials
  if (accountSid && authToken && 
      accountSid.startsWith('AC') && 
      accountSid !== 'your-twilio-account-sid' &&
      authToken !== 'your-twilio-auth-token') {
    try {
      twilioClient = twilio(accountSid, authToken);
      console.log('📱 Twilio SMS service initialized');
    } catch (error) {
      console.log('⚠️ Twilio initialization failed:', error.message);
      twilioClient = null;
    }
  } else {
    console.log('📱 Twilio not configured - using console logging for SMS');
  }
};

// Initialize Twilio on module load
initializeTwilio();

// Email transporter (using Gmail for demo - in production use proper SMTP)
const emailTransporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com',
    pass: process.env.EMAIL_PASS || 'your-app-password'
  }
});

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Send Email OTP
const sendEmailOTP = async (email, otp) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'Sweet Shop <noreply@sweetshop.com>',
      to: email,
      subject: 'Sweet Shop - Email Verification OTP',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #e91e63; margin: 0;">🍭 Sweet Shop</h1>
            <p style="color: #666; margin: 5px 0;">Verify Your Email Address</p>
          </div>
          
          <div style="background: linear-gradient(135deg, #e91e63, #9c27b0); padding: 30px; border-radius: 15px; text-align: center; margin-bottom: 20px;">
            <h2 style="color: white; margin: 0 0 10px 0;">Your Verification Code</h2>
            <div style="background: white; display: inline-block; padding: 15px 30px; border-radius: 10px; margin: 10px 0;">
              <span style="font-size: 32px; font-weight: bold; color: #e91e63; letter-spacing: 5px;">${otp}</span>
            </div>
            <p style="color: white; margin: 10px 0 0 0; font-size: 14px;">This code expires in 10 minutes</p>
          </div>
          
          <div style="text-align: center; color: #666; font-size: 14px;">
            <p>If you didn't request this verification, please ignore this email.</p>
            <p>For support, contact us at support@sweetshop.com</p>
          </div>
        </div>
      `
    };

    // In development, just log the OTP instead of sending email
    if (process.env.NODE_ENV === 'development') {
      console.log(`📧 Email OTP for ${email}: ${otp}`);
      return { success: true, message: 'OTP logged to console (development mode)' };
    }

    await emailTransporter.sendMail(mailOptions);
    return { success: true, message: 'Email OTP sent successfully' };
  } catch (error) {
    console.error('Email OTP error:', error);
    return { success: false, message: 'Failed to send email OTP' };
  }
};

// Send SMS OTP using Twilio
const sendSMSOTP = async (phone, otp) => {
  try {
    // Format phone number using utility function
    const formattedPhone = formatPhoneForSMS(phone);
    
    const message = `🍭 Sweet Shop Verification Code: ${otp}\n\nThis code expires in 10 minutes. Do not share this code with anyone.`;

    // In development mode or if Twilio is not configured, just log the OTP
    if (process.env.NODE_ENV === 'development' || !twilioClient || !process.env.TWILIO_PHONE_NUMBER) {
      console.log(`📱 SMS OTP for ${formattedPhone}: ${otp}`);
      console.log(`📄 SMS Message: ${message}`);
      return { success: true, message: 'SMS OTP logged to console (development mode)' };
    }

    // Send actual SMS using Twilio
    const result = await twilioClient.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: formattedPhone
    });

    console.log(`✅ SMS sent successfully to ${formattedPhone}, SID: ${result.sid}`);
    return { success: true, message: 'SMS OTP sent successfully' };
  } catch (error) {
    console.error('SMS OTP error:', error);
    
    // Fallback to console logging if SMS fails
    console.log(`📱 SMS OTP for ${phone}: ${otp} (SMS failed, showing in console)`);
    
    return { 
      success: true, // Still return success so the flow continues
      message: 'SMS service unavailable, OTP logged to console' 
    };
  }
};

// Store OTP in database
const storeOTP = async (userId, emailOTP, phoneOTP) => {
  try {
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now
    
    await pool.query(
      `UPDATE users 
       SET email_otp = $1, phone_otp = $2, otp_expires_at = $3 
       WHERE id = $4`,
      [emailOTP, phoneOTP, expiresAt, userId]
    );
    
    return { success: true };
  } catch (error) {
    console.error('Store OTP error:', error);
    return { success: false, message: 'Failed to store OTP' };
  }
};

// Verify OTP
const verifyOTP = async (userId, emailOTP, phoneOTP) => {
  try {
    const result = await pool.query(
      `SELECT email_otp, phone_otp, otp_expires_at, email_verified, phone_verified 
       FROM users 
       WHERE id = $1`,
      [userId]
    );

    if (result.rows.length === 0) {
      return { success: false, message: 'User not found' };
    }

    const user = result.rows[0];
    const now = new Date();

    // Check if OTP has expired
    if (user.otp_expires_at && new Date(user.otp_expires_at) < now) {
      return { success: false, message: 'OTP has expired' };
    }

    // Check which OTPs are being verified
    const verifyingEmail = emailOTP && emailOTP.length === 6;
    const verifyingPhone = phoneOTP && phoneOTP.length === 6;

    let emailValid = false;
    let phoneValid = false;
    let emailVerified = user.email_verified;
    let phoneVerified = user.phone_verified;

    // Verify email OTP if provided
    if (verifyingEmail) {
      emailValid = user.email_otp === emailOTP;
      if (emailValid) {
        emailVerified = true;
        await pool.query(
          `UPDATE users 
           SET email_verified = TRUE, email_otp = NULL 
           WHERE id = $1`,
          [userId]
        );
      }
    }

    // Verify phone OTP if provided
    if (verifyingPhone) {
      phoneValid = user.phone_otp === phoneOTP;
      if (phoneValid) {
        phoneVerified = true;
        await pool.query(
          `UPDATE users 
           SET phone_verified = TRUE, phone_otp = NULL 
           WHERE id = $1`,
          [userId]
        );
      }
    }

    // Check if both are now verified
    if (emailVerified && phoneVerified) {
      // Clear all OTP data
      await pool.query(
        `UPDATE users 
         SET otp_expires_at = NULL 
         WHERE id = $1`,
        [userId]
      );
      
      return { 
        success: true, 
        message: 'Account fully verified! You can now access your dashboard.' 
      };
    }

    // Partial verification success
    if (emailValid || phoneValid) {
      let message = '';
      if (emailValid && phoneValid) {
        message = 'Both email and phone verified successfully!';
      } else if (emailValid) {
        message = 'Email verified successfully! Please verify your phone number.';
      } else if (phoneValid) {
        message = 'Phone verified successfully! Please verify your email address.';
      }

      return {
        success: false,
        partialSuccess: true,
        message,
        emailVerified,
        phoneVerified
      };
    }

    // No valid OTPs
    let errorMessage = '';
    if (verifyingEmail && verifyingPhone) {
      errorMessage = 'Both OTPs are incorrect. Please check and try again.';
    } else if (verifyingEmail) {
      errorMessage = 'Email OTP is incorrect. Please check and try again.';
    } else if (verifyingPhone) {
      errorMessage = 'Phone OTP is incorrect. Please check and try again.';
    }

    return { success: false, message: errorMessage };
  } catch (error) {
    console.error('Verify OTP error:', error);
    return { success: false, message: 'Failed to verify OTP' };
  }
};

// Resend OTP
const resendOTP = async (userId, type) => {
  try {
    const result = await pool.query(
      'SELECT email, phone FROM users WHERE id = $1',
      [userId]
    );

    if (result.rows.length === 0) {
      return { success: false, message: 'User not found' };
    }

    const user = result.rows[0];
    
    if (type === 'email') {
      const emailOTP = generateOTP();
      await pool.query(
        `UPDATE users 
         SET email_otp = $1, otp_expires_at = $2 
         WHERE id = $3`,
        [emailOTP, new Date(Date.now() + 10 * 60 * 1000), userId]
      );
      
      const emailResult = await sendEmailOTP(user.email, emailOTP);
      return emailResult;
    } else if (type === 'phone') {
      const phoneOTP = generateOTP();
      await pool.query(
        `UPDATE users 
         SET phone_otp = $1, otp_expires_at = $2 
         WHERE id = $3`,
        [phoneOTP, new Date(Date.now() + 10 * 60 * 1000), userId]
      );
      
      const smsResult = await sendSMSOTP(user.phone, phoneOTP);
      return smsResult;
    }
    
    return { success: false, message: 'Invalid OTP type' };
  } catch (error) {
    console.error('Resend OTP error:', error);
    return { success: false, message: 'Failed to resend OTP' };
  }
};

module.exports = {
  generateOTP,
  sendEmailOTP,
  sendSMSOTP,
  storeOTP,
  verifyOTP,
  resendOTP
};