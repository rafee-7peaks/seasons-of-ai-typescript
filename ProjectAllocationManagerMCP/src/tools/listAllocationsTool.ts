import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { AllocationService } from "../services/AllocationService.js";

// TODO: Implement this tool following the pattern from listEngineersTool.ts
// This tool should list all engineer allocations
//
// Instructions:
// 1. Use server.registerTool() to register a tool named "list_allocations"
// 2. Set the description to "List all engineer allocations"
// 3. Use an empty inputSchema: {}
// 4. In the async handler, call allocationService.getAllocations()
// 5. Return the allocations as JSON formatted text
//
// Hint: Look at listEngineersTool.ts for a complete example
// Service method: allocationService.getAllocations()

export function registerListAllocationsTool(server: McpServer, allocationService: AllocationService) {
  // Your implementation here
}
