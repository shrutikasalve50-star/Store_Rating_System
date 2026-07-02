const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Rating = sequelize.define("rating", {
  rating: { type: DataTypes.INTEGER, validate: { min: 1, max: 5 } },
  userId: DataTypes.INTEGER,
  storeId: DataTypes.INTEGER,
});

module.exports = Rating;