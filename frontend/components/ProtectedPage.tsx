"use client";

import { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

type Props = {
  children: ReactNode;
};

export default function ProtectedPage({ children }: Props) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  if (isLoading) {
    return <div className="p-4">Loading...</div>;
  }

  if (!user) {
    router.push("/login");
    return null;
  }

  return <>{children}</>;
}
