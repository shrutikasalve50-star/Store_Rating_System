const { Store, Rating } = require("../models");

const getAllStores = async (req, res) => {
  try {
    const stores = await Store.findAll();
    res.json(stores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const searchStores = async (req, res) => {
  try {
    const { query } = req.query;

    const stores = await Store.findAll({
      where: {
        name: query
      }
    });

    res.json(stores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const submitRating = async (req, res) => {
  try {
    const userId = req.user.id;
    const { storeId, rating } = req.body;

    const existing = await Rating.findOne({
      where: { userId, storeId }
    });

    if (existing) {
      existing.rating = rating;
      await existing.save();
      return res.json({ message: "Rating updated", existing });
    }

    const newRating = await Rating.create({
      userId,
      storeId,
      rating
    });

    res.json(newRating);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getMyRatings = async (req, res) => {
  try {
    const userId = req.user.id;

    const ratings = await Rating.findAll({
      where: { userId }
    });

    res.json(ratings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAllStores,
  searchStores,
  submitRating,
  getMyRatings
};