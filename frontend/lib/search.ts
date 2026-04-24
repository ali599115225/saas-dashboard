export async function globalSearch(query: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/search?q=${encodeURIComponent(query)}`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  return res.json();
}
