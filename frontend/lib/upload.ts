// frontend/lib/upload.ts

// ===============================
// رفع صورة واحدة
// ===============================
export async function uploadImage(file: File) {
  const form = new FormData();
  form.append("file", file);

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/upload/image`, {
    method: "POST",
    credentials: "include",
    body: form,
  });

  return res.json();
}

// ===============================
// رفع ملف واحد (PDF, ZIP, DOCX...)
// ===============================
export async function uploadFile(file: File) {
  const form = new FormData();
  form.append("file", file);

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/upload/file`, {
    method: "POST",
    credentials: "include",
    body: form,
  });

  return res.json();
}

// ===============================
// رفع صورة Avatar
// ===============================
export async function uploadAvatar(file: File) {
  const form = new FormData();
  form.append("file", file);

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/upload/avatar`, {
    method: "POST",
    credentials: "include",
    body: form,
  });

  return res.json();
}

// ===============================
// رفع ملفات متعددة (10 ملفات)
// ===============================
export async function uploadMultiple(files: File[]) {
  const form = new FormData();
  files.forEach((file) => form.append("files", file));

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/upload/multi`, {
    method: "POST",
    credentials: "include",
    body: form,
  });

  return res.json();
}

// ===============================
// حذف ملف من السيرفر
// ===============================
export async function deleteUploadedFile(filename: string, folder: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/upload/delete`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ filename, folder }),
  });

  return res.json();
}
