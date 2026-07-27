const adminOnly = (req, res, next) => {
  const allowedEmail = "saikirangundapu2003@gmail.com";

  if (!req.user || req.user.email !== allowedEmail) {
    return res.status(403).json({
      success: false,
      message: "Access denied.",
    });
  }

  next();
};

module.exports = adminOnly;