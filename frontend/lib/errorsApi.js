export async function fetchErrors() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/errors`, {
    credentials: "include",
  });
  return res.json();
}
