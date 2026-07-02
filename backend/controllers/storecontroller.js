const { Store, Rating } = require("../models");

exports.getStores = async (req, res) => {
  try {
    const stores = await Store.findAll();

    const result = await Promise.all(
      stores.map(async (store) => {
        const ratings = await Rating.findAll({
          where: { storeId: store.id }
        });

        const avg =
          ratings.reduce((a, b) => a + b.rating, 0) /
          (ratings.length || 1);

        const userRating = await Rating.findOne({
          where: {
            storeId: store.id,
            userId: req.user.id
          }
        });

        return {
          ...store.dataValues,
          avgRating: Number(avg.toFixed(1)),
          userRating: userRating?.rating || null
        };
      })
    );

    res.json(result);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.createStore = async (req, res) => {
  try {
    const store = await Store.create(req.body);
    res.json(store);
  } catch (err) {
    res.status(500).json(err.message);
  }
};