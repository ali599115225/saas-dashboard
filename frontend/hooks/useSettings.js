import { useEffect, useState } from "react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function useSettings() {
  const { can } = useRBAC();
  const [settings, setSettings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!can(PERMISSIONS.settings.view)) {
      setSettings([]);
      setIsLoading(false);
      return;
    }

    async function fetchSettings() {
      try {
        const res = await fetch("http://127.0.0.1:5500/api/settings", {
          credentials: "include",
        });
        const data = await res.json();
        setSettings(data);
      } catch {
        setSettings([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchSettings();
  }, [can]);

  return { settings, isLoading };
}
