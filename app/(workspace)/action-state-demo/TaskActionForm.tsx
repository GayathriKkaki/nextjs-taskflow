"use client";

import { useActionState } from "react";
import { createTaskWithState, type CreateTaskState } from "./actions";

const initialState: CreateTaskState = {
  success: false,
  message: "",
};

export default function TaskActionForm() {
  const [state, formAction, isPending] = useActionState(
    createTaskWithState,
    initialState
  );

  return (
    <form action={formAction}>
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

      <button type="submit" disabled={isPending}>
        {isPending ? "Creating..." : "Create Task"}
      </button>

      {state.message && <p role="status">{state.message}</p>}
    </form>
  );
}
