"use client";

import { useEffect, useState } from "react";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  // GET API
  const fetchTasks = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/frontend-tasks");

      if (!response.ok) {
        throw new Error("Failed to fetch tasks");
      }

      const result = await response.json();

      setTasks(result.data);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch tasks when component mounts
  useEffect(() => {
    fetchTasks();
  }, []);

  // POST API
  const createTask = async () => {
    if (!title.trim()) return;

    try {
      const response = await fetch("/api/frontend-tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title }),
      });

      if (!response.ok) {
        throw new Error("Failed to create task");
      }

      const result = await response.json();

      // Add newly created task to UI
      setTasks((previousTasks) => [...previousTasks, result.data]);

      setTitle("");
    } catch (error) {
      console.error("Create error:", error);
    }
  };

  return (
    <main>
      <h1>TaskFlow – API Integration</h1>

      <div>
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <button onClick={createTask}>Add Task</button>
      </div>

      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <div>
          {tasks.map((task) => (
            <div key={task.id}>
              <h3>{task.title}</h3>
              <p>{task.completed ? "Completed" : "Pending"}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
