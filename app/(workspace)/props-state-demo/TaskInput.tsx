"use client";

import { useState } from "react";

type TaskInputProps = {
  onAddTask: (title: string) => void;
};

export default function TaskInput({ onAddTask }: TaskInputProps) {
  const [title, setTitle] = useState("");

  const handleSubmit = () => {
    if (!title.trim()) return;

    onAddTask(title);
    setTitle("");
  };

  return (
    <div>
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Enter task title"
      />

      <button onClick={handleSubmit}>Add Task</button>
    </div>
  );
}
