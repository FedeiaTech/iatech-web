import ROICalculator from "./skills/ROICalculator";
import StackAdvisor from "./skills/StackAdvisor";
import LeadQualifier from "./skills/LeadQualifier";

interface ToolResult {
  toolName: string;
  result: unknown;
}

export default function SkillRouter({ toolResult }: { toolResult: ToolResult }) {
  const { toolName, result } = toolResult;

  if (toolName === "calculate_roi") {
    return <ROICalculator data={result as Parameters<typeof ROICalculator>[0]["data"]} />;
  }
  if (toolName === "advise_stack") {
    return <StackAdvisor data={result as Parameters<typeof StackAdvisor>[0]["data"]} />;
  }
  if (toolName === "qualify_lead") {
    return <LeadQualifier data={result as Parameters<typeof LeadQualifier>[0]["data"]} />;
  }
  return null;
}
