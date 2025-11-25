const logger = require('./logger');

module.exports = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const status = err.status || 'error';
  const message = err.message || 'Internal Server Error';

  
  logger.error({
    message: err.message,
    stack: err.stack,
    statusCode,
    path: req.originalUrl
  });

  res.status(statusCode).json({
    status,
    message
  });
};  