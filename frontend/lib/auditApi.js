export async function fetchAudit() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/audit`, {
    credentials: "include",
  });
  return res.json();
}
