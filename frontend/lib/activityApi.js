export async function fetchActivity() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/activity`, {
    credentials: "include",
  });
  return res.json();
}
