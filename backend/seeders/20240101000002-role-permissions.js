export default {
  async up(queryInterface, Sequelize) {
    const roles = await queryInterface.sequelize.query(
      `SELECT id, name FROM roles;`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    const permissions = await queryInterface.sequelize.query(
      `SELECT id, name FROM permissions;`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    const findRole = (name) => roles.find(r => r.name === name).id;
    const findPermission = (name) => permissions.find(p => p.name === name).id;

    const adminPermissions = permissions
      .filter(p => !['clear_logs','delete_role','delete_user','delete_project','delete_bot'].includes(p.name))
      .map(p => ({
        role_id: findRole('admin'),
        permission_id: p.id,
        createdAt: new Date(),
        updatedAt: new Date()
      }));

    const managerPermissions = [
      'create_project','update_project','view_projects',
      'create_bot','update_bot','view_bots',
      'create_content','update_content','view_content',
      'view_users','view_invoices','view_activity_logs'
    ].map(name => ({
      role_id: findRole('manager'),
      permission_id: findPermission(name),
      createdAt: new Date(),
      updatedAt: new Date()
    }));

    const supportPermissions = [
      'view_users','view_activity_logs','view_projects','view_bots'
    ].map(name => ({
      role_id: findRole('support'),
      permission_id: findPermission(name),
      createdAt: new Date(),
      updatedAt: new Date()
    }));

    const userPermissions = [
      'view_content','view_projects','view_bots','view_files'
    ].map(name => ({
      role_id: findRole('user'),
      permission_id: findPermission(name),
      createdAt: new Date(),
      updatedAt: new Date()
    }));

    await queryInterface.bulkInsert('rolepermissions', [
      ...adminPermissions,
      ...managerPermissions,
      ...supportPermissions,
      ...userPermissions
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('rolepermissions', null, {});
  }
};
