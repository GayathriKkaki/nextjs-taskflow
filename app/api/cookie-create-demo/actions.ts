"use server";

import { cookies } from "next/headers";

export async function setThemeCookie() {
  const cookieStore = await cookies();

  cookieStore.set("theme", "dark", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/",
  });
}
