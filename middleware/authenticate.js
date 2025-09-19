const jwt = require("jsonwebtoken");
const User = require("../models/User");

async function authenticate(req, res, next) {
  try {
    let token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({ message: "unauthorised" });
    }
    token = token.split(" ")[1];
    const decodedPass = jwt.verify(token, "secret-key");
    const user = await User.findById(decodedPass._id);
    // console.log(user);
    if (!user) {
      return res.status(401).json({ message: "unauthorised" });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(404).json({ message: "invalid token", error });
  }
}

module.exports = authenticate;
