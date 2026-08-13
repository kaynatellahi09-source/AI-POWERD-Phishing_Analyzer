const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ===============================
// Register User
// ===============================

const register = async (req, res) => {

  try {

    let { name, email, password } = req.body;

    // Remove extra spaces

    name = name.trim();
    email = email.trim().toLowerCase();

    // -------------------------------
    // Username Validation
    // -------------------------------

    const usernameRegex = /^[a-z0-9_]{3,20}$/;

    if (!usernameRegex.test(name)) {

      return res.status(400).json({

        message:
          "Username must be 3-20 characters long and contain only lowercase letters, numbers, and underscores."

      });

    }

    // -------------------------------
    // Password Validation
    // -------------------------------

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&^#()_+\-=\[\]{};':"\\|,.<>/?]).{8,}$/;

    if (!passwordRegex.test(password)) {

      return res.status(400).json({

        message:
          "Password must be at least 8 characters long and include one uppercase letter, one lowercase letter, one number, and one special character."

      });

    }

    // -------------------------------
    // Check Existing User
    // -------------------------------

    const existingUser = await User.findOne({

      email,

    });

    if (existingUser) {

      return res.status(400).json({

        message: "User already exists",

      });

    }

    // -------------------------------
    // Hash Password
    // -------------------------------

    const hashedPassword = await bcrypt.hash(password, 10);

    // -------------------------------
    // Create User
    // -------------------------------

    const user = await User.create({

      name,

      email,

      password: hashedPassword,

    });

    // -------------------------------
    // Response
    // -------------------------------

    const userResponse = {

      _id: user._id,

      name: user.name,

      email: user.email,

      gmail: user.gmail,

      appPassword: user.appPassword,

    };

    res.status(201).json({

      message: "Registration Successful",

      user: userResponse,

    });

  } catch (error) {

    res.status(500).json({

      message: error.message,

    });

  }

};

// ===============================
// Login User
// ===============================

const login = async (req, res) => {

  try {

    let { email, password } = req.body;

    email = email.trim().toLowerCase();

    const user = await User.findOne({

      email,

    });

    if (!user) {

      return res.status(400).json({

        message: "Invalid Email",

      });

    }

    const isMatch = await bcrypt.compare(

      password,

      user.password

    );

    if (!isMatch) {

      return res.status(400).json({

        message: "Invalid Password",

      });

    }

    const token = jwt.sign(

      {

        id: user._id,

      },

      process.env.JWT_SECRET,

      {

        expiresIn: "7d",

      }

    );

    res.json({

      message: "Login Successful",

      token,

      user: {

        _id: user._id,

        name: user.name,

        email: user.email,

        gmail: user.gmail,

      },

    });

  } catch (error) {

    res.status(500).json({

      message: error.message,

    });

  }

};
// ===============================
// Check Username Availability
// ===============================

const checkUsername = async (req, res) => {

  try {

    const username = req.params.username.toLowerCase();

    const user = await User.findOne({
      name: username,
    });

    res.json({
      available: !user,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// ===============================
// Check Email Availability
// ===============================

const checkEmail = async (req, res) => {

  try {

    const email = req.params.email.toLowerCase();

    const user = await User.findOne({
      email,
    });

    res.json({
      available: !user,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};
module.exports = {

  register,

  login,

  checkUsername,

  checkEmail,

};