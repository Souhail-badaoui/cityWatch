export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  if (process.env.NODE_ENV !== 'production') {
    console.error('Error:', err);
  }

  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      success: false,
      message: err.errors.map(e => e.message)
    });
  }

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal server error'
  });
};
