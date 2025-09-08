const { UnauthenticatedError } = require("../errors");
const jwt = require("jsonwebtoken");
const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer")) {
    throw new UnauthenticatedError("Auth failed");
  }
  const token = authHeader.split(" ")[1];
  try {
    const payLoad = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { userId: payLoad.userId, name: payLoad.name };
    next();
  } catch (error) {
    throw new UnauthenticatedError("unauthorized access");
  }
};
module.exports = authMiddleware;
