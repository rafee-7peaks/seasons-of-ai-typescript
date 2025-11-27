import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AllocationService } from "../services/AllocationService.js";

// TODO: Implement this tool to retrieve an engineer by ID
//
// Instructions:
// 1. Use server.registerTool() to register a tool named "get_engineer_by_id"
// 2. Set the description to "Get an engineer by their ID"
// 3. Define inputSchema with:
//    - id: z.string().describe("The engineer ID")
// 4. In the async handler ({ id }), call allocationService.getEngineerById(id)
// 5. Handle the case where the engineer is not found (returns null)
// 6. Return the engineer data as JSON formatted text
//
// Hint: Use z (Zod) for schema validation
// Service method: allocationService.getEngineerById(id: string)

export function registerGetEngineerByIdTool(server: McpServer, allocationService: AllocationService) {
  // Your implementation here
}
