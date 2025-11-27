# Part 1: Building a Weather MCP Server with TypeScript

## Introduction

In this tutorial, you'll build a complete MCP (Model Context Protocol) server that provides weather information to AI assistants. You'll learn how to create **Tools** (functions AI can call), **Resources** (reference data), and **Prompts** (workflow templates).

By the end, you'll have a working MCP server that GitHub Copilot can use to get real weather data from the National Weather Service API.

## What You'll Build

- **2 Tools**: `get_alerts` and `get_forecast` for weather data
- **2 Resources**: State codes and major city coordinates
- **3 Prompts**: Quick weather checks for New York, Los Angeles, and any city

## Step 1: Project Setup

The WeatherMcp project is already set up with the basic structure. Let's understand what's there:

```
WeatherMcp/
├── src/
│   ├── index.ts              # Main server entry point
│   ├── WeatherForecastService.ts  # Weather API service
│   ├── tools/
│   │   └── index.ts          # Tool registrations
│   ├── resources/
│   │   └── index.ts          # Resource registrations
│   └── prompts/
│       └── index.ts          # Prompt registrations
├── package.json
└── tsconfig.json
```

### Step 1.1: Install Dependencies

Navigate to the WeatherMcp directory and install dependencies:

```bash
cd WeatherMcp
npm install
```

This installs:

- `@modelcontextprotocol/sdk` - The MCP SDK for TypeScript
- `zod` - Schema validation library
- TypeScript and Node.js type definitions

## Step 2: Build and Configure the MCP Server

### Step 2.1: Build the Project

Build the TypeScript code to JavaScript:

```bash
npm run build
```

This compiles your TypeScript files from `src/` to `dist/`.

### Step 2.2: Configure MCP in VS Code

To use your MCP server with GitHub Copilot, you need to configure it:

1. Create a `.vscode` folder in your project root if it doesn't exist
2. Create a file named `mcp.json` inside the `.vscode` folder
3. Add the following configuration:

```json
{
  "mcpServers": {
    "WeatherMcp": {
      "command": "node",
      "args": ["WeatherMcp/dist/index.js"]
    }
  }
}
```

**What this does:**

- Defines an MCP server named "WeatherMcp"
- Configures VS Code to run your server using `node`
- Points to your compiled JavaScript file

## Step 2.3: Test Your Tools with GitHub Copilot

Now let's test that your tools are working!

1. **Restart the MCP server:**

   - Open `mcp.json` file
   - Click the "Restart" button next to "WeatherMcp"

2. **Open GitHub Copilot Chat** (Ctrl+Shift+I or Cmd+Shift+I)

3. **Try these test prompts:**

   - "What's the weather forecast for New York City?"
   - "Are there any weather alerts in California?"
   - "Get the weather forecast for Chicago"

4. **Verify the tools are being called:**
   - You should see Copilot using the `get_forecast` and `get_alerts` tools
   - The responses should include actual weather data from the National Weather Service

**Troubleshooting:**

- Check that `.vscode/mcp.json` is properly formatted
- Verify the project builds: `npm run build`
- Check the Output panel: View → Output → select "MCP"

### Alternative: Test with MCP Inspector

You can also test your MCP server using the MCP Inspector, which provides a web-based UI to interact with your server.

1. **Run the MCP Inspector:**

   ```bash
   npm run inspect
   ```

2. **Open the Inspector:**

   - The command will output a URL (typically `http://localhost:5173`)
   - Open this URL in your browser

3. **Test your tools:**
   - You'll see a visual interface showing your available tools, resources, and prompts
   - Click on the "Tools" tab to see `get_alerts` and `get_forecast`
   - Try calling the tools with different parameters
   - View the JSON responses from the National Weather Service API

**Benefits:**

- Visual debugging interface
- See exact JSON messages
- Test without client configuration

## Step 3: Understanding the Tool Implementation

Let's look at how tools are implemented in TypeScript. Open `src/tools/index.ts`:

```typescript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { WeatherForecastService } from "../WeatherForecastService.js";

export function registerTools(
  server: McpServer,
  weatherService: WeatherForecastService
) {
  server.registerTool(
    "get_alerts",
    {
      description: "Get weather alerts for a US state",
      inputSchema: {
        state: z
          .string()
          .describe("The US state to get alerts for (e.g., CA, NY, TX)."),
      },
    },
    async ({ state }) => {
      const result = await weatherService.getAlerts(state);
      return {
        content: [{ type: "text", text: result }],
      };
    }
  );

  server.registerTool(
    "get_forecast",
    {
      description: "Get weather forecast for a location",
      inputSchema: {
        latitude: z
          .number()
          .describe("The latitude of the location to get the forecast for."),
        longitude: z
          .number()
          .describe("The longitude of the location to get the forecast for."),
      },
    },
    async ({ latitude, longitude }) => {
      const result = await weatherService.getForecast(latitude, longitude);
      return {
        content: [{ type: "text", text: result }],
      };
    }
  );
}
```

**Key concepts:**

- `server.registerTool()` - Registers a tool with the MCP server
- `inputSchema` - Defines parameters using Zod schemas
- `async handler` - Processes the tool call and returns results
- Tools return content in a structured format

## Step 4: Add Weather Resources

Resources provide static or dynamic data that can be accessed by AI assistants.

**File:** `WeatherMcp/src/resources/index.ts`

The resources are already implemented. Let's understand how they work:

