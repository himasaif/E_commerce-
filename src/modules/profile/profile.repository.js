import { prisma } from "../../config/prisma.js";

export const findProfileByUserId = (userId) => {
  return prisma.profile.findUnique({
    where: { userId },
  });
};

export const createProfile = (userId) => {
  return prisma.profile.create({
    data: { userId },
  });
};

export const updateProfile = (userId, data) => {
  return prisma.profile.update({
    where: { userId },
    data,
  });
};

export const updateAvatar = (userId, avatarUrl) => {
  return prisma.profile.update({
    where: { userId },
    data: { avatar: avatarUrl },
  });
};
