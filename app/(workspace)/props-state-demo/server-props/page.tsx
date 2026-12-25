import InteractiveTaskList from "./InteractiveTaskList";

type Task = {
  id: number;
  title: string;
};

export default async function ServerPropsPage() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=5"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  const tasks: Task[] = await response.json();

  return (
    <div>
      <h1>Tasks from Server</h1>

      <InteractiveTaskList tasks={tasks} />
    </div>
  );
}
