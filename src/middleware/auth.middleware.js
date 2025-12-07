import jwt from "jsonwebtoken";
import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/appError.js";

/* =========================================
   VALIDATE ACCESS TOKEN (verify + blacklist)
========================================= */
export const validateAccessToken = async (token) => {
  try {
    // ✅ Verify using the correct secret
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

    // TokenId: useful if you're blacklisting
    const tokenId = decoded.jti || decoded.tokenId || token;

    // ❌ Check blacklist
    const blacklisted = await prisma.tokenBlacklist.findUnique({
      where: { token: tokenId },
    });

    if (blacklisted) {
      console.log("🚫 Access token blacklisted!");
      return null;
    }

    // Get user id
    const userId = decoded.id || decoded.userId;
    if (!userId) return null;

    // Fetch user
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

/* =========================================
   AUTH MIDDLEWARE (Protected Routes)
========================================= */
export const authMiddleware = async (req, res, next) => {
  try {
    let token = null;

    // 🔹 Priority 1: Authorization header
    if (req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    // 🔹 Priority 2: alternative headers
    if (!token) {
      token =
        req.headers.token ||
        req.headers.accesstoken ||
        req.headers.accessToken;
    }

    // 🔹 Priority 3: cookies (optional)
    if (!token && req.cookies?.accessToken) {
      token = req.cookies.accessToken;
    }

    if (!token) {
      throw new AppError("Please login first", 401);
    }

    // Validate token
    const result = await validateAccessToken(token);

    if (!result) {
      throw new AppError("Invalid or expired token", 401);
    }

    // Attach user object to req
    req.user = result.user;

    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return next(new AppError("Token expired", 401));
    }

    next(err);
  }
};
