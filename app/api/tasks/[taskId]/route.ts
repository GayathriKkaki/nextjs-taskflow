import { NextResponse } from "next/server";

type Props = {
  params: Promise<{ taskId: string }>;
};

export async function GET(request: Request, { params }: Props) {
  const { taskId } = await params;

  return NextResponse.json({
    message: "Task details",
    taskId,
  });
}
