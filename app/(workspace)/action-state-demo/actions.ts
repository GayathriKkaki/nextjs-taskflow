"use server";

export type CreateTaskState = {
  success: boolean;
  message: string;
};

export async function createTaskWithState(
  previousState: CreateTaskState,
  formData: FormData
): Promise<CreateTaskState> {
  const title = formData.get("title");

  // Server-side validation
  if (typeof title !== "string" || !title.trim()) {
    return {
      success: false,
      message: "Please enter a task title.",
    };
  }

  // Simulate creating a task
  console.log("Creating task:", title.trim());

  return {
    success: true,
    message: `Task "${title.trim()}" created successfully!`,
  };
}
