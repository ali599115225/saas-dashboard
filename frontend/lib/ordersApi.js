export async function fetchOrders({ page = 1, limit = 10, search = "" }) {
  const params = new URLSearchParams({ page, limit, search });
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/orders?` + params.toString(),
    { credentials: "include" }
  );
  return res.json();
}

export async function createOrder(data) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateOrder(id, data) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteOrder(id) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  return res.json();
}
