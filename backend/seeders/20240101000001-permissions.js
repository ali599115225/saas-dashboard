export default {
  async up(queryInterface) {
    const permissions = [
      'create_user','view_users','update_user','delete_user','suspend_user','reset_user_password','assign_roles_to_user',
      'create_role','view_roles','update_role','delete_role','assign_permissions_to_role','view_permissions',
      'create_content','update_content','delete_content','view_content',
      'update_system_settings','update_security_settings','update_email_settings','update_payment_settings',
      'view_invoices','create_invoice','refund_invoice','manage_subscriptions','update_plans',
      'view_activity_logs','clear_logs',
      'upload_file','delete_file','view_files',
      'create_api_key','revoke_api_key','view_api_keys',
      'create_bot','update_bot','delete_bot','view_bots',
      'create_project','update_project','delete_project','view_projects'
    ];

    await queryInterface.bulkInsert(
      'permissions',
      permissions.map(p => ({
        name: p,
        description: p,
        createdAt: new Date(),
        updatedAt: new Date()
      }))
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('permissions', null, {});
  }
};
