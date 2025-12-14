const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { UserModel } = require('../models/User');

class AuthService {
  generateToken(userId, email, role) {
    const secret = process.env.JWT_SECRET || 'fallback-secret';
    return jwt.sign(
      { userId, email, role },
      secret,
      { expiresIn: '24h' }
    );
  }

  async register(data) {
    // Check if user already exists
    const existingUser = await UserModel.findByEmail(data.email);

    if (existingUser) {
      throw new Error('User already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 12);

    // Create user
    const user = await UserModel.create({
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: hashedPassword
    });

    return {
      success: true,
      message: 'User registered successfully',
      user: {
        id: user.id.toString(),
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    };
  }

  async login(data) {
    // Find user
    const user = await UserModel.findByEmail(data.email);

    if (!user) {
      throw new Error('User not found');
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(data.password, user.password);
    if (!isValidPassword) {
      throw new Error('Invalid credentials');
    }

    // Generate token
    const token = this.generateToken(user.id, user.email, user.role);

    return {
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id.toString(),
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        email_verified: user.email_verified,
        phone_verified: user.phone_verified
      }
    };
  }

  async loginById(userId) {
    // Find user by ID
    const user = await UserModel.findById(userId);

    if (!user) {
      throw new Error('User not found');
    }

    // Generate token
    const token = this.generateToken(user.id, user.email, user.role);

    return {
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id.toString(),
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        email_verified: user.email_verified,
        phone_verified: user.phone_verified
      }
    };
  }

  async verifyToken(token) {
    const secret = process.env.JWT_SECRET || 'fallback-secret';
    return jwt.verify(token, secret);
  }
}

module.exports = { AuthService };