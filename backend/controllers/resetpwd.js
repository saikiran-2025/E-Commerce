const bcrypt = require("bcrypt");
const User = require("../models/user");

const SALT_ROUNDS = 10;

const reset = async (req, res) => {
  try {
    const { email, new_pwd, confirm_pwd } = req.body;

    if (!email || !new_pwd || !confirm_pwd) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields.",
      });
    }

    if (new_pwd !== confirm_pwd) {
      return res.status(400).json({
        success: false,
        message: "New password and confirm password do not match.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Account does not exist with this email.",
      });
    }

    user.pwd = await bcrypt.hash(new_pwd, SALT_ROUNDS);
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password reset successfully.",
    });
  } catch (error) {
    console.error("Reset password error:", error);
    return res.status(500).json({
      success: false,
      message: "Error resetting password.",
    });
  }
};

module.exports = { reset };