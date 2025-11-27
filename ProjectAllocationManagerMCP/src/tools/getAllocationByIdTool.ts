import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AllocationService } from "../services/AllocationService.js";

export function registerGetAllocationByIdTool(server: McpServer, allocationService: AllocationService) {
  server.registerTool(
    "get_allocation_by_id",
    {
      description: "Get an allocation by its unique identifier",
      inputSchema: {
        id: z.string().describe("The unique identifier of the allocation"),
      },
    },
    async ({ id }) => {
      const allocation = await allocationService.getAllocationByIdAsync(id);
      return {
        content: [{ type: "text", text: JSON.stringify(allocation, null, 2) }],
      };
    }
  );
}
