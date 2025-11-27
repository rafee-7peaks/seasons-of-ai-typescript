import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AllocationService } from "../services/AllocationService.js";

export function registerAllocateEngineerTool(server: McpServer, allocationService: AllocationService) {
  server.registerTool(
    "allocate_engineer",
    {
      description: "Allocate an engineer to a project with a specified percentage and date range",
      inputSchema: {
        engineerId: z.string().describe("The ID of the engineer to allocate"),
        projectId: z.string().describe("The ID of the project to allocate the engineer to"),
        allocationPercentage: z.number().describe("The allocation percentage (1-100)"),
        startDate: z.string().optional().describe("The start date in YYYY-MM-DD format (optional, defaults to today)"),
        endDate: z.string().optional().describe("The end date in YYYY-MM-DD format (optional, leave empty for indefinite)"),
      },
    },
    async ({ engineerId, projectId, allocationPercentage, startDate, endDate }) => {
      const result = await allocationService.allocateEngineerAsync(
        engineerId,
        projectId,
        allocationPercentage,
        startDate,
        endDate
      );

      if (result.success) {
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  success: true,
                  message: result.message,
                  allocation: result.allocation,
                },
                null,
                2
              ),
            },
          ],
        };
      } else {
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  success: false,
                  message: result.message,
                },
                null,
                2
              ),
            },
          ],
        };
      }
    }
  );
}
