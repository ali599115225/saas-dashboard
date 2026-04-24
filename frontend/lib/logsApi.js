export async function fetchLogs(query = "") {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/logs${query}`,
    { credentials: "include" }
  );
  return res.json();
}
