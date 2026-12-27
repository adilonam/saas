"use client";

import AiTextToolPage from "@/components/AiTextToolPage";

export default function GoalBreakdownPlannerPage() {
  return (
    <AiTextToolPage
      title="Goal Breakdown Planner"
      description="Convert a big goal into milestones, tasks, and a practical execution sequence. Pair with the 2027 New Year's resolutions guide for weekly actions and habit tracking."
      apiPath="/api/goal-breakdown-planner"
      inputLabel="Goal and context"
      placeholder="Describe your goal, timeline constraints, resources, and any blockers..."
      submitLabel="Break down goal"
      textareaMinHeightClass="min-h-[180px]"
      toolPath="goal-breakdown-planner"
      buildBody={(text) => ({ prompt: text })}
    />
  );
}
