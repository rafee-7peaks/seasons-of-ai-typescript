import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AllocationService } from "../services/AllocationService.js";

export function registerGetProjectByIdTool(server: McpServer, allocationService: AllocationService) {
  server.registerTool(
    "get_project_by_id",
    {
      description: "Get a project by its unique identifier",
      inputSchema: {
        id: z.string().describe("The unique identifier of the project"),
      },
    },
    async ({ id }) => {
      const project = await allocationService.getProjectByIdAsync(id);
      return {
        content: [{ type: "text", text: JSON.stringify(project, null, 2) }],
      };
    }
  );
}
