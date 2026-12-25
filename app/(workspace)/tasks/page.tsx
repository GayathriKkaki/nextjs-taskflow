// import { Suspense } from "react";
// import TaskFilters from "./TaskFilters";

import Counter from "@/components/Counter";

// export default function TasksPage() {
//   return (
//     <div>
//       <h1>My Tasks</h1>

//       <Suspense fallback={<p>Loading filters...</p>}>
//         <TaskFilters />
//       </Suspense>
//     </div>
//   );
// }

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

async function getTasks(): Promise<Task[]> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=5"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return response.json();
}

export default async function TasksPage() {
  const tasks = await getTasks();

  return (
    <div>
      <h1>My Tasks</h1>
      <Counter />

      {tasks.map((task) => (
        <div key={task.id}>
          <h3>{task.title}</h3>
          <p>{task.completed ? "Completed" : "Pending"}</p>
        </div>
      ))}
    </div>
  );
}
