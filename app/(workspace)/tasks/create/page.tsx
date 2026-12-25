"use client";

import { useRouter } from "next/navigation";

export default function CreateTaskPage() {
  const router = useRouter();

  const handleSubmit = () => {
    // Later, we'll save task data using an API.

    router.push("/tasks");
  };

  return (
    <div>
      <h1>Create Task</h1>

      <button onClick={handleSubmit}>Save Task</button>
    </div>
  );
}
