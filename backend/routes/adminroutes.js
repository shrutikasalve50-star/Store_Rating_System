const router = require("express").Router();
const auth = require("../middleware/authmiddleware");
const role = require("../middleware/rolemiddleware");

const User = require("../models/user");
const Store = require("../models/store");
const Rating = require("../models/rating");

// STATS
router.get("/stats", auth, role(["system_admin"]), async (req, res) => {
  res.json({
    users: await User.count(),
    stores: await Store.count(),
    ratings: await Rating.count(),
  });
});

// USERS (FILTER + SORT)
router.get("/users", auth, role(["system_admin"]), async (req, res) => {
  const { sort = "name", order = "ASC" } = req.query;

  const users = await User.findAll({
    order: [[sort, order]],
  });

  res.json(users);
});

// STORES
router.get("/stores", auth, role(["system_admin"]), async (req, res) => {
  const stores = await Store.findAll();
  res.json(stores);
});

// ADD USER
router.post("/user", auth, role(["system_admin"]), async (req, res) => {
  res.json(await User.create(req.body));
});

// ADD STORE
router.post("/store", auth, role(["system_admin"]), async (req, res) => {
  res.json(await Store.create(req.body));
});

module.exports = router;