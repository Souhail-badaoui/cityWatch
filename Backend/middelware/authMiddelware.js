import jwt from 'jsonwebtoken'
const JWT_SECRET = process.env.JWT_SECRET;

export const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Access denied' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

export const roleMiddleware = (roles) => {

  return (req, res, next) => {
      console.log(req.headers['content-type']);

    if (!roles.includes(req.user.role.toUpperCase())) {
      return res.status(403).json({ message: 'Insufficient permissions' });
    }
    next();
  };
};