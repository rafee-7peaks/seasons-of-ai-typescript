# Part 2: Building a Project Allocation Manager MCP Server

## Introduction

Imagine asking your AI assistant, "Which engineers with frontend skills are available next month?" and getting real-time answers from your actual project management system - not guesses, but live data from your organization's databases.

That's the power of the Model Context Protocol (MCP). MCP servers act as secure bridges, giving AI assistants direct access to your internal systems - databases, APIs, file systems, and more.

In this workshop, you'll build an MCP server for a project allocation system. While we're using JSON files for simplicity, the same patterns apply to any data source: SQL databases, REST APIs, etc.

## Overview

**What's already provided:**

- `AllocationService` - Complete service with all business logic, validation, and JSDoc documentation
- `Allocation`, `Engineer`, and `Project` models (TypeScript interfaces)
- Sample data in JSON files
- Basic tool implementations: `listEngineersTool`, `listProjectsTool`

**What you'll build:**

- Tools to get individual records by ID
- Tool to allocate and update allocations
- Resources for commonly used data
- Prompts for common allocation tasks

## Getting Started

### Step 1: Understand the Existing Code

1. **Review the models** in `ProjectAllocationManagerMCP/src/models/`
2. **Check the sample data** in `ProjectAllocationManagerMCP/src/data/`
3. **Study the service** in `ProjectAllocationManagerMCP/src/services/AllocationService.ts`
   - Read the JSDoc documentation on each method
   - Understand the available methods you can use
4. **Examine existing tools** in `ProjectAllocationManagerMCP/src/tools/`

### Step 2: Build the Project

Build the ProjectAllocationManagerMCP project to ensure everything compiles correctly:

```bash
cd ProjectAllocationManagerMCP
npm install
npm run build
```

**Note:** The build command also copies the data files to the `dist/` directory.

### Step 3: Configure MCP Server

To use your MCP server with GitHub Copilot in VS Code, configure it in the MCP settings file:

1. Create a `.vscode` folder in your project root if it doesn't exist
2. Create a file named `mcp.json` inside the `.vscode` folder
3. Add the following configuration:

```json
{
  "mcpServers": {
    "ProjectAllocationManagerMCP": {
      "command": "node",
      "args": ["ProjectAllocationManagerMCP/dist/index.js"]
    }
  }
}
```

**What this does:**

- Defines an MCP server named "ProjectAllocationManagerMCP"
- Configures VS Code to run your server using `node`
- Points to your compiled JavaScript file

### Step 4: Test Existing Tools

Test the provided tools:

- Try listing all engineers
- Try listing all projects

**Example prompts:**

- "Show me all engineers"
- "List all projects"

## Exercise Time 🚀

### Task 1: Create Tool to Retrieve All Allocations

**Service method to use:** `getAllocations()`

**File to create/modify:** `src/tools/listAllocationsTool.ts`

**Implementation guide:**

```typescript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { AllocationService } from "../services/AllocationService.js";

export function registerListAllocationsTool(
  server: McpServer,
  allocationService: AllocationService
) {
  server.registerTool(
    "list_allocations",
    {
      description: "List all engineer allocations",
      inputSchema: {},
    },
    async () => {
      const allocations = await allocationService.getAllocations();
      return {
        content: [{ type: "text", text: JSON.stringify(allocations, null, 2) }],
      };
    }
  );
}
```

**Don't forget to:**

1. Export the function from `src/tools/index.ts`
2. Call it in `src/index.ts` to register the tool

### Task 2: Create Tool to Retrieve Engineers by ID

**Service method to use:** `getEngineerById(id: string)`

**File to create:** `src/tools/getEngineerByIdTool.ts`

**Hints:**

- Use Zod schema to validate the `id` parameter: `z.string().describe("The engineer ID")`
- Handle the case where the engineer is not found
- Return the engineer data as JSON

### Task 3: Create Tool to Retrieve Projects by ID

**Service method to use:** `getProjectById(id: string)`

**File to create:** `src/tools/getProjectByIdTool.ts`

**Hints:**

- Similar to Task 2, but for projects
- Validate the `id` parameter
- Return the project data as JSON

### Task 4: Create Tool to Retrieve Allocations by ID

**Service method to use:** `getAllocationById(id: string)`

**File to create:** `src/tools/getAllocationByIdTool.ts`

**Hints:**

- Similar to Tasks 2 and 3
- Return the allocation data with all related information

### Task 5: Create Tool to Allocate an Engineer

**Service method to use:** `allocateEngineer(engineerId: string, projectId: string, allocationPercentage: number, startDate?: string, endDate?: string)`

**File to create:** `src/tools/allocateEngineerTool.ts`

**Implementation guide:**

