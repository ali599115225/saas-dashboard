import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const Log = sequelize.define("Log", {
  action: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  details: {
    type: DataTypes.TEXT,
    allowNull: true,
  }
});

// علاقة السجل مع المستخدم
Log.belongsTo(User, { foreignKey: "userId", as: "user" });

export default Log;
