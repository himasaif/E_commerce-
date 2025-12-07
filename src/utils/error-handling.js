
export const catchAsync = (controller) => {
  return async (req, res, next) => {
    try {
      await controller(req, res, next);
    } catch (error) {
      if (!error.statusCode) error.statusCode = 500;
      next(error);
    }
  };
};
export const globalErrorHandler = (err, req, res, next) => {
  console.log("🔥 REAL ERROR:", err);

  const status = err.statusCode || 500;
  const message = err.isOperational ? err.message : "Internal Server Error";

  res.status(status).json({
    success: false,
    message,
  });
};
