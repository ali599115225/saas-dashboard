"use client";

import Protected from "@/components/Protected";
import { PERMISSIONS } from "@/lib/rbac";

// ... كودك القديم

// مثال داخل JSX:
{
  /* زر Settings في النافبار */
}
<Protected required={PERMISSIONS.settings.view}>
  <button className="px-3 py-1 text-sm rounded-lg border">
    Settings
  </button>
</Protected>;
