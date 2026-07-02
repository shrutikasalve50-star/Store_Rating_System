const { Rating } = require("../models");

exports.addRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;

    const existing = await Rating.findOne({
      where: { userId: req.user.id, storeId }
    });

    if (existing) {
      existing.rating = rating;
      await existing.save();
      return res.json({ message: "Rating updated" });
    }

    await Rating.create({
      userId: req.user.id,
      storeId,
      rating
    });

    res.json({ message: "Rating added" });
  } catch (err) {
    res.status(500).json(err.message);
  }
};