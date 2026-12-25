type Props = {
  params: Promise<{
    taskId: string;
  }>;
};

export default async function TaskDetailsPage({ params }: Props) {
  const { taskId } = await params;

  return (
    <div>
      <h1>Task Details</h1>
      <p>Task ID: {taskId}</p>
    </div>
  );
}
