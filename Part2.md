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

**File to modify:** `src/tools/listAllocationsTool.ts`

### Task 2: Create Tool to Retrieve Engineers by ID

**Service method to use:** `getEngineerById(id: string)`

**File to modify:** `src/tools/getEngineerByIdTool.ts`

### Task 3: Create Tool to Retrieve Projects by ID

**Service method to use:** `getProjectById(id: string)`

**File to modify:** `src/tools/getProjectByIdTool.ts`

### Task 4: Create Tool to Retrieve Allocations by ID

**Service method to use:** `getAllocationById(id: string)`

**File to modify:** `src/tools/getAllocationByIdTool.ts`

### Task 5: Create Tool to Allocate an Engineer

**Service method to use:** `allocateEngineer(engineerId: string, projectId: string, allocationPercentage: number, startDate?: string, endDate?: string)`

**File to modify:** `src/tools/allocateEngineerTool.ts`

### Task 6: Create Tool to Update Allocation of an Engineer

**Service method to use:** `updateAllocation(allocationId: string, allocationPercentage?: number, startDate?: string, endDate?: string)`

**File to modify:** `src/tools/updateAllocationTool.ts`

### Task 7: Add Reference Data Resources

Create resources that provide reference data to AI assistants.

**File to modify:** `src/resources/index.ts`

**Resources to implement:**

1. **Engineers Resource** (`allocation://engineers`)
2. **Projects Resource** (`allocation://projects`)

**Don't forget to:**

1. Call `registerResources(server, allocationService)` in `src/index.ts`

### Task 8: Add Workflow Prompts

Create prompts that guide users through common tasks.

**File to create:** `src/prompts/index.ts`

**Prompts to implement:**

1. **AllocateEngineerPrompt** - Guide users to allocate an engineer accepting name, project and start and end date
2. **MoveEngineerToBenchPrompt** - Guide users to move an engineer to the bench (unallocate from current projects)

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
