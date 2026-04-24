export async function fetchSettings() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/settings`, {
    credentials: "include",
  });
  return res.json();
}

export async function updateSettings(data) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/settings`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}
