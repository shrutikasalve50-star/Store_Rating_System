const router = require("express").Router();
const auth = require("../middleware/authmiddleware");

const Store = require("../models/store");
const Rating = require("../models/rating");

// GET STORES
router.get("/stores", auth, async (req, res) => {
  const stores = await Store.findAll();

  const result = await Promise.all(
    stores.map(async (s) => {
      const ratings = await Rating.findAll({
        where: { storeId: s.id },
      });

      const avg =
        ratings.reduce((a, b) => a + b.rating, 0) /
        (ratings.length || 1);

      const userRating = await Rating.findOne({
        where: { userId: req.user.id, storeId: s.id },
      });

      return {
        ...s.toJSON(),
        avgRating: avg,
        userRating: userRating?.rating || null,
      };
    })
  );

  res.json(result);
});

// RATE STORE
router.post("/rate", auth, async (req, res) => {
  try {
    const { storeId, rating } = req.body;

    let r = await Rating.findOne({
      where: {
        userId: req.user.id,
        storeId,
      },
    });

    if (r) {
      r.rating = rating;
      await r.save();
      return res.json(r);
    }

    const newRating = await Rating.create({
      userId: req.user.id,
      storeId,
      rating,
    });

    return res.json(newRating);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});
module.exports = router;