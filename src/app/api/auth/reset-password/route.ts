import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

// In-memory store for demo purposes
// In a real app, use a database
const passwordResetTokens = new Map<string, { email: string; expires: number }>();

// Mock user database
const users = [
  {
    email: 'demo@example.com',
    // Hashed password for 'demo123'
    password: '$2a$10$XFDq3wLxICskXXw2gWj8Y.9d5w5J5Z5Y5Y5Y5Y5Y5Y5Y5Y5Y5Y5Y5Y',
  },
];

export async function POST(request: Request) {
  try {
    const { token, password } = await request.json();

    if (!token || !password) {
      return NextResponse.json(
        { message: 'Token and password are required' },
        { status: 400 }
      );
    }

    // Find the token in our in-memory store
    const tokenData = passwordResetTokens.get(token);

    // Check if token exists and is not expired
    if (!tokenData || tokenData.expires < Date.now()) {
      return NextResponse.json(
        { message: 'Invalid or expired token' },
        { status: 400 }
      );
    }

    // Find user by email
    const user = users.find(u => u.email === tokenData.email);
    
    if (!user) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      );
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // In a real app, you would update the user's password in your database
    console.log(`Password updated for email: ${user.email}`);
    console.log(`New hashed password: ${hashedPassword}`);
    
    // Remove the used token
    passwordResetTokens.delete(token);

    return NextResponse.json(
      { message: 'Password has been reset successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Reset password error:', error);
    return NextResponse.json(
      { message: 'Failed to reset password. Please try again later.' },
      { status: 500 }
    );
  }
}
