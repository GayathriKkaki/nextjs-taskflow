"use client";

import { useState } from "react";

import Button from "../ui/Button/Button";
import Card from "../ui/Card/Card";
import Input from "../ui/Input/Input";

export default function ReusableComponentsDemo() {
  const [taskName, setTaskName] = useState("");

  const handleSave = () => {
    if (!taskName.trim()) return;

    alert(`Task created: ${taskName}`);
    setTaskName("");
  };

  return (
    <div>
      <Card
        title="Create Task"
        description="Enter a task name to create a new task."
      >
        <Input
          label="Task Name"
          placeholder="Enter task name"
          value={taskName}
          onChange={setTaskName}
        />

        <div style={{ marginTop: "16px" }}>
          <Button onClick={handleSave}>Create Task</Button>

          <Button variant="secondary" onClick={() => setTaskName("")}>
            Clear
          </Button>
        </div>
      </Card>
    </div>
  );
}
