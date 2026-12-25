"use server";

import { redirect } from "next/navigation";

export async function loginAction(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (email !== "admin@example.com" || password !== "123456") {
    throw new Error("Invalid email or password");
  }

  // Normally, authenticate the user and create a session here.

  redirect("/dashboard");
}
