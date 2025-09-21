import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { v4 as uuidv4 } from 'uuid';

// Initialize Resend with API key
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// In-memory store for demo purposes (in production, use a database)
const passwordResetTokens = new Map<string, { email: string; expires: number }>();

// Clean up expired tokens
function cleanupExpiredTokens() {
  const now = Date.now();
  for (const [token, data] of passwordResetTokens.entries()) {
    if (data.expires < now) {
      passwordResetTokens.delete(token);
    }
  }
}

// Run cleanup every hour
setInterval(cleanupExpiredTokens, 3600000);

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    // Input validation
    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { message: 'Valid email address is required' },
        { status: 400 }
      );
    }

    // Simple email format validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { message: 'Please provide a valid email address' },
        { status: 400 }
      );
    }

    // In a real app, you would check if the email exists in your database
    // For this example, we'll simulate a user lookup
    const userExists = true; // Replace with actual database check

    // Always return success to prevent email enumeration attacks
    // But only process if the user exists
    if (userExists) {
      // Generate a unique token
      const token = uuidv4();
      // Set token to expire in 1 hour
      const expires = Date.now() + 3600000; // 1 hour from now

      // Store the token (in-memory for this example)
      passwordResetTokens.set(token, { email, expires });

      // Create reset link
      const resetLink = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/reset-password?token=${token}`;
      
      // Log the reset link in development
      if (process.env.NODE_ENV !== 'production') {
        console.log('Password reset link:', resetLink);
      }

      // Send email with reset link if Resend is configured
      if (resend) {
        try {
          await resend.emails.send({
            from: process.env.RESEND_FROM_EMAIL || 'noreply@example.com',
            to: email,
            subject: 'Reset your password',
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                <h2 style="color: #333;">Password Reset Request</h2>
                <p>We received a request to reset the password for your account.</p>
                <p>Click the button below to set a new password:</p>
                <div style="margin: 25px 0;">
                  <a href="${resetLink}" 
                     style="display: inline-block; padding: 10px 20px; background-color: #0d6efd; color: white; text-decoration: none; border-radius: 5px;">
                    Reset Password
                  </a>
                </div>
                <p>Or copy and paste this link into your browser:</p>
                <p style="word-break: break-all;">${resetLink}</p>
                <p>This link will expire in 1 hour.</p>
                <p>If you didn't request this, please ignore this email or contact support if you have concerns.</p>
                <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
                <p style="color: #777; font-size: 12px;">
                  This is an automated message, please do not reply directly to this email.
                </p>
              </div>
            `,
          });
        } catch (error) {
          console.error('Error sending email:', error);
          // Don't fail the request if email sending fails
        }
      }
    }

    // Always return the same response regardless of whether the email exists
    return NextResponse.json(
      { 
        message: 'If an account with that email exists, a password reset link has been sent.',
        // In development, include the reset link for testing
        ...(process.env.NODE_ENV !== 'production' && passwordResetTokens.size > 0 
          ? { _dev: { resetLink: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/reset-password?token=${Array.from(passwordResetTokens.keys())[0]}` } } 
          : {})
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json(
      { message: 'An error occurred while processing your request. Please try again later.' },
      { status: 500 }
    );
  }
}

// For testing/debugging
export function GET() {
  return NextResponse.json({
    activeTokens: Array.from(passwordResetTokens.entries()).map(([token, data]) => ({
      token,
      email: data.email,
      expires: new Date(data.expires).toISOString(),
      expiresIn: Math.round((data.expires - Date.now()) / 60000) + ' minutes'
    }))
  });
}
