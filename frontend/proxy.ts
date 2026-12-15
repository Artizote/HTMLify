import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import {
  AUTH_ONLY_ROUTES,
  PROTECTED_ROUTES,
  DASHBOARD_ROUTES,
  handleAuthOrProtectedRoute,
} from "@/lib/modules/auth/auth.proxy";

import { serverFile } from "@/lib/modules/file/file.proxy";
import { excludePaths } from "@/lib/modules/proxy/proxy.config";
import { serveTmpFile } from "@/lib/modules/tmp/tmp.proxy";

import { env } from "@/lib/env";


const tmpPaths        = ["/tmp"];
const protectedRoutes = [...AUTH_ONLY_ROUTES, ...PROTECTED_ROUTES];

const matchRoute = (pathname: string, routes: string[]) =>
  routes.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(`${route}/`),
  );

const isTmp            = (pathname: string) => matchRoute(pathname, tmpPaths);
const isDashboardRoute = (pathname: string) => matchRoute(pathname, DASHBOARD_ROUTES);
const isStaticAsset    = (pathname: string) => {
  if (
    pathname.startsWith("/_next/") ||
    pathname === "/favicon.ico"    ||
    pathname === "/favicon.svg"    ||
    pathname === "/robots.txt"     ||
    pathname === "/sitemap.xml"    ||
    pathname.startsWith("/.well-known/")
  ) {
    return true;
  }

  return false;
};


export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hostname = request.headers.get("host")?.split(":")[0] ?? "";
  const siteUrl = new URL(env.NEXT_PUBLIC_SITE_URL);
  const publicHostname = siteUrl.hostname;
  const dashboardHostname = `${env.NEXT_PUBLIC_SUBDOMAIN}.${publicHostname}`;

  // Static Assets
  if (isStaticAsset(pathname)) {
    return NextResponse.next();
  }

  // main domain to dashboard domain 
  if (hostname === publicHostname && isDashboardRoute(pathname)) {
    const url = new URL(`${pathname}${request.nextUrl.search}`, siteUrl);
    url.hostname = dashboardHostname;

    return NextResponse.redirect(url);
  }

  // TmpFile
  if (isTmp(pathname)) {
    const id = pathname.split("/")[2];

    if (id && id !== "f") {
      return await serveTmpFile(id);
    }

    return NextResponse.next();
  }

  if (excludePaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  if (protectedRoutes.some((path) => pathname.startsWith(path))) {
    return await handleAuthOrProtectedRoute(request, pathname);
  }

  // File
  return await serverFile(pathname);
}


export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|favicon.svg|sitemap.xml|robots.txt|\\.well-known).*)",
  ],
};

