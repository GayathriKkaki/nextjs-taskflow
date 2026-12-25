"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";

export default function TaskFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const status = searchParams.get("status") || "all";
  const priority = searchParams.get("priority") || "all";

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    const query = params.toString();

    router.push(query ? `${pathname}?${query}` : pathname);
  };

  return (
    <div>
      <h2>Filter Tasks</h2>

      <div>
        <label>Status: </label>

        <select
          value={status}
          onChange={(e) => updateFilter("status", e.target.value)}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <br />

      <div>
        <label>Priority: </label>

        <select
          value={priority}
          onChange={(e) => updateFilter("priority", e.target.value)}
        >
          <option value="all">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <br />

      <p>Selected Status: {status}</p>
      <p>Selected Priority: {priority}</p>
    </div>
  );
}
