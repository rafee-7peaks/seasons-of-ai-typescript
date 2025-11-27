import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AllocationService } from "../services/AllocationService.js";

// TODO: Implement this tool to retrieve an allocation by ID
//
// Instructions:
// 1. Use server.registerTool() to register a tool named "get_allocation_by_id"
// 2. Set the description to "Get an allocation by its ID"
// 3. Define inputSchema with:
//    - id: z.string().describe("The allocation ID")
// 4. In the async handler ({ id }), call allocationService.getAllocationById(id)
// 5. Handle the case where the allocation is not found (returns null)
// 6. Return the allocation data as JSON formatted text
//
// Hint: Follow the same pattern as getEngineerByIdTool.ts and getProjectByIdTool.ts
// Service method: allocationService.getAllocationById(id: string)

export function registerGetAllocationByIdTool(server: McpServer, allocationService: AllocationService) {
  // Your implementation here
}
