export default {
  async up(queryInterface) {
    return queryInterface.bulkInsert("roles", [
      {
        name: "super_admin",
        description: "Full access",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "admin",
        description: "System administrator",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "manager",
        description: "Operations manager",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "support",
        description: "Support team",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "user",
        description: "Regular user",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    return queryInterface.bulkDelete("roles", null, {});
  },
};
