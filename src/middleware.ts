import { NextRequest, NextResponse } from "next/server";

// --- Helper: decode base64 URL-safe JWT payload ---
function base64UrlDecode(str: string): string {
  str = str.replace(/-/g, "+").replace(/_/g, "/");
  const padded = str.padEnd(str.length + ((4 - (str.length % 4)) % 4), "=");
  return atob(padded);
}

function decodeJWT(token: string): Record<string, any> | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const payload = JSON.parse(base64UrlDecode(parts[1]));
    return payload;
  } catch (error) {
    console.error("❌ JWT decode error:", error);
    return null;
  }
}

function isTokenExpired(token: string): boolean {
  const decoded = decodeJWT(token);
  if (!decoded || !decoded.exp) return true;
  const currentTime = Math.floor(Date.now() / 1000);
  return decoded.exp < currentTime;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  let isLoggedIn = false;
  let shouldRefreshToken = false;

  // --- Token validation logic ---
  if (accessToken) {
    if (!isTokenExpired(accessToken)) {
      isLoggedIn = true;
      console.log("✅ Access token valid");
    } else if (refreshToken && !isTokenExpired(refreshToken)) {
      isLoggedIn = true;
      shouldRefreshToken = true;
      console.log("⚠️ Access token expired but refresh token valid");
    } else {
      console.log("❌ Both tokens expired");
    }
  }

  console.log("User logged in:", isLoggedIn);

  // --- Routes ---
  const protectedRoutes = ["/", "/profile"]; // only root path is protected
  const publicRoutes = ["/login", "/register", "/forgot-password"];

  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
  const isPublicRoute = publicRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // --- Protect root page ("/") ---
  if (isProtectedRoute && !isLoggedIn) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("message", "Please login to access this page.");
    return NextResponse.redirect(url);
  }

  // --- Prevent logged-in users from accessing public pages ---
  if (isPublicRoute && isLoggedIn) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  const response = NextResponse.next();

  // --- Add header if token refresh needed ---
  if (shouldRefreshToken) {
    response.headers.set("x-should-refresh-token", "true");
  }

  return response;
}

// --- Middleware matcher configuration ---
export const config = {
  matcher: ["/", "/login", "/register", "/forgot-password", "/profile"],
};
