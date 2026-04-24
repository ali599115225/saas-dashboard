export const permissionGroups = [
  {
    group: "Users Management",
    permissions: [
      { name: "users.view", description: "View users list" },
      { name: "users.create", description: "Create new users" },
      { name: "users.edit", description: "Edit existing users" },
      { name: "users.delete", description: "Delete users" },
    ],
  },
  {
    group: "Roles Management",
    permissions: [
      { name: "roles.view", description: "View roles list" },
      { name: "roles.create", description: "Create new roles" },
      { name: "roles.edit", description: "Edit existing roles" },
      { name: "roles.delete", description: "Delete roles" },
      { name: "manage_permissions", description: "Manage role permissions" },
    ],
  },
  {
    group: "Products",
    permissions: [
      { name: "products.view", description: "View products" },
      { name: "products.create", description: "Create products" },
      { name: "products.edit", description: "Edit products" },
      { name: "products.delete", description: "Delete products" },
    ],
  },
  {
    group: "Orders",
    permissions: [
      { name: "orders.view", description: "View orders" },
      { name: "orders.create", description: "Create orders" },
      { name: "orders.edit", description: "Edit orders" },
      { name: "orders.delete", description: "Delete orders" },
    ],
  },
  {
    group: "Settings",
    permissions: [
      { name: "settings.view", description: "View settings" },
      { name: "settings.update", description: "Update settings" },
    ],
  },
  {
    group: "Logs",
    permissions: [
      { name: "logs.view", description: "View system logs" },
    ],
  },
  {
    group: "Dashboard",
    permissions: [
      { name: "dashboard.view", description: "Access dashboard" },
    ],
  },
];
