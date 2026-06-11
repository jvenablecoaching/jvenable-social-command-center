import QueueCompleteButton from "./QueueCompleteButton";
import { supabase } from "./lib/supabase";
import { getNextAction } from "./lib/nextAction";

export default async function Home() {
  const { data: posts } = await supabase
    .from("social_posts")
    .select("*")
    .order("posted_at", { ascending: false });

  const { data: metrics } = await supabase
    .from("social_metrics")
    .select("*");

  const { data: leads } = await supabase
    .from("lead_events")
    .select("*");

  const { data: queue } = await supabase
    .from("daily_command_queue")
    .select("*")
    .order("due_time", { ascending: true });

  const totalVideos = posts?.length ?? 0;

  const totalViews =
    metrics?.reduce((sum, metric) => sum + (metric.views ?? 0), 0) ?? 0;

  const totalReach =
    metrics?.reduce((sum, metric) => sum + (metric.reach ?? 0), 0) ?? 0;

  const totalComments =
    metrics?.reduce((sum, metric) => sum + (metric.comments ?? 0), 0) ?? 0;

  const totalSaves =
    metrics?.reduce((sum, metric) => sum + (metric.saves ?? 0), 0) ?? 0;

  const totalShares =
    metrics?.reduce((sum, metric) => sum + (metric.shares ?? 0), 0) ?? 0;

  const shredLeads =
    leads?.filter(
      (lead) => lead.pipeline_stage === "SHRED Comment"
    ).length ?? 0;

  const dmStarted =
    leads?.filter(
      (lead) => lead.pipeline_stage === "DM Started"
    ).length ?? 0;

  const trialsStarted =
    leads?.filter(
      (lead) => lead.pipeline_stage === "Trial Started"
    ).length ?? 0;

  const paidClients =
    leads?.filter(
      (lead) => lead.pipeline_stage === "Paid Client"
    ).length ?? 0;

  const revenue = paidClients * 25;

  const dueTasks =
    queue?.filter((task) => task.status === "due").length ?? 0;

  const nextAction = getNextAction({
    shredLeads,
    dmStarted,
    trialsStarted,
    paidClients,
  });

  return (
    <main className="min-h-screen bg-black p-8 text-white">
      <section className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-blue-400">
          Standalone Social CRM Dashboard
        </p>

        <h1 className="mt-3 text-4xl font-bold">
          JVenable Social + CRM Command Center
        </h1>

        <p className="mt-3 text-gray-400">
          Daily command queue, content performance, and CRM conversion tracking.
        </p>
      </section>

      <section className="mb-8 rounded-2xl border border-blue-900 p-6">
        <p className="text-sm uppercase tracking-[0.25em] text-blue-400">
          Next Action Engine
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          {nextAction.action}
        </h2>

        <p className="mt-2 text-gray-400">
          Priority: {nextAction.priority}
        </p>
      </section>

      <section className="mb-8 rounded-2xl border border-blue-900 p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-blue-400">
              Today's Operating Queue
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              What Requires Attention Today
            </h2>
          </div>

          <span className="rounded-full border border-blue-700 px-4 py-2 text-sm text-blue-400">
            {dueTasks} Due
          </span>
        </div>

        <div className="grid gap-3">
          {queue?.map((task) => (
            <div
              key={task.id}
              className="grid gap-3 rounded-xl border border-gray-800 p-4 md:grid-cols-6"
            >
              <div>
                <p className="text-sm text-gray-500">Task</p>
                <p className="font-semibold">{task.task_name}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Category</p>
                <p>{task.task_category}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Due</p>
                <p>{task.due_time ?? "—"}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Priority</p>
                <p className={task.priority === "high" ? "text-blue-400" : ""}>
                  {task.priority}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Status</p>
                <p>{task.status}</p>
              </div>

              <div className="flex items-center">
                {task.status === "due" ? (
                  <QueueCompleteButton taskId={task.id} />
                ) : (
                  <span className="text-green-400">Complete</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8 grid gap-4 md:grid-cols-6">
        <div className="rounded-2xl border border-gray-800 p-5">
          <p className="text-sm text-gray-400">Videos</p>
          <p className="mt-2 text-3xl font-bold">{totalVideos}</p>
        </div>

        <div className="rounded-2xl border border-gray-800 p-5">
          <p className="text-sm text-gray-400">Views</p>
          <p className="mt-2 text-3xl font-bold">{totalViews}</p>
        </div>

        <div className="rounded-2xl border border-gray-800 p-5">
          <p className="text-sm text-gray-400">Reach</p>
          <p className="mt-2 text-3xl font-bold">{totalReach}</p>
        </div>

        <div className="rounded-2xl border border-gray-800 p-5">
          <p className="text-sm text-gray-400">Comments</p>
          <p className="mt-2 text-3xl font-bold">{totalComments}</p>
        </div>

        <div className="rounded-2xl border border-gray-800 p-5">
          <p className="text-sm text-gray-400">Saves</p>
          <p className="mt-2 text-3xl font-bold">{totalSaves}</p>
        </div>

        <div className="rounded-2xl border border-gray-800 p-5">
          <p className="text-sm text-gray-400">Shares</p>
          <p className="mt-2 text-3xl font-bold">{totalShares}</p>
        </div>
      </section>

      <section className="mb-8 grid gap-4 md:grid-cols-5">
        <div className="rounded-2xl border border-blue-900 p-5">
          <p className="text-sm text-blue-400">SHRED Leads</p>
          <p className="mt-2 text-3xl font-bold">{shredLeads}</p>
        </div>

        <div className="rounded-2xl border border-blue-900 p-5">
          <p className="text-sm text-blue-400">DM Started</p>
          <p className="mt-2 text-3xl font-bold">{dmStarted}</p>
        </div>

        <div className="rounded-2xl border border-blue-900 p-5">
          <p className="text-sm text-blue-400">Trials Started</p>
          <p className="mt-2 text-3xl font-bold">{trialsStarted}</p>
        </div>

        <div className="rounded-2xl border border-blue-900 p-5">
          <p className="text-sm text-blue-400">Paid Clients</p>
          <p className="mt-2 text-3xl font-bold">{paidClients}</p>
        </div>

        <div className="rounded-2xl border border-blue-900 p-5">
          <p className="text-sm text-blue-400">Revenue</p>
          <p className="mt-2 text-3xl font-bold">${revenue}</p>
        </div>
      </section>
    </main>
  );
}