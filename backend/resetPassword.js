import bcrypt from "bcryptjs";
import User from "./models/User.js";
import sequelize from "./config/db.js"; // ← هذا هو اسم ملفك الصحيح

const reset = async () => {
  try {
    await sequelize.sync();

    const hashed = await bcrypt.hash("SuperAdmin123!", 10);

    await User.update(
      { password: hashed },
      { where: { email: "super@admin.com" } }
    );

    console.log("Password reset done");
  } catch (err) {
    console.error("Error resetting password:", err);
  } finally {
    process.exit();
  }
};

reset();
