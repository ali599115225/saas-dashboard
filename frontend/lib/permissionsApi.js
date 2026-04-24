export async function fetchPermissions() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/permissions`,
    { credentials: "include" }
  );
  return res.json();
}

export async function fetchRolePermissions(roleId) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/permissions/role/${roleId}`,
    { credentials: "include" }
  );
  return res.json();
}

export async function updateRolePermissions(roleId, permissions) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/permissions/role/${roleId}`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ permissions }),
    }
  );
  return res.json();
}
