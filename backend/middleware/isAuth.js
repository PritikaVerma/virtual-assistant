import jwt from "jsonwebtoken"

const isAuth = (req, res, next) => {
  try {
    const token = req.cookies?.token;  // optional chaining, safe

    if (!token) {
      return res.status(400).json({ message: "Token not found" });
    }

    const verifiedToken = jwt.verify(token, process.env.jwt_secret);

    req.userId = verifiedToken.userId; // current logged-in user id
    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Auth middleware error" });
  }
}

export default isAuth;
