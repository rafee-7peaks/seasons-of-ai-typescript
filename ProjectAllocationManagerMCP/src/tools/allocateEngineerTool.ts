import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AllocationService } from "../services/AllocationService.js";

// TODO: Implement this tool to allocate an engineer to a project
//
// Instructions:
// 1. Use server.registerTool() to register a tool named "allocate_engineer"
// 2. Set the description to "Allocate an engineer to a project with a specified percentage and date range"
// 3. Define inputSchema with:
//    - engineerId: z.string().describe("The ID of the engineer to allocate")
//    - projectId: z.string().describe("The ID of the project to allocate the engineer to")
//    - allocationPercentage: z.number().describe("The allocation percentage (1-100)")
//    - startDate: z.string().optional().describe("The start date in YYYY-MM-DD format (optional, defaults to today)")
//    - endDate: z.string().optional().describe("The end date in YYYY-MM-DD format (optional, leave empty for indefinite)")
// 4. In the async handler ({ engineerId, projectId, allocationPercentage, startDate, endDate }):
//    - Call allocationService.allocateEngineerAsync(engineerId, projectId, allocationPercentage, startDate, endDate)
//    - The service returns a result object with { success: boolean, message: string, allocation?: Allocation }
// 5. Handle both success and failure cases in the return value
// 6. Return the result as JSON formatted text
//
// Hint: Check the AllocationService.ts to see the exact signature and return type
// Service method: allocationService.allocateEngineerAsync(engineerId, projectId, allocationPercentage, startDate?, endDate?)

export function registerAllocateEngineerTool(server: McpServer, allocationService: AllocationService) {
  // Your implementation here
}
