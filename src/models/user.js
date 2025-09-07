import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import bcrypt from "bcrypt";

const User = sequelize.define("User", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true,
    validate: { isEmail: true }},
  password: { type: DataTypes.STRING, allowNull: false }
}, {
  tableName: "users",
  hooks: {
    beforeCreate: async (user) => {
      const hash = await bcrypt.hash(user.password, 10);
      user.password = hash;
    },
    beforeUpdate: async (user) => {
      if (user.changed("password")) {
        const hash = await bcrypt.hash(user.password, 10);
        user.password = hash;
      }
    }
  }
});

User.prototype.validatePassword = function(password) {
  return bcrypt.compare(password, this.password);
};

export default User;
