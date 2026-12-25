"use client";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

type TaskListProps = {
  tasks: Task[];
  onToggleTask: (id: number) => void;
};

export default function TaskList({ tasks, onToggleTask }: TaskListProps) {
  return (
    <div>
      <h2>Task List</h2>

      {tasks.map((task) => (
        <div key={task.id}>
          <h3>{task.title}</h3>

          <p>{task.completed ? "Completed" : "Pending"}</p>

          <button onClick={() => onToggleTask(task.id)}>
            {task.completed ? "Undo" : "Complete"}
          </button>
        </div>
      ))}
    </div>
  );
}
