import { supabase } from "@/app/lib/supabase";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  await supabase.from("lead_events").insert([
    {
      platform: "Instagram",
      lead_name: body.first_name || "Instagram Lead",
      lead_handle: body.instagram_username || "",
      source_type: "ManyChat",
      pipeline_stage: "SHRED Comment",
    },
  ]);

  return NextResponse.json({ success: true });
}