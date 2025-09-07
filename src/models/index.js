import sequelize from "../config/db.js";
import User from "./user.js";
import Task from "./task.js";

// Set up associations
User.hasMany(Task, { foreignKey: "userId" });
Task.belongsTo(User, { foreignKey: "userId" });

const db = {
  sequelize,
  User,
  Task
};

export default db;
