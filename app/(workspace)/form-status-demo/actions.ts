"use server";

export async function submitContactForm(formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !email.trim()
  ) {
    throw new Error("Name and email are required.");
  }

  // Simulate a slow API operation
  await new Promise((resolve) => setTimeout(resolve, 2000));

  console.log("Contact form submitted:", {
    name,
    email,
  });
}
