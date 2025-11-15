const { Rating, Store, User } = require('../models'); // Models import
const { Op } = require('sequelize');

// Get ratings submitted by logged-in user
exports.myRatings = async (req, res) => {
  try {
    const ratings = await Rating.findAll({
      where: { user_id: req.user.id },
      include: [{ model: Store, attributes: ['name', 'address'] }]
    });
    res.json({ success: true, ratings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// Submit a new rating
exports.submitRating = async (req, res) => {
  try {
    const { store_id, rating } = req.body;

    // Check if user already rated this store
    const existing = await Rating.findOne({
      where: { user_id: req.user.id, store_id }
    });

    if (existing) {
      return res.status(400).json({ success: false, message: 'Rating already submitted. Use update.' });
    }

    const newRating = await Rating.create({
      user_id: req.user.id,
      store_id,
      rating
    });

    res.json({ success: true, rating: newRating });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// Update an existing rating
exports.updateRating = async (req, res) => {
  try {
    const { storeId } = req.params;
    const { rating } = req.body;

    const existing = await Rating.findOne({
      where: { user_id: req.user.id, store_id: storeId }
    });

    if (!existing) {
      return res.status(404).json({ success: false, message: 'Rating not found. Submit first.' });
    }

    existing.rating = rating;
    await existing.save();

    res.json({ success: true, rating: existing });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// Store Owner: Get ratings for their store
exports.ownerStoreRatings = async (req, res) => {
  try {
    // Find stores owned by this user
    const stores = await Store.findAll({ where: { owner_id: req.user.id } });

    const storeIds = stores.map(s => s.id);

    const ratings = await Rating.findAll({
      where: { store_id: { [Op.in]: storeIds } },
      include: [{ model: User, attributes: ['name', 'email'] }, { model: Store, attributes: ['name'] }]
    });

    // Calculate average ratings per store
    const avgRatings = {};
    storeIds.forEach(id => {
      const storeRatings = ratings.filter(r => r.store_id === id);
      const avg = storeRatings.length ? storeRatings.reduce((sum, r) => sum + r.rating, 0) / storeRatings.length : 0;
      avgRatings[id] = avg.toFixed(2);
    });

    res.json({ success: true, ratings, avgRatings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
