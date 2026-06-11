"use client";

export default function QueueCompleteButton({ taskId }: { taskId: string }) {
  async function completeTask() {
    await fetch("/api/queue/complete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ taskId }),
    });

    window.location.reload();
  }

  return (
    <button
      onClick={completeTask}
      className="rounded-full border border-blue-700 px-4 py-2 text-sm text-blue-400"
    >
      Complete
    </button>
  );
}