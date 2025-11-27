import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AllocationService } from "../services/AllocationService.js";

// TODO: Implement this tool to update an existing allocation
//
// Instructions:
// 1. Use server.registerTool() to register a tool named "update_allocation"
// 2. Set the description to "Update an existing allocation's percentage or date range"
// 3. Define inputSchema with:
//    - allocationId: z.string().describe("The ID of the allocation to update")
//    - allocationPercentage: z.number().optional().describe("The new allocation percentage (1-100)")
//    - startDate: z.string().optional().describe("The new start date in YYYY-MM-DD format")
//    - endDate: z.string().optional().describe("The new end date in YYYY-MM-DD format")
// 4. In the async handler ({ allocationId, allocationPercentage, startDate, endDate }):
//    - Call allocationService.updateAllocationAsync(allocationId, allocationPercentage, startDate, endDate)
//    - The service returns a result object with { success: boolean, message: string, allocation?: Allocation }
// 5. Handle both success and failure cases in the return value
// 6. Return the result as JSON formatted text
//
// Hint: Similar to allocateEngineerTool.ts but for updating existing allocations
// Service method: allocationService.updateAllocationAsync(allocationId, allocationPercentage?, startDate?, endDate?)

export function registerUpdateAllocationTool(server: McpServer, allocationService: AllocationService) {
  // Your implementation here
}
