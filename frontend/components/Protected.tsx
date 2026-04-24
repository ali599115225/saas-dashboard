"use client";

import { ReactNode } from "react";
import { useRBAC } from "@/lib/rbac";
import type { Permission } from "@/context/AuthContext";

type Props = {
  children: ReactNode;
  required?: Permission | Permission[];
  anyOf?: Permission | Permission[];
  fallback?: ReactNode;
};

export default function Protected({ children, required, anyOf, fallback = null }: Props) {
  const { can, canAny } = useRBAC();

  if (required && !can(required)) return <>{fallback}</>;
  if (anyOf && !canAny(anyOf)) return <>{fallback}</>;

  return <>{children}</>;
}
