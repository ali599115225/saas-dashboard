"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Shield,
  Settings,
  FileText,
  ShoppingCart,
  Package,
} from "lucide-react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { canAny } = useRBAC();

  const menu = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: <LayoutDashboard size={20} />,
      required: [PERMISSIONS.users.view, PERMISSIONS.roles.view],
    },
    {
      name: "Users",
      href: "/users",
      icon: <Users size={20} />,
      required: [PERMISSIONS.users.view],
    },
    {
      name: "Roles",
      href: "/roles",
      icon: <Shield size={20} />,
      required: [PERMISSIONS.roles.view],
    },
    {
      name: "Products",
      href: "/products",
      icon: <Package size={20} />,
      required: [PERMISSIONS.products.view],
    },
    {
      name: "Orders",
      href: "/orders",
      icon: <ShoppingCart size={20} />,
      required: [PERMISSIONS.orders.view],
    },
    {
      name: "Logs",
      href: "/logs",
      icon: <FileText size={20} />,
      required: [PERMISSIONS.logs.view],
    },
    {
      name: "Settings",
      href: "/settings",
      icon: <Settings size={20} />,
      required: [PERMISSIONS.settings.view],
    },
  ];

  const visibleMenu = menu.filter((item) =>
    item.required ? canAny(item.required) : true
  );

  return (
    <aside
      className={`
        h-screen border-r dark:border-gray-800 bg-white dark:bg-gray-900 
        transition-all duration-300 fixed top-0 left-0 z-50
        ${collapsed ? "w-20" : "w-64"}
      `}
    >
      {/* Header / Toggle */}
      <div className="flex items-center justify-between px-4 h-16 border-b dark:border-gray-800">
        {!collapsed && <span className="font-bold">Admin Panel</span>}
        <button
          onClick={() => setCollapsed((v) => !v)}
          className="text-gray-500 text-sm"
        >
          {collapsed ? "»" : "«"}
        </button>
      </div>

      <nav className="mt-4 space-y-1">
        {visibleMenu.map((item) => {
          const active = pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex items-center gap-3 px-4 py-3 mx-2 rounded-lg
                transition-colors cursor-pointer
                ${
                  active
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
                }
              `}
            >
              {item.icon}
              {!collapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
