const app = require("./app");
const sequelize = require("./config/db");

require("./models/user");
require("./models/store");
require("./models/rating");

const User = require("./models/user");
const Store = require("./models/store");
const Rating = require("./models/rating");

// relations
User.hasMany(Rating);
Store.hasMany(Rating);
Rating.belongsTo(User);
Rating.belongsTo(Store);

sequelize.sync({ alter: true }).then(() => {
  console.log("DB connected");

  app.listen(5000, () => {
    console.log("Server running on 5000");
  });
});