import rateLimit from 'express-rate-limit';

export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Bạn gửi quá nhiều yêu cầu, vui lòng thử lại sau ít phút.' },
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Quá nhiều lần đăng nhập/đăng ký, vui lòng thử lại sau.' },
});

export const rsvpLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Bạn đã gửi lời chúc quá nhanh, vui lòng thử lại sau.' },
});
