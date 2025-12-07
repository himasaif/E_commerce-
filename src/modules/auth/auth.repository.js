import { prisma } from "../../config/prisma.js";

export const createUser = async (data) => {
  return await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,

      // Register → password موجود
      // Google → مش موجود → نحطه null بدون مشكلة
      password: data.password ?? null,

      phone: data.phone ?? null,
      confirmOtp: data.confirmOtp ?? null,
      isVerified: data.isVerified ?? false,
      googleId: data.googleId ?? null,
      avatar: data.avatar ?? null,
    },
  });
};

export const findUserByEmail = (email) => {
  return prisma.user.findUnique({
    where: { email },
  });
};

export const findNotVerifiedUserByEmail = async (email) => {
  return await prisma.user.findFirst({
    where: {
      email,
      isVerified: false,
    },
  });
};

export const verifyUser = async (id) => {
  return await prisma.user.update({
    where: { id },
    data: {
      isVerified: true,
      confirmOtp: null,
    },
  });
};
export const addTokenToBlacklist = async (token, userId, expiresAt) => {
  return await prisma.tokenBlacklist.create({
    data: {
      token,
      userId,
      expiresAt,
    },
  });
};

// ------------------ CHECK IF TOKEN IS BLACKLISTED ------------------
export const isTokenBlacklisted = async (token) => {
  const blacklisted = await prisma.tokenBlacklist.findUnique({
    where: { token },
  });

  return !!blacklisted; // true or false
};