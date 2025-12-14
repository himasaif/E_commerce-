import jwt from "jsonwebtoken";
import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/appError.js";

export const validateAccessToken = async (token) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    const tokenId = decoded.jti || decoded.tokenId || token;

    const blacklisted = await prisma.tokenBlacklist.findUnique({
      where: { token: tokenId },
    });

    if (blacklisted) {
      console.log("🚫 Access token blacklisted!");
      return null;
    }

    const userId = decoded.id || decoded.userId;
    if (!userId) return null;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
        phone: true,
        isVerified: true,
        createdAt: true,
      },
    });

    if (!user) return null;

    return { user, tokenInfo: { tokenId, expiresAt: decoded.exp } };
  } catch (err) {
    console.log("❌ Token validation error:", err.message);
    return null;
  }
};

export const authMiddleware = async (req, res, next) => {
  try {
    let token = null;

    // Authorization: Bearer <token>
    if (req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    // fallback headers
    if (!token) {
      token = req.headers.token || req.headers.accesstoken || req.headers.accessToken;
    }

    // cookies fallback
    if (!token && req.cookies?.accessToken) {
      token = req.cookies.accessToken;
    }

    // ✅ الرسالة المطلوبة
    if (!token) {
      return next(new AppError("اعمل Login قبل تأكيد الأوردر", 401));
    }

    const result = await validateAccessToken(token);

    if (!result) {
      return next(new AppError("Invalid or expired token", 401));
    }

    req.user = result.user;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return next(new AppError("Token expired", 401));
    }
    next(err);
  }
};