```typescript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

export function registerResources(server: McpServer) {
  server.registerResource(
    "US State Codes",
    "weather://state-codes",
    {
      description: "List of US state codes and names for weather alerts",
      mimeType: "application/json",
    },
    async (uri) => {
      const content = JSON.stringify(
        {
          description: "US State codes for use with GetAlerts tool",
          states: [
            { code: "AL", name: "Alabama" },
            { code: "AK", name: "Alaska" },
            { code: "CA", name: "California" },
            { code: "NY", name: "New York" },
          ],
        },
        null,
        2
      );

      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "application/json",
            text: content,
          },
        ],
      };
    }
  );

  server.registerResource(
    "Major US Cities Coordinates",
    "weather://majorcities-coords",
    {
      description:
        "Coordinates for major US cities to use with weather forecast",
      mimeType: "application/json",
    },
    async (uri) => {
      const content = JSON.stringify(
        {
          description: "Pre-defined coordinates for major US cities",
          cities: [
            { name: "New York, NY", latitude: 40.7128, longitude: -74.006 },
            {
              name: "Los Angeles, CA",
              latitude: 34.0522,
              longitude: -118.2437,
            },
            { name: "Chicago, IL", latitude: 41.8781, longitude: -87.6298 },
            { name: "Houston, TX", latitude: 29.7604, longitude: -95.3698 },
          ],
        },
        null,
        2
      );

      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "application/json",
            text: content,
          },
        ],
      };
    }
  );
}
```

**What this does:**

- `server.registerResource()` - Registers a resource with the MCP server
- First parameter is the resource name
- Second parameter is a unique URI for accessing the resource
- Resources return JSON-serialized data that AI assistants can reference

## Step 4.1: Test Resources in GitHub Copilot

1. **Restart the MCP server:**

   - Open `mcp.json` file
   - Click the "Restart" button next to "WeatherMcp"

2. **Open GitHub Copilot Chat** (Ctrl+Shift+I or Cmd+Shift+I)

3. **Add resources to your chat context:**

   - Click the **Add Context** icon (paperclip icon) in the chat input
   - Select **MCP Resources**
   - Choose `weather://state-codes` or `weather://majorcities-coords`

4. **Try questions that use the resources:**

   - "What state codes are available for weather alerts?"
   - "Show me the coordinates for major US cities"
   - "What's the weather in one of the major cities you know about?"

5. **Observe:**
   - Copilot can reference the resource data you added
   - It knows the pre-defined state codes and city coordinates

## Step 5: Add Weather Prompts

Prompts are pre-defined templates that help AI assistants perform common tasks.

**File:** `WeatherMcp/src/prompts/index.ts`

The prompts are already implemented. Let's understand how they work:

```typescript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

export function registerPrompts(server: McpServer) {
  server.registerPrompt(
    "NewYorkWeather",
    {
      description: "Get weather forecast and alerts for New York City",
      argsSchema: {},
    },
    async () => {
      return {
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: "Get the weather forecast for New York City (latitude: 40.7128, longitude: -74.0060) and check for any weather alerts in New York state.",
            },
          },
        ],
      };
    }
  );

  server.registerPrompt(
    "LosAngelesWeather",
    {
      description: "Get weather forecast and alerts for Los Angeles",
      argsSchema: {},
    },
    async () => {
      return {
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: "Get the weather forecast for Los Angeles (latitude: 34.0522, longitude: -118.2437) and check for any weather alerts in California.",
            },
          },
        ],
      };
    }
  );
}
```

**What this does:**

- `server.registerPrompt()` - Registers a prompt with the MCP server
- Prompts return messages that provide instructions to AI assistants
- Prompts can be parameterized (using `argsSchema`) to make them reusable

## Step 5.1: Test Prompts in GitHub Copilot

1. **Restart the MCP server:**

   - Open `mcp.json` file
   - Click the "Restart" button next to "WeatherMcp"

2. **Open GitHub Copilot Chat** (Ctrl+Shift+I or Cmd+Shift+I)

3. **Use the prompts:**

   - Type `/` in the chat input to see available prompts
   - Look for:
     - `/NewYorkWeather` - Quick weather check for New York
     - `/LosAngelesWeather` - Quick weather check for Los Angeles

4. **Try the prompts:**

   - Type `/NewYorkWeather` and press Enter
   - Type `/LosAngelesWeather` and press Enter

5. **Verify:**
   - The prompts automatically construct the right queries
   - Copilot uses your tools (`get_forecast` and `get_alerts`) based on the prompt instructions
   - You get comprehensive weather information without typing detailed requests

**What's happening:**

- Prompts provide pre-written instructions that guide Copilot
- They combine with your tools and resources to create powerful, reusable workflows

## Additional Testing Options

Beyond GitHub Copilot, you can test your MCP server in other ways:

1. **MCP Inspector** (covered earlier) - Visual debugging interface
2. **Claude Desktop** - Configure the server in Claude's settings
3. **Other MCP-compatible clients** - Any client that supports the MCP protocol

## Summary

You've successfully explored an MCP server with:

- **2 Tools**: `get_alerts` and `get_forecast`
- **2 Resources**: State codes and major cities
- **2 Prompts**: New York weather and Los Angeles weather

These components work together to provide a comprehensive weather information service that AI assistants can use to help users get weather data.

## Key Takeaways

1. **Tools** are registered using `server.registerTool()` with Zod schemas for validation
2. **Resources** provide reference data accessible via unique URIs
3. **Prompts** create reusable workflows for common tasks
4. The MCP SDK handles all the protocol details - you just focus on your business logic

Now you're ready to move on to **Part 2**, where you'll apply these concepts to build a Project Allocation Manager MCP server!
