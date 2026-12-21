import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 4000),
  nodeEnv: process.env.NODE_ENV || 'development',
  appName: process.env.APP_NAME || 'ThiepCuoiPro',
  appDomain: process.env.APP_DOMAIN || 'thiepcuoipro.vn',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  corsOrigins: (process.env.CORS_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  allowVercelPreviews: process.env.ALLOW_VERCEL_PREVIEWS !== 'false',
  apiPublicUrl: process.env.API_PUBLIC_URL || 'http://localhost:4000',
  jwtSecret: process.env.JWT_SECRET || 'thiepcuoipro-dev-jwt-secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  sepayApiKey: process.env.SEPAY_API_KEY || 'thiepcuoipro-sepay-demo-key',
  paymentBankId: process.env.PAYMENT_BANK_ID || 'MB',
  paymentAccountNo: process.env.PAYMENT_ACCOUNT_NO || '0988123456',
  paymentAccountName: process.env.PAYMENT_ACCOUNT_NAME || 'CONG TY THIEPCUOIPRO',
  r2: {
    accountId: process.env.R2_ACCOUNT_ID || '',
    accessKeyId: process.env.R2_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || '',
    bucketName: process.env.R2_BUCKET_NAME || '',
    publicDomain: process.env.R2_PUBLIC_DOMAIN || '',
  },
};

export const PLAN_PRICING: Record<'basic' | 'pro', { amount: number; months: number; label: string }> = {
  basic: {
    amount: 199000,
    months: 6,
    label: 'Gói Cơ Bản (Basic)',
  },
  pro: {
    amount: 349000,
    months: 12,
    label: 'Gói Nâng Cao (Pro)',
  },
};
