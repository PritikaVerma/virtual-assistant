import genToken from "../config/token.js";
import user from "../models/user.model.js";
import bcrypt from "bcryptjs";


// ================= SIGNUP =====================
export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existemail = await user.findOne({ email });
    if (existemail) {
      return res.status(400).json({ message: "email already exist" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "password must be at least 6 characters" });
    }

    const hashedpassword = await bcrypt.hash(password, 10);

    const newuser = await user.create({
      name,
      email,
      password: hashedpassword,
    });

    const token = await genToken(newuser._id);

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
      secure: false,
    });

    return res.status(201).json({ message: "user created successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "server error" });
  }
};



// ================= SIGNIN (Same as login but returns message) =====================
export const signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const newuser = await user.findOne({ email });
    if (!newuser) {
      return res.status(400).json({ message: "email not exist" });
    }

    const ismatch = await bcrypt.compare(password, newuser.password);
    if (!ismatch) {
      return res.status(400).json({ message: "invalid password" });
    }

    const token = await genToken(newuser._id);

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
      secure: false,
    });

    return res.status(200).json({ message: "signin successful", user: newuser });

  } catch (error) {
    return res.status(500).json({ message: "server error" });
  }
};



// ================= LOGIN =====================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const newuser = await user.findOne({ email });
    if (!newuser) {
      return res.status(400).json({ message: "email not exist" });
    }

    const ismatch = await bcrypt.compare(password, newuser.password);
    if (!ismatch) {
      return res.status(400).json({ message: "invalid password" });
    }

    const token = await genToken(newuser._id);

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
      secure: false,
    });

    return res.status(200).json(newuser);
  } catch (error) {
    return res.status(500).json({ message: "server error" });
  }
};



// ================= LOGOUT =====================
export const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "logout successful" });
  } catch (error) {
    return res.status(500).json({ message: "logout error" });
  }
};
