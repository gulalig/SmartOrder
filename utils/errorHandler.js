const errorHandler = (res, error) => {
  res.status(500).json({
    success: false,
    message: error?.message || error,
  });
};

export default errorHandler;
