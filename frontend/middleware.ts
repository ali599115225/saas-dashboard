import { NextResponse } from "next/server";

export function middleware(req) {
  const token = req.cookies.get("token")?.value;

  // الصفحات التي تتطلب تسجيل دخول
  const protectedRoutes = [
    "/dashboard",
    "/users",
    "/roles",
    "/permissions",
    "/products",
    "/orders",
    "/logs"
  ];

  const url = req.nextUrl.pathname;

  // لو المستخدم يحاول يدخل صفحة محمية بدون تسجيل دخول
  if (protectedRoutes.some((route) => url.startsWith(route))) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/users/:path*",
    "/roles/:path*",
    "/permissions/:path*",
    "/products/:path*",
    "/orders/:path*",
    "/logs/:path*",
  ],
};
