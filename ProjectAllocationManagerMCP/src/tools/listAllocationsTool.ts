import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { AllocationService } from "../services/AllocationService.js";

export function registerListAllocationsTool(server: McpServer, allocationService: AllocationService) {
  server.registerTool(
    "list_allocations",
    {
      description: "List all allocations in the system",
      inputSchema: {},
    },
    async () => {
      const allocations = await allocationService.getAllocationsAsync();
      return {
        content: [{ type: "text", text: JSON.stringify(allocations, null, 2) }],
      };
    }
  );
}
