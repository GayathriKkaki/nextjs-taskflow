import { NextResponse } from "next/server";

const tasks = [
  { id: 1, title: "Learn React", completed: true },
  { id: 2, title: "Learn Next.js", completed: false },
  { id: 3, title: "Build TaskFlow", completed: false },
];

// GET API
export async function GET() {
  return NextResponse.json({
    success: true,
    data: tasks,
  });
}


// POST API
export async function POST(request: Request) {
  const body = await request.json();

  if (
    typeof body.title !== "string" ||
    !body.title.trim()
  ) {
    return NextResponse.json(
      {
        success: false,
        message: "Task title is required",
      },
      { status: 400 }
    );
  }

  const newTask = {
    id: tasks.length + 1,
    title: body.title.trim(),
    completed: false,
  };

  tasks.push(newTask);

  return NextResponse.json(
    {
      success: true,
      message: "Task created successfully",
      data: newTask,
    },
    { status: 201 }
  );
}