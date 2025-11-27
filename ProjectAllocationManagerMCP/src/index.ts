#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { AllocationService } from "./services/AllocationService.js";
import { registerTools } from "./tools/index.js";

const allocationService = new AllocationService();

const server = new McpServer({
  name: "project-allocation-manager-mcp",
  version: "1.0.0",
});

// Register Tools
registerTools(server, allocationService);

async function main() {
  await allocationService.loadDataAsync();

  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Project Allocation Manager MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
