import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AllocationService } from "../services/AllocationService.js";

export function registerUpdateAllocationTool(server: McpServer, allocationService: AllocationService) {
  server.registerTool(
    "update_allocation",
    {
      description: "Update an existing allocation with new percentage and/or date range",
      inputSchema: {
        allocationId: z.string().describe("The unique identifier of the allocation to update"),
        allocationPercentage: z.number().optional().describe("Optional new allocation percentage (1-100)"),
        startDate: z.string().optional().describe("Optional new start date in YYYY-MM-DD format"),
        endDate: z.string().optional().describe("Optional new end date in YYYY-MM-DD format"),
      },
    },
    async ({ allocationId, allocationPercentage, startDate, endDate }) => {
      const result = await allocationService.updateAllocationAsync(
        allocationId,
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
