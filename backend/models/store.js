const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Store = sequelize.define("store", {
  name: DataTypes.STRING,
  email: DataTypes.STRING,
  address: DataTypes.STRING,
  ownerId: DataTypes.INTEGER,
});

module.exports = Store;