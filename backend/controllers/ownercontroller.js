const { Store, Rating, User } = require("../models");

exports.dashboard = async (req, res) => {
  try {
    const store = await Store.findOne({
      where: { ownerId: req.user.id }
    });

    const ratings = await Rating.findAll({
      where: { storeId: store.id }
    });

    const avg =
      ratings.reduce((a, b) => a + b.rating, 0) /
      (ratings.length || 1);

    const users = await Promise.all(
      ratings.map(async (r) => {
        const user = await User.findByPk(r.userId);
        return {
          name: user.name,
          rating: r.rating
        };
      })
    );

    res.json({
      avgRating: Number(avg.toFixed(1)),
      users
    });
  } catch (err) {
    res.status(500).json(err.message);
  }
};