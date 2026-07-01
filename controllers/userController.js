const User = require("../models/user");

// Add User
exports.addUser = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    const user = await User.create({
      name,
      email,
      phone
    });

    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

// Get All Users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll();

    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

// Delete User
exports.deleteUser = async (req, res) => {
  try {
    const id = req.params.id;

    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    await user.destroy();

    res.status(200).json({
      message: "User deleted successfully"
    });
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};