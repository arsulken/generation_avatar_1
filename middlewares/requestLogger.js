module.exports = function requestLogger(req, res, next) {
  const start = Date.now();
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);

  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(
      `--> ${req.method} ${req.url} ${res.statusCode} (${duration}ms)`
    );
  });

  next();
};
