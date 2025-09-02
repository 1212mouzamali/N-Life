


const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const User = require('../models/User');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// Create transporter for sending emails
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER, // Your Gmail address
    pass: process.env.EMAIL_PASS,  // Your Gmail app password
  }
});

exports.signup = catchAsync(async (req, res, next) => {
  const { firstName, lastName, email, phone, password, agreedToPrivacyPolicy } = req.body;

  // 1. Create user
  const newUser = await User.create({
    firstName,
    lastName,
    email,
    phone,
    password,
    agreedToPrivacyPolicy
  });

  // 2. Generate JWT token
  const token = jwt.sign(
    { id: newUser._id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  // 3. Remove password from output
  newUser.password = undefined;

  res.status(201).json({
    status: 'success',
    token,
    data: {
      user: newUser
    }
  });
});

exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  // 1. Check if email and password exist
  if (!email || !password) {
    return next(new AppError('Please provide email and password!', 400));
  }

  // 2. Get user with password
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    return next(new AppError('Invalid email or password', 401));
  }

  // 3. Compare passwords
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    console.log('Password comparison failed'); // Debug log
    return next(new AppError('Invalid email or password', 401));
  }

  // 4. Generate JWT token
  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );

  // 5. Remove password from output
  user.password = undefined;

  res.status(200).json({
    status: 'success',
    token,
    data: {
      user
    }
  });
});

exports.updateProfile = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const { firstName, lastName, email, phone, password } = req.body;

  // Find the user first
  const user = await User.findById(userId);
  if (!user) {
    return next(new AppError('User not found', 404));
  }

  // Update fields
  user.firstName = firstName;
  user.lastName = lastName;
  user.email = email;
  user.phone = phone;

  // Only update password if new one is provided
  if (password) {
    user.password = password; // This will trigger the pre-save middleware to hash it
  }

  // Save the user (this will trigger password hashing)
  const updatedUser = await user.save();

  // Remove password from output
  updatedUser.password = undefined;

  res.status(200).json({
    status: 'success',
    data: {
      user: updatedUser
    }
  });
});

// Generate reset token and send email
exports.forgotPassword = catchAsync(async (req, res, next) => {
  const { email } = req.body;

  // 1. Find user by email
  const user = await User.findOne({ email });
  if (!user) {
    return next(new AppError('No user found with that email address.', 404));
  }

  // 2. Generate reset token using crypto
  const resetToken = crypto.randomBytes(32).toString('hex');
  user.passwordResetToken = crypto.createHash('sha256').update(resetToken).digest('hex');
  user.passwordResetExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
  await user.save({ validateBeforeSave: false });

  // 3. Create reset URL
  const resetURL = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/forgotrecover?token=${resetToken}`;

  // 4. Email content
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Password Reset Request - NutritionSouq',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Password Reset Request</h2>
        <p>Hello ${user.firstName},</p>
        <p>You requested to reset your password for your NutritionSouq account.</p>
        <p>Click the button below to reset your password:</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${resetURL}" style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
            Reset Password
          </a>
        </div>
        <p>Or copy and paste this link in your browser:</p>
        <p style="word-break: break-all; color: #2563eb;">${resetURL}</p>
        <p>This link will expire in 10 minutes for security reasons.</p>
        <p>If you didn't request this password reset, please ignore this email.</p>
        <br>
        <p>Best regards,<br>NutritionSouq Team</p>
      </div>
    `
  };

  // 5. Send email
  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({
      status: 'success',
      message: 'Password reset link sent to your email!'
    });
  } catch (error) {
    console.error('Email sending error:', error); // Add this line to see the actual error

    // If email fails to send, clear the reset token
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save({ validateBeforeSave: false });

    return next(new AppError('There was an error sending the email. Try again later.', 500));
  }
});

// Reset password with token
exports.resetPassword = catchAsync(async (req, res, next) => {
  const { token } = req.params;
  const { password } = req.body;

  // 1. Get user based on token
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() }
  });

  // 2. If token has not expired and there is user, set the new password
  if (!user) {
    return next(new AppError('Token is invalid or has expired', 400));
  }

  user.password = password;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();

  // 3. Log the user in, send JWT
  const authToken = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );

  res.status(200).json({
    status: 'success',
    token: authToken,
    data: {
      user
    }
  });
});