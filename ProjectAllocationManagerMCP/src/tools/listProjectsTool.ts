import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { AllocationService } from "../services/AllocationService.js";

export function registerListProjectsTool(server: McpServer, allocationService: AllocationService) {
  server.registerTool(
    "list_projects",
    {
      description: "List all projects in the system",
      inputSchema: {},
    },
    async () => {
      const projects = await allocationService.getProjectsAsync();
      return {
        content: [{ type: "text", text: JSON.stringify(projects, null, 2) }],
      };
    }
  );
}
