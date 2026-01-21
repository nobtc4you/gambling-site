import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { PrismaClient } from '@prisma/client';
import { generateTokens, blacklistToken, verifyRefreshToken } from '../utils/jwt.js';

const prisma = new PrismaClient();
const BCRYPT_ROUNDS = 12;
const RESET_TOKEN_EXPIRY_HOURS = 1;

export async function registerUser({ email, username, password }) {
  // Check if user already exists
  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [{ email }, { username }],
    },
  });

  if (existingUser) {
    if (existingUser.email === email) {
      throw new Error('Email already registered');
    }
    throw new Error('Username already taken');
  }

  // Hash password
  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);

  // Create user
  const user = await prisma.user.create({
    data: {
      email,
      username,
      passwordHash,
    },
    select: {
      id: true,
      email: true,
      username: true,
      createdAt: true,
    },
  });

  // Generate tokens
  const tokens = generateTokens(user);

  return { user, ...tokens };
}

export async function loginUser({ email, password }) {
  // Find user by email
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error('Invalid email or password');
  }

  // Verify password
  const isValidPassword = await bcrypt.compare(password, user.passwordHash);

  if (!isValidPassword) {
    throw new Error('Invalid email or password');
  }

  // Generate tokens
  const tokens = generateTokens(user);

  return {
    user: {
      id: user.id,
      email: user.email,
      username: user.username,
      createdAt: user.createdAt,
    },
    ...tokens,
  };
}

export function logoutUser(refreshToken) {
  if (refreshToken) {
    blacklistToken(refreshToken);
  }
}

export function refreshAccessToken(refreshToken) {
  if (!refreshToken) {
    throw new Error('Refresh token required');
  }

  try {
    const decoded = verifyRefreshToken(refreshToken);
    const tokens = generateTokens({
      id: decoded.userId,
      email: decoded.email,
      username: decoded.username,
    });

    return tokens;
  } catch (error) {
    throw new Error('Invalid or expired refresh token');
  }
}

export async function requestPasswordReset(email) {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    // Return success even if user doesn't exist (security best practice)
    return { message: 'If the email exists, a reset link has been sent' };
  }

  // Generate reset token
  const resetToken = crypto.randomBytes(32).toString('hex');
  const resetExpiry = new Date(Date.now() + RESET_TOKEN_EXPIRY_HOURS * 60 * 60 * 1000);

  // Save reset token to user
  await prisma.user.update({
    where: { id: user.id },
    data: {
      resetToken,
      resetExpiry,
    },
  });

  // In production, send email with reset link
  // For now, log to console
  console.log('\n========================================');
  console.log('PASSWORD RESET TOKEN (simulated email)');
  console.log('========================================');
  console.log(`Email: ${email}`);
  console.log(`Reset Token: ${resetToken}`);
  console.log(`Reset URL: ${process.env.CLIENT_URL}/reset-password?token=${resetToken}`);
  console.log('========================================\n');

  return { message: 'If the email exists, a reset link has been sent' };
}

export async function resetPassword({ token, newPassword }) {
  const user = await prisma.user.findFirst({
    where: {
      resetToken: token,
      resetExpiry: {
        gt: new Date(),
      },
    },
  });

  if (!user) {
    throw new Error('Invalid or expired reset token');
  }

  // Hash new password
  const passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);

  // Update password and clear reset token
  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordHash,
      resetToken: null,
      resetExpiry: null,
    },
  });

  return { message: 'Password reset successfully' };
}

export async function getCurrentUser(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      username: true,
      createdAt: true,
    },
  });

  if (!user) {
    throw new Error('User not found');
  }

  return user;
}
