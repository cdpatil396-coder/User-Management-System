const basicAuth = require('basic-auth');

const authMiddleware = (req, res, next) => {
  const user = basicAuth(req);

  const username = process.env.AUTH_USERNAME;
  const password = process.env.AUTH_PASSWORD;

  if (!user || user.name !== username || user.pass !== password) {
    return res.status(401).json({
      message: 'Unauthorized',
    });
  }

  next();
};

module.exports = authMiddleware;