export async function fetchProfile() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/profile`, {
    credentials: "include",
  });
  return res.json();
}

export async function updateProfile(data) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/profile`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function changePassword(data) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/profile/password`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateAvatar(data) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/profile/avatar`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function toggleTwoFactor(data) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/profile/2fa`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function fetchUserActivity() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/profile/activity`, {
    credentials: "include",
  });
  return res.json();
}
