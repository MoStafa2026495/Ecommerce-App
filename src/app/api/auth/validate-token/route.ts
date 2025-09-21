import { NextResponse } from 'next/server';

// In-memory store for demo purposes (in production, use a database)
// This should be the same instance as in forgot-password/route.ts
const passwordResetTokens = new Map<string, { email: string; expires: number }>();

// Rate limiting to prevent brute force attacks
const tokenValidationAttempts = new Map<string, { count: number; lastAttempt: number }>();
const MAX_ATTEMPTS = 5;
const ATTEMPT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

// Clean up old rate limit entries
function cleanupRateLimits() {
  const now = Date.now();
  for (const [ip, data] of tokenValidationAttempts.entries()) {
    if (now - data.lastAttempt > ATTEMPT_WINDOW_MS) {
      tokenValidationAttempts.delete(ip);
    }
  }
}

// Run cleanup every 5 minutes
setInterval(cleanupRateLimits, 5 * 60 * 1000);

export async function POST(request: Request) {
  // Get client IP for rate limiting
  const clientIp = request.headers.get('x-forwarded-for') || 'unknown';
  const now = Date.now();
  
  // Initialize or update rate limit counter
  const attemptData = tokenValidationAttempts.get(clientIp) || { count: 0, lastAttempt: 0 };
  
  // Reset counter if window has passed
  if (now - attemptData.lastAttempt > ATTEMPT_WINDOW_MS) {
    attemptData.count = 0;
  }
  
  // Check rate limit
  if (attemptData.count >= MAX_ATTEMPTS) {
    return NextResponse.json(
      { 
        valid: false, 
        message: 'Too many attempts. Please try again later.' 
      },
      { status: 429 } // Too Many Requests
    );
  }
  
  // Update attempt count
  attemptData.count++;
  attemptData.lastAttempt = now;
  tokenValidationAttempts.set(clientIp, attemptData);

  try {
    const { token } = await request.json();

    // Input validation
    if (!token || typeof token !== 'string') {
      return NextResponse.json(
        { 
          valid: false, 
          message: 'Valid token is required' 
        },
        { status: 400 }
      );
    }

    // Find the token in our in-memory store
    const tokenData = passwordResetTokens.get(token);
    const currentTime = Date.now();

    // Check if token exists and is not expired
    const isValid = !!tokenData && tokenData.expires > currentTime;

    // If token is invalid, don't leak information about its existence
    if (!isValid) {
      return NextResponse.json({
        valid: false,
        message: 'Invalid or expired token',
      });
    }

    // Token is valid, reset rate limit for this IP
    tokenValidationAttempts.delete(clientIp);

    return NextResponse.json({
      valid: true,
      // Don't include sensitive information in the response
      email: null, // In a real app, you might want to show a masked email
      expires: new Date(tokenData.expires).toISOString(),
    });
  } catch (error) {
    console.error('Token validation error:', error);
    return NextResponse.json(
      { 
        valid: false, 
        message: 'An error occurred while validating the token' 
      },
      { status: 500 }
    );
  }
}

// For testing/debugging
export function GET() {
  return NextResponse.json({
    activeTokens: Array.from(passwordResetTokens.entries()).map(([token, data]) => ({
      token: token.substring(0, 8) + '...', // Don't expose full tokens
      email: data.email,
      expires: new Date(data.expires).toISOString(),
      expiresIn: Math.round((data.expires - Date.now()) / 60000) + ' minutes',
      valid: data.expires > Date.now()
    })),
    rateLimits: Array.from(tokenValidationAttempts.entries()).map(([ip, data]) => ({
      ip,
      attempts: data.count,
      lastAttempt: new Date(data.lastAttempt).toISOString(),
      timeRemaining: Math.round((data.lastAttempt + ATTEMPT_WINDOW_MS - Date.now()) / 60000) + ' minutes'
    }))
  });
}
