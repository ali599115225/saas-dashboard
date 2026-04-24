export async function fetchNotifications() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/notifications`, {
    credentials: "include",
  });
  return res.json();
}

export async function markNotification(id) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/notifications/read/${id}`,
    {
      method: "POST",
      credentials: "include",
    }
  );
  return res.json();
}

export async function markAllNotifications() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/notifications/read-all`,
    {
      method: "POST",
      credentials: "include",
    }
  );
  return res.json();
}
