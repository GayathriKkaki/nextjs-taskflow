import { refreshTasksByPath, refreshTasksByTag } from "./actions";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

async function getTasks(): Promise<Task[]> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=5",
    {
      next: {
        tags: ["tasks"],
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return response.json();
}

export default async function TagRevalidationDemoPage() {
  const tasks = await getTasks();

  return (
    <div>
      <h1>Task List</h1>

      <form action={refreshTasksByTag}>
        <button type="submit">Revalidate Using Tag</button>
      </form>

      <form action={refreshTasksByPath}>
        <button type="submit">Revalidate Using Path</button>
      </form>

      {tasks.map((task) => (
        <div key={task.id}>
          <h3>{task.title}</h3>
          <p>{task.completed ? "Completed" : "Pending"}</p>
        </div>
      ))}
    </div>
  );
}
