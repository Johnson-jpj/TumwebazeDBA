module.exports = (requiredDepartment) => {
  return (req, res, next) => {
    if (req.user.department !== requiredDepartment) {
      return res.status(403).json({ message: 'Access denied: department' });
    }
    next();
  };
};
