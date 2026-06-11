import { supabase } from "@/app/lib/supabase";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { taskId } = await request.json();

  await supabase.rpc("mark_queue_task_complete", {
    task_id: taskId,
  });

  return NextResponse.json({
    success: true,
  });
}