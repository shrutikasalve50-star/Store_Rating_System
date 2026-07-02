const router = require("express").Router();
const auth = require("../middleware/authmiddleware");

const Store = require("../models/store");
const Rating = require("../models/rating");
const User = require("../models/user");

router.get("/dashboard", auth, async (req, res) => {
  const store = await Store.findOne({
    where: { ownerId: req.user.id },
  });

  const ratings = await Rating.findAll({
    where: { storeId: store.id },
    include: [User],
  });

  const avg =
    ratings.reduce((a, b) => a.rating + b.rating, 0) /
    (ratings.length || 1);

  res.json({ store, avg, ratings });
});

module.exports = router;