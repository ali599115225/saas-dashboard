export async function fetchUsers(query = "") {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/users${query}`,
    { credentials: "include" }
  );
  return res.json();
}

export async function createUser(data) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/users`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );
  return res.json();
}

export async function updateUser(id, data) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/users/${id}`,
    {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );
  return res.json();
}

export async function deleteUser(id) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/users/${id}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );
  return res.json();
}
