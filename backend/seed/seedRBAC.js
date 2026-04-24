import sequelize from "../config/db.js";
import User from "../models/User.js";
import Role from "../models/Role.js";
import Permission from "../models/Permission.js";
import UserRole from "../models/UserRole.js";
import RolePermission from "../models/RolePermission.js";

async function seed() {
  try {
    await sequelize.sync({ alter: true });

    const permissionsData = [
      { name: "users.view", description: "View users" },
      { name: "users.create", description: "Create users" },
      { name: "users.update", description: "Update users" },
      { name: "users.delete", description: "Delete users" },
      { name: "roles.view", description: "View roles" },
      { name: "roles.create", description: "Create roles" },
      { name: "roles.update", description: "Update roles" },
      { name: "roles.delete", description: "Delete roles" }
    ];

    const rolesData = [
      { name: "admin", description: "System administrator" },
      { name: "manager", description: "Manager" },
      { name: "editor", description: "Editor" },
      { name: "viewer", description: "Viewer" }
    ];

    await Permission.bulkCreate(permissionsData, { ignoreDuplicates: true });
    await Role.bulkCreate(rolesData, { ignoreDuplicates: true });

    const adminRole = await Role.findOne({ where: { name: "admin" } });

    const allPermissions = await Permission.findAll();
    await adminRole.setPermissions(allPermissions);

    const [adminUser] = await User.findOrCreate({
      where: { email: "admin@example.com" },
      defaults: {
        name: "Super Admin",
        email: "admin@example.com",
        password: "Admin@123456"
      }
    });

    await adminUser.setRoles([adminRole]);

    console.log("✅ RBAC seed completed successfully");
    process.exit(0);
  } catch (err) {
    console.error("❌ RBAC seed error:", err);
    process.exit(1);
  }
}

seed();
