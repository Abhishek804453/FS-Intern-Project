const express = require('express');
const router = express.Router();
const { authenticate } = require('../middlewares/auth');
const Store = require('../models/Store');
const Rating = require('../models/Rating');
const { Op } = require('sequelize');

router.get('/', authenticate, async (req, res) => {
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
      const userRating = await Rating.findOne({ where: { store_id: s.id, user_id: req.user.id } });
      out.push({ ...s.toJSON(), average_rating: avg, user_rating: userRating ? userRating.rating : null });
    }
    res.json(out);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
