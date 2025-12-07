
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
