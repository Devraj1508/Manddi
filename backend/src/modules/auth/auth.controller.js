
import jwt from "jsonwebtoken";
import {
  registerUser,
  loginUser
} from "./auth.service.js";

// REGISTER CONTROLLER

export const register = async (req, res) => {
  try {
    const userData = req.body;

    // 1. Register user
    const user = await registerUser(userData);

    // 2. Generate JWT token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || "7d"
      }
    );

    // 3. Send token and user details
    return res.status(201).json({
      success: true,
      message: "Registration successful",
      token,
      data: user
    });

  } catch (error) {
    if (error.message === "User already exists with this email") {
      return res.status(409).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Registration failed"
    });
  }
};


// LOGIN CONTROLLER
export const login = async (req, res) => {
  try {
    // 1. Get email and password
    const { email, password } = req.body;

    // 2. Verify user credentials
    const user = await loginUser(email, password);

    // 3. Generate JWT token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || "7d"
      }
    );

    // 4. Send response
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      data: user
    });

  } catch (error) {
    if (error.message === "Invalid email or password") {
      return res.status(401).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Login failed"
    });
  }
};
