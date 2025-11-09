const jwt = require('jsonwebtoken');
const User = require('../models/user');
require('dotenv').config();

const userAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      return res.status(401).json({ error: "Access Denied: No Token Provided!" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // throws if invalid

    // Find user
    const user = await User.findById(decoded._id);
    if (!user) {
      return res.status(404).json({ error: "User does not exist!" });
    }

    // Attach user to request
    req.user = user;

    next();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = userAuth;
