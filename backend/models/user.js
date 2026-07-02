const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define("user", {
  name: DataTypes.STRING,
  email: { type: DataTypes.STRING, unique: true },
  password: DataTypes.STRING,
  address: DataTypes.STRING,
  role: {
    type: DataTypes.ENUM("system_admin", "normal_user", "store_owner"),
    defaultValue: "normal_user",
  },
  resetToken: DataTypes.STRING,
  resetTokenExp: DataTypes.DATE,
});

module.exports = User;