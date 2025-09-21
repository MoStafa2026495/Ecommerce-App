// Type declarations for auth functionality

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      RESEND_API_KEY: string;
      NEXT_PUBLIC_APP_URL: string;
    }
  }
}

export {};
