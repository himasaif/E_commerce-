import { randomUUID } from "crypto";
export const setRefreshTokenCookie = (res, token) => {
  res.cookie("refreshToken", token, {
    httpOnly: true,                              
    secure: process.env.NODE_ENV === "production", 
    sameSite: "Strict",                         
    maxAge: 30 * 24 * 60 * 60 * 1000,            
    path: "/",                                   
  });
};

export const clearRefreshTokenCookie = (res) => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
    path: "/",
  });
};

export const ensureCartSession = (req, res, next) => {
  let sessionToken = req.cookies?.sessionToken;

  if (!sessionToken) {
    sessionToken = randomUUID();
    res.cookie("sessionToken", sessionToken, {
      httpOnly: true,
      secure: false,
      sameSite: "Lax",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });
  }

  req.sessionToken = sessionToken;
  next();
};