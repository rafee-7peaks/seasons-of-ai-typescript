import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AllocationService } from "../services/AllocationService.js";

// TODO: Implement this tool to retrieve a project by ID
//
// Instructions:
// 1. Use server.registerTool() to register a tool named "get_project_by_id"
// 2. Set the description to "Get a project by its ID"
// 3. Define inputSchema with:
//    - id: z.string().describe("The project ID")
// 4. In the async handler ({ id }), call allocationService.getProjectById(id)
// 5. Handle the case where the project is not found (returns null)
// 6. Return the project data as JSON formatted text
//
// Hint: This is similar to getEngineerByIdTool.ts
// Service method: allocationService.getProjectById(id: string)

export function registerGetProjectByIdTool(server: McpServer, allocationService: AllocationService) {
  // Your implementation here
}
