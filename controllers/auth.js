import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import keys from "../config/keys.js";
import errorHandler from '../utils/errorHandler.js';

export const register = async (req, res) => {
  try {

    if (!req.body.email || !req.body.password) {
      return res.status(400).json({
        message: "Email and password required"
      });
    }

    console.log("BODY:", req.body);

    const candidate = await User.findOne({ email: req.body.email });

    if (candidate) {
      return res.status(409).json({
        message: "This email already registered!",
      });
    }

    const salt = bcrypt.genSaltSync(10);
    const password = req.body.password;

    const user = new User({
      email: req.body.email,
      password: bcrypt.hashSync(password, salt),
    });

    await user.save();

    res.status(201).json({ message: "User created" });

  } catch (e) {
    console.log("REGISTER ERROR:", e);
    errorHandler(res, e);
  }
};

export const login = async (req, res) => {
  console.log("BODY:", req.body);

  const candidate = await User.findOne({ email: req.body.email });

  if (candidate) {
    const passwordResult = bcrypt.compareSync(
      req.body.password,
      candidate.password,
    );
    if (passwordResult) {
      const token = jwt.sign(
        {
          email: candidate.email,
          userId: candidate._id,
        },
        keys.jwt,
        { expiresIn: 60 * 60 },
      );

      res.status(200).json({
        token: token,
      });
    } else {
      res.status(401).json({
        message: "Password didn't match! Try again...",
      });
    }
  } else {
    res.status(404).json({
      message: "User not found",
    });
  }
};
