const Joi = require('joi');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { hashPassword, comparePassword } = require('../utils/password');
require('dotenv').config();

const signupSchema = Joi.object({
  name: Joi.string().min(20).max(60).required(),
  email: Joi.string().email().required(),
  address: Joi.string().max(400).allow(''),
  password: Joi.string().min(8).max(16).pattern(new RegExp('(?=.*[A-Z])(?=.*[\\W_])')).required()
});

exports.signup = async (req, res) => {
  try {
    const { error, value } = signupSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const existing = await User.findOne({ where: { email: value.email } });
    if (existing) return res.status(400).json({ message: 'Email already used' });
    const hashed = await hashPassword(value.password);
    const user = await User.create({ ...value, password: hashed, role: 'NORMAL' });
    return res.json({ id: user.id, email: user.email, name: user.name });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Provide email & password' });
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await comparePassword(password, user.password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    return res.json({ token, role: user.role, user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.changePassword = async (req, res) => {
  // authenticated user changes their password
  const schema = Joi.object({ oldPassword: Joi.string().required(), newPassword: Joi.string().min(8).max(16).pattern(new RegExp('(?=.*[A-Z])(?=.*[\\W_])')).required() });
  try {
    const { error, value } = schema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const user = await User.findByPk(req.user.id);
    const ok = await comparePassword(value.oldPassword, user.password);
    if (!ok) return res.status(400).json({ message: 'Old password incorrect' });
    user.password = await hashPassword(value.newPassword);
    await user.save();
    res.json({ message: 'Password updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
