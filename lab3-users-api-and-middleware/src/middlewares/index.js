function requestTime(req, res, next) {
  // adds a header with the time the request arrived at the service
  req.arrivedAt = new Date();
  res.setHeader('X-Request-Time', req.arrivedAt.toISOString());
  res.setHeader('X-Request-Received-Ms', String(Date.now()));
  next();
}

function notFound(req, res, next) {
  res.status(404);
  const error = new Error('Not Found', req.originalUrl);
  next(error);
}

function errorHandler(err, req, res, next) {
  res.status(res.statusCode || 500);
  res.json({
    message: err.message,
    stack: err.stack,
  });
}

module.exports = {
  requestTime,
  notFound,
  errorHandler,
};
