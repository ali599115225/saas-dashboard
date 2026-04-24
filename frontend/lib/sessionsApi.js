export async function fetchMySessions() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/sessions/my`,
    { credentials: "include" }
  );
  return res.json();
}

export async function revokeSession(id) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/sessions/revoke/${id}`,
    {
      method: "POST",
      credentials: "include",
    }
  );
  return res.json();
}

export async function revokeAllSessions() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/sessions/revoke-all`,
    {
      method: "POST",
      credentials: "include",
    }
  );
  return res.json();
}
