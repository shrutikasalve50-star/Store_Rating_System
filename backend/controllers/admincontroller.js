const { User, Store, Rating } = require("../models");

exports.dashboard = async (req, res) => {
  try {
    const users = await User.count();
    const stores = await Store.count();
    const ratings = await Rating.count();

    res.json({ users, stores, ratings });
  } catch (err) {
    res.status(500).json(err.message);
  }
};