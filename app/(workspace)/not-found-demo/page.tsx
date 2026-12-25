import Link from "next/link";

export default function NotFoundDemoPage() {
  return (
    <main>
      <h1>Task Not Found Demo</h1>

      <p>Select a task:</p>

      <ul>
        <li>
          <Link href="/not-found-demo/1">Task 1</Link>
        </li>

        <li>
          <Link href="/not-found-demo/2">Task 2</Link>
        </li>

        <li>
          <Link href="/not-found-demo/999">Task 999 (Doesn't exist)</Link>
        </li>
      </ul>
    </main>
  );
}
