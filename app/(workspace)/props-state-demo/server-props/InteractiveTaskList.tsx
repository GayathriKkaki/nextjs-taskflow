"use client";

import { useState } from "react";

type Task = {
  id: number;
  title: string;
};

export default function InteractiveTaskList({ tasks }: { tasks: Task[] }) {
  const [selectedTask, setSelectedTask] = useState<number | null>(null);

  return (
    <div>
      {tasks.map((task) => (
        <div key={task.id}>
          <p>{task.title}</p>

          <button onClick={() => setSelectedTask(task.id)}>Select</button>
        </div>
      ))}

      <p>Selected task ID: {selectedTask ?? "None"}</p>
    </div>
  );
}
