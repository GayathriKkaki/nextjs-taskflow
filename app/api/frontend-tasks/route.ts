import { NextResponse } from "next/server";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

// Demo data
const tasks: Task[] = [
  {
    id: 1,
    title: "Learn React",
    completed: true,
  },
  {
    id: 2,
    title: "Learn Next.js",
    completed: false,
  },
];

export async function GET() {
  return NextResponse.json({
    success: true,
    data: tasks,
  });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (typeof body.title !== "string" || !body.title.trim()) {
    return NextResponse.json(
      { message: "Task title is required" },
      { status: 400 }
    );
  }

  const newTask: Task = {
    id: tasks.length ? Math.max(...tasks.map((task) => task.id)) + 1 : 1,
    title: body.title.trim(),
    completed: false,
  };

  tasks.push(newTask);

  return NextResponse.json(
    {
      success: true,
      data: newTask,
    },
    { status: 201 }
  );
}
