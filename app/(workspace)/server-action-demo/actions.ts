"use server";

export async function createTask(formData: FormData):Promise<void> {
  const title = formData.get("title");

  if (!title || typeof title !== "string") {
    throw new Error("Task title is required");
  }

  // In a real application, save this task in the database.
  console.log("Creating task:", title);

  console.log("Task created successfully");

//   return {
//     success: true,
//     message: "Task created successfully",
//   };
}
