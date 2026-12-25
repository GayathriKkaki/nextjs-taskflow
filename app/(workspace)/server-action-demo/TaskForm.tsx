import { createTask } from "./actions";

export default function TaskForm() {
  return (
    <form action={createTask}>
      <div>
        <label htmlFor="title">Task Title</label>

        <input
          type="text"
          id="title"
          name="title"
          placeholder="Enter task title"
          required
        />
      </div>

      <button type="submit">Create Task</button>
    </form>
  );
}
