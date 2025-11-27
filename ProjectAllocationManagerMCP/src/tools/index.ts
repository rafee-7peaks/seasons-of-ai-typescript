import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { AllocationService } from "../services/AllocationService.js";
import { registerListEngineersTool } from "./listEngineersTool.js";
import { registerListProjectsTool } from "./listProjectsTool.js";
import { registerListAllocationsTool } from "./listAllocationsTool.js";
import { registerGetEngineerByIdTool } from "./getEngineerByIdTool.js";
import { registerGetProjectByIdTool } from "./getProjectByIdTool.js";
import { registerGetAllocationByIdTool } from "./getAllocationByIdTool.js";
import { registerAllocateEngineerTool } from "./allocateEngineerTool.js";
import { registerUpdateAllocationTool } from "./updateAllocationTool.js";

export function registerTools(server: McpServer, allocationService: AllocationService) {
  // Basic tools (already implemented as examples)
  registerListEngineersTool(server, allocationService);
  registerListProjectsTool(server, allocationService);

  // TODO: Uncomment these as you implement each tool
  // See Part2.md for implementation instructions
  // registerListAllocationsTool(server, allocationService);
  // registerGetEngineerByIdTool(server, allocationService);
  // registerGetProjectByIdTool(server, allocationService);
  // registerGetAllocationByIdTool(server, allocationService);
  // registerAllocateEngineerTool(server, allocationService);
  // registerUpdateAllocationTool(server, allocationService);
}
