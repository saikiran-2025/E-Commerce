const bcrypt = require("bcrypt");
const User = require("../models/user");

const SALT_ROUNDS = 10;

const regcont = async (req, res) => {
  try {
    const { fullname, email, pwd, confirmPwd } = req.body;

    if (!fullname || !email || !pwd || !confirmPwd) {
      return res.status(400).json({ err: "Please fill all fields" });
    }

    if (pwd !== confirmPwd) {
      return res.status(400).json({ err: "Password and confirm password must match" });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ err: "Account already exists" });
    }

    const hashedPwd = await bcrypt.hash(pwd, SALT_ROUNDS);

    const user = await User.create({
      fullname: fullname.trim(),
      email: normalizedEmail,
      pwd: hashedPwd,
    });

    return res.status(201).json({
      msg: "Registration successful",
      user: {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({
      err: "Registration failed",
    });
  }
};

module.exports = { regcont };