```typescript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AllocationService } from "../services/AllocationService.js";

export function registerAllocateEngineerTool(
  server: McpServer,
  allocationService: AllocationService
) {
  server.registerTool(
    "allocate_engineer",
    {
      description: "Allocate an engineer to a project",
      inputSchema: {
        engineerId: z.string().describe("The ID of the engineer to allocate"),
        projectId: z.string().describe("The ID of the project to allocate to"),
        allocationPercentage: z
          .number()
          .min(0)
          .max(100)
          .describe("Allocation percentage (0-100)"),
        startDate: z
          .string()
          .optional()
          .describe("Start date (YYYY-MM-DD format)"),
        endDate: z.string().optional().describe("End date (YYYY-MM-DD format)"),
      },
    },
    async ({
      engineerId,
      projectId,
      allocationPercentage,
      startDate,
      endDate,
    }) => {
      try {
        const allocation = await allocationService.allocateEngineer(
          engineerId,
          projectId,
          allocationPercentage,
          startDate,
          endDate
        );
        return {
          content: [
            { type: "text", text: JSON.stringify(allocation, null, 2) },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error: ${
                error instanceof Error ? error.message : String(error)
              }`,
            },
          ],
          isError: true,
        };
      }
    }
  );
}
```

**Key points:**

- Use proper Zod validation for all parameters
- Handle errors gracefully
- Return meaningful error messages

### Task 6: Create Tool to Update Allocation of an Engineer

**Service method to use:** `updateAllocation(allocationId: string, allocationPercentage?: number, startDate?: string, endDate?: string)`

**File to create:** `src/tools/updateAllocationTool.ts`

**Hints:**

- All parameters except `allocationId` are optional
- Use `.optional()` in Zod schema for optional parameters
- Handle validation errors from the service

### Task 7: Add Reference Data Resources

Create resources that provide reference data to AI assistants.

**File to create:** `src/resources/index.ts`

**Resources to implement:**

1. **Engineers Resource** (`allocation://engineers`)

```typescript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { AllocationService } from "../services/AllocationService.js";

export function registerResources(
  server: McpServer,
  allocationService: AllocationService
) {
  server.registerResource(
    "Engineers List",
    "allocation://engineers",
    {
      description: "List all engineers with their details",
      mimeType: "application/json",
    },
    async (uri) => {
      const engineers = await allocationService.getEngineers();
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "application/json",
            text: JSON.stringify(engineers, null, 2),
          },
        ],
      };
    }
  );

  server.registerResource(
    "Projects List",
    "allocation://projects",
    {
      description: "List all projects with their details",
      mimeType: "application/json",
    },
    async (uri) => {
      const projects = await allocationService.getProjects();
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "application/json",
            text: JSON.stringify(projects, null, 2),
          },
        ],
      };
    }
  );
}
```

**Don't forget to:**

1. Call `registerResources(server, allocationService)` in `src/index.ts`

### Task 8: Add Workflow Prompts

Create prompts that guide users through common tasks.

**File to create:** `src/prompts/index.ts`

**Prompts to implement:**

1. **AllocateEngineerPrompt** - Guide users to allocate an engineer

```typescript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export function registerPrompts(server: McpServer) {
  server.registerPrompt(
    "AllocateEngineer",
    {
      description: "Guide to allocate an engineer to a project",
      argsSchema: {
        engineerName: z.string().describe("Name of the engineer"),
        projectName: z.string().describe("Name of the project"),
        startDate: z.string().optional().describe("Start date (YYYY-MM-DD)"),
        endDate: z.string().optional().describe("End date (YYYY-MM-DD)"),
      },
    },
    async ({ engineerName, projectName, startDate, endDate }) => {
      let message = `Allocate engineer ${engineerName} to project ${projectName}`;
      if (startDate) message += ` starting from ${startDate}`;
      if (endDate) message += ` until ${endDate}`;
      message +=
        ". First, find the engineer and project IDs, then use the allocate_engineer tool.";

      return {
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: message,
            },
          },
        ],
      };
    }
  );

  server.registerPrompt(
    "MoveEngineerToBench",
    {
      description:
        "Move an engineer to the bench (unallocate from all projects)",
      argsSchema: {
        engineerName: z.string().describe("Name of the engineer"),
      },
    },
    async ({ engineerName }) => {
      return {
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: `Find all current allocations for engineer ${engineerName} and update them to 0% allocation to move them to the bench.`,
            },
          },
        ],
      };
    }
  );
}
```

**Don't forget to:**

1. Call `registerPrompts(server)` in `src/index.ts`

## Testing Your Implementation

### 1. Build and Restart

```bash
npm run build
```

Then restart the MCP server in VS Code (click "Restart" next to "ProjectAllocationManagerMCP" in `mcp.json`).

### 2. Test with GitHub Copilot

Try these prompts:

- "Show me all allocations"
- "Get details for engineer with ID eng-001"
- "Allocate engineer eng-002 to project proj-001 at 50%"
- "What engineers are available?"
- "Move engineer John Doe to the bench"

### 3. Test with MCP Inspector

```bash
npm run inspect
```

Open the URL in your browser and test each tool individually.

## Summary

By the end of this workshop, you'll have built:

- **6 Tools** for querying and updating allocations
- **2 Resources** providing reference data
- **2 Prompts** guiding common workflows

## Key Concepts Reinforced

1. **Tools** enable AI assistants to perform actions
2. **Resources** provide reference data that AI can access
3. **Prompts** create reusable workflows for common tasks
4. **Validation** using Zod ensures data integrity
5. **Error handling** provides better user experience

Congratulations! You've now built two complete MCP servers and understand how to connect AI assistants to your internal systems! 🎉
