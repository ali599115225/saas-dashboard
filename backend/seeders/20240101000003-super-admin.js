import bcrypt from 'bcryptjs';

export default {
  async up(queryInterface, Sequelize) {
    const password = await bcrypt.hash('SuperAdmin123!', 10);

    // 1) إدخال المستخدم
    await queryInterface.bulkInsert('users', [{
      name: 'Super Admin',
      email: 'super@admin.com',
      password: password,
      createdAt: new Date(),
      updatedAt: new Date()
    }]);

    // 2) جلب المستخدم بعد الإدخال
    const [user] = await queryInterface.sequelize.query(
      `SELECT id FROM users WHERE email = 'super@admin.com';`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    // 3) جلب دور super_admin
    const [role] = await queryInterface.sequelize.query(
      `SELECT id FROM roles WHERE name = 'super_admin';`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    // 4) ربط المستخدم بالدور
    await queryInterface.bulkInsert('userroles', [{
      user_id: user.id,
      role_id: role.id,
      createdAt: new Date(),
      updatedAt: new Date()
    }]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('userroles', null, {});
    await queryInterface.bulkDelete('users', { email: 'super@admin.com' });
  }
};
