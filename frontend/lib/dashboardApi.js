export async function fetchDashboardStats() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/dashboard`, {
    credentials: "include",
  });
  return res.json();
}
