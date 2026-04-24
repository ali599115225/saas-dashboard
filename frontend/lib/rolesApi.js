export async function fetchRoles(query = "") {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/roles${query}`,
    { credentials: "include" }
  );
  return res.json();
}

export async function createRole(data) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/roles`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );
  return res.json();
}

export async function updateRole(id, data) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/roles/${id}`,
    {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );
  return res.json();
}

export async function deleteRole(id) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/roles/${id}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );
  return res.json();
}
