import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AllocationService } from "../services/AllocationService.js";

export function registerGetEngineerByIdTool(server: McpServer, allocationService: AllocationService) {
  server.registerTool(
    "get_engineer_by_id",
    {
      description: "Get an engineer by their unique identifier",
      inputSchema: {
        id: z.string().describe("The unique identifier of the engineer"),
      },
    },
    async ({ id }) => {
      const engineer = await allocationService.getEngineerByIdAsync(id);
      return {
        content: [{ type: "text", text: JSON.stringify(engineer, null, 2) }],
      };
    }
  );
}
