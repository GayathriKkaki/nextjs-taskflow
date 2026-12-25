import { notFound } from "next/navigation";

const tasks = [
  { id: 1, title: "Learn React" },
  { id: 2, title: "Learn Next.js" },
];

type Props = {
  params: Promise<{ taskId: string }>;
};

export default async function TaskDetailsPage({ params }: Props) {
  const { taskId } = await params;

  const task = tasks.find((item) => item.id === Number(taskId));

  if (!task) {
    notFound();
  }

  return (
    <main>
      <h1>{task.title}</h1>
      <p>Task ID: {task.id}</p>
    </main>
  );
}
