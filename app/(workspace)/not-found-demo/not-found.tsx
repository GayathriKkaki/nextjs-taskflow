import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>404 - Task Not Found</h1>

      <p>Sorry, the task you are looking for does not exist.</p>

      <Link href="/not-found-demo">Back to Tasks</Link>
    </main>
  );
}
