import { NextResponse } from "next/server";
import { tasks } from "../data";

type Props = {
  params: Promise<{ taskId: string }>;
};

export async function GET(request: Request, { params }: Props) {
  const { taskId } = await params;

  const task = tasks.find((item) => item.id === Number(taskId));

  if (!task) {
    return NextResponse.json(
      {
        success: false,
        message: "Task not found",
      },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: task,
  });
}

export async function PUT(request: Request, { params }: Props) {
  const { taskId } = await params;

  const taskIndex = tasks.findIndex((item) => item.id === Number(taskId));

  if (taskIndex === -1) {
    return NextResponse.json({ message: "Task not found" }, { status: 404 });
  }

  const body = await request.json();

  if (
    typeof body.title !== "string" ||
    !body.title.trim() ||
    typeof body.completed !== "boolean"
  ) {
    return NextResponse.json(
      { message: "Valid title and completed values are required" },
      { status: 400 }
    );
  }

  tasks[taskIndex] = {
    id: Number(taskId),
    title: body.title.trim(),
    completed: body.completed,
  };

  return NextResponse.json({
    success: true,
    message: "Task replaced successfully",
    data: tasks[taskIndex],
  });
}


export async function PATCH(request: Request, { params }: Props) {
  const { taskId } = await params;

  const task = tasks.find((item) => item.id === Number(taskId));

  if (!task) {
    return NextResponse.json({ message: "Task not found" }, { status: 404 });
  }

  const body = await request.json();

  if (body.completed === undefined && body.title === undefined) {
    return NextResponse.json(
      { message: "Provide a field to update" },
      { status: 400 }
    );
  }

  if (
    body.title !== undefined &&
    (typeof body.title !== "string" || !body.title.trim())
  ) {
    return NextResponse.json(
      { message: "Invalid task title" },
      { status: 400 }
    );
  }

  if (body.completed !== undefined && typeof body.completed !== "boolean") {
    return NextResponse.json(
      { message: "Invalid completed value" },
      { status: 400 }
    );
  }

  if (body.title !== undefined) {
    task.title = body.title.trim();
  }

  if (body.completed !== undefined) {
    task.completed = body.completed;
  }

  return NextResponse.json({
    success: true,
    message: "Task updated successfully",
    data: task,
  });
}


export async function DELETE(request: Request, { params }: Props) {
  const { taskId } = await params;

  const taskIndex = tasks.findIndex((item) => item.id === Number(taskId));

  if (taskIndex === -1) {
    return NextResponse.json({ message: "Task not found" }, { status: 404 });
  }

  const deletedTask = tasks.splice(taskIndex, 1)[0];

  return NextResponse.json({
    success: true,
    message: "Task deleted successfully",
    data: deletedTask,
  });
}