const User = require('../models/User');
const Store = require('../models/Store');
const Rating = require('../models/Rating');
const { hashPassword } = require('../utils/password');
const Joi = require('joi');
const { Op } = require('sequelize');

exports.createUser = async (req, res) => {
  const schema = Joi.object({
    name: Joi.string().min(20).max(60).required(),
    email: Joi.string().email().required(),
    address: Joi.string().max(400).allow(''),
    password: Joi.string().min(8).max(16).pattern(new RegExp('(?=.*[A-Z])(?=.*[\\W_])')).required(),
    role: Joi.string().valid('ADMIN','NORMAL','OWNER').required()
  });
  try {
    const { error, value } = schema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const existing = await User.findOne({ where: { email: value.email } });
    if (existing) return res.status(400).json({ message: 'Email exists' });
    const hashed = await hashPassword(value.password);
    const user = await User.create({ ...value, password: hashed });
    return res.json({ id: user.id });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.createStore = async (req, res) => {
  const schema = Joi.object({
    name: Joi.string().min(1).max(60).required(),
    email: Joi.string().email().allow(''),
    address: Joi.string().max(400).allow(''),
    owner_id: Joi.string().guid().allow(null)
  });
  try {
    const { error, value } = schema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const store = await Store.create(value);
    return res.json({ id: store.id });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.stats = async (req, res) => {
  try {
    const total_users = await User.count();
    const total_stores = await Store.count();
    const total_ratings = await Rating.count();
    res.json({ total_users, total_stores, total_ratings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.listUsers = async (req, res) => {
  const { name, email, address, role, sort='name', order='ASC', page=1, limit=100 } = req.query;
  const where = {};
  if (name) where.name = { [Op.iLike]: '%' + name + '%' };
  if (email) where.email = { [Op.iLike]: '%' + email + '%' };
  if (address) where.address = { [Op.iLike]: '%' + address + '%' };
  if (role) where.role = role;
  try {
    const users = await User.findAll({ where, order: [[sort, order]], limit: parseInt(limit), offset: (page-1)*limit });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.listStores = async (req, res) => {
  const { name, address, sort='name', order='ASC', page=1, limit=100 } = req.query;
  const where = {};
  if (name) where.name = { [Op.iLike]: '%' + name + '%' };
  if (address) where.address = { [Op.iLike]: '%' + address + '%' };
  try {
    const stores = await Store.findAll({ where, order: [[sort, order]], limit: parseInt(limit), offset: (page-1)*limit });
    const out = [];
    for (const s of stores) {
      const ratings = await Rating.findAll({ where: { store_id: s.id } });
      const avg = ratings.length ? Math.round((ratings.reduce((a,b)=>a+b.rating,0)/ratings.length)*10)/10 : null;
      out.push({ ...s.toJSON(), average_rating: avg });
    }
    res.json(out);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUserDetails = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    let rating = null;
    if (user.role === 'OWNER') {
      // compute owner rating by averaging ratings for stores owned by this user
      const stores = await Store.findAll({ where: { owner_id: user.id } });
      let allRatings = [];
      for (const s of stores) {
        const r = await Rating.findAll({ where: { store_id: s.id } });
        allRatings = allRatings.concat(r.map(x=>x.rating));
      }
      rating = allRatings.length ? Math.round((allRatings.reduce((a,b)=>a+b,0)/allRatings.length)*10)/10 : null;
    }
    res.json({ user, owner_rating: rating });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
