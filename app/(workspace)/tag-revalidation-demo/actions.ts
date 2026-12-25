"use server";

import { revalidatePath, revalidateTag } from "next/cache";

export async function refreshTasksByTag() {
  revalidateTag("tasks", "max");
}

export async function refreshTasksByPath() {
  revalidatePath("/tag-revalidation-demo");
}
