"use client";

import { useState } from "react";
import TaskInput from "./TaskInput";
import TaskList from "./TaskList";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Learn React",
    completed: true,
  },
  {
    id: 2,
    title: "Learn Next.js",
    completed: false,
  },
];

export default function TaskDashboard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      completed: false,
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  };

  const toggleTask = (id: number) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div>
      <h1>Task Dashboard</h1>

      <TaskInput onAddTask={addTask} />

      <TaskList tasks={tasks} onToggleTask={toggleTask} />
    </div>
  );
}
