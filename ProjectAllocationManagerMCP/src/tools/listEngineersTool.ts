import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { AllocationService } from "../services/AllocationService.js";

export function registerListEngineersTool(server: McpServer, allocationService: AllocationService) {
  server.registerTool(
    "list_engineers",
    {
      description: "List all engineers in the system",
      inputSchema: {},
    },
    async () => {
      const engineers = await allocationService.getEngineersAsync();
      return {
        content: [{ type: "text", text: JSON.stringify(engineers, null, 2) }],
      };
    }
  );
}
