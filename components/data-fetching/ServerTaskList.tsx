type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export default async function ServerTaskList() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=5"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  const tasks: Task[] = await response.json();

  return (
    <div>
      <h2>Tasks from API</h2>

      {tasks.map((task) => (
        <div key={task.id}>
          <h3>{task.title}</h3>
          <p>{task.completed ? "Completed" : "Pending"}</p>
        </div>
      ))}
    </div>
  );
}
