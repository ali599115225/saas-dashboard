export async function fetchProducts({ page = 1, limit = 10, search = "" }) {
  const params = new URLSearchParams({ page, limit, search });
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products?` + params.toString(),
    { credentials: "include" }
  );
  return res.json();
}

export async function createProduct(data) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateProduct(id, data) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteProduct(id) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  return res.json();
}
