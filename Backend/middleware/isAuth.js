const jwt = require("jsonwebtoken");

const isAuthentication = (req, res, next) => {
  try {
    const token = req.cookies?.token;
    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized: No token provided", Success: false });
    }

    jwt.verify(token, process.env.SUPERSECRETKEY, (err, decoded) => {
      if (err) {
        return res
          .status(401)
          .json({ message: "Unauthorized: Invalid token", Success: false });
      }
      req.user = decoded.id;
      next();
    });
  } catch (err) {
    console.log("Authentication Error", err);
    return res.status(500).json({ message: "Server Error", Success: false });
  }
};

module.exports = isAuthentication;
