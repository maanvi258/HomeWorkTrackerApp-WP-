const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { JWT_SECRET, USE_MEMORY } = require("../config/runtime");
const {
  createUser: createMemoryUser,
  findUserByEmail: findMemoryUserByEmail
} = require("../utils/memoryStore");

function createToken(user) {
  return jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, {
    expiresIn: "7d"
  });
}

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existing = USE_MEMORY ? findMemoryUserByEmail(email) : await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = USE_MEMORY
      ? createMemoryUser({ name, email, password: hashed })
      : await User.create({ name, email, password: hashed });

    res.status(201).json({
      token: createToken(user),
      user: { id: user._id, name, email }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = USE_MEMORY ? findMemoryUserByEmail(email) : await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({
      token: createToken(user),
      user: { id: user._id, name: user.name, email }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};