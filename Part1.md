# Part 1: Building a Weather MCP Server

In this workshop, you'll build a Model Context Protocol (MCP) server that provides weather information through tools, resources, and prompts.

## Overview

You'll be working with a TypeScript MCP server that integrates with the National Weather Service API to provide weather forecasts and alerts. The `WeatherForecastService` class is already implemented and handles the API calls.

**Note:** The National Weather Service API only provides data for US locations.

## Step 1: Register the MCP Server

The MCP server setup is already configured in `index.ts`.

**File:** `WeatherMcp/src/index.ts`

The server is already initialized with:

```typescript
const server = new McpServer({
  name: "weather-mcp",
  version: "1.0.0",
});

Find the comment `// Register components` and add these lines:
registerTools(server, weatherService);
registerResources(server);
registerPrompts(server);
```

**What this does:**

- `new McpServer()` - Creates a new MCP server instance
- `StdioServerTransport` - Configures the server to communicate via standard input/output
- `registerTools()` - Registers weather tools from the tools module
- `registerResources()` - Registers weather resources from the resources module
- `registerPrompts()` - Registers weather prompts from the prompts module

## Step 2: Add Weather Tools

Tools are functions that can be called by AI assistants to perform actions.

**File:** `WeatherMcp/src/tools/index.ts`

You'll see the file already has some imports and the `registerTools` function. Now let's add the two weather tools:

1. **Add the get_alerts tool** - Find where it says `// Add get_alerts tool` and add:

```typescript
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
```

2. **Add the get_forecast tool** - Find where it says `// Add get_forecast tool` and add:

```typescript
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
```

**What this does:**

- `server.registerTool()` - Registers a tool with the MCP server
- First parameter: The tool name (e.g., "get_alerts")
- Second parameter: Configuration object with description and input schema
- Third parameter: Async handler function that executes when the tool is called
- `inputSchema` - Defines the expected parameters using Zod validation
- `z.string().describe()` and `z.number().describe()` - Define parameter types with descriptions for the AI
- The handler receives validated inputs and returns formatted results in MCP's content format

## Step 2.1: Build the Project

Build the WeatherMcp project to ensure everything compiles correctly:

```bash
cd WeatherMcp
npm install
npm run build
```

This will:

- Install all dependencies
- Compile TypeScript to JavaScript in the `dist/` folder

## Step 2.2: Configure the MCP Server in VS Code

To use your MCP server with GitHub Copilot in VS Code, you need to configure it in the MCP settings file.

1. Create a `.vscode` folder in your project root if it doesn't exist
2. Create a file named `mcp.json` inside the `.vscode` folder
3. Add the following configuration:

```json
{
  "servers": {
    "WeatherMCP": {
      "command": "node",
      "args": ["WeatherMcp/dist/index.js"]
    }
  }
}
```

**What this does:**

- Defines an MCP server named "WeatherMCP"
- Configures VS Code to run your server using `node`
- Points to your compiled JavaScript file in the `dist/` folder

## Step 2.3: Test Your Tools with GitHub Copilot

Now let's test that your tools are working!

1. **Restart the MCP server:**

   - Open `mcp.json` file
   - Click the "Restart" button next to "WeatherMCP"

2. **Open GitHub Copilot Chat** (Ctrl+Shift+I or Cmd+Shift+I)

3. **Try these test prompts:**

   - "What's the weather forecast for New York City?"
   - "Are there any weather alerts in California?"
   - "Get the weather forecast for Chicago"

4. **Verify the tools are being called:**
   - You should see Copilot using the `get_alerts` and `get_forecast` tools
   - The responses should include actual weather data from the National Weather Service

**Troubleshooting:**

- Check that `.vscode/mcp.json` is properly formatted
- Verify the project builds: `npm run build`
- Check the Output panel: View � Output � select "MCP"
- Make sure you're in the WeatherMcp directory when running npm commands

### Alternative: Test with MCP Inspector

You can also test your MCP server using the MCP Inspector, which provides a web-based UI to interact with your server.

1. **Run the MCP Inspector:**

   ```bash
   cd WeatherMcp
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

## Step 3: Add Weather Resources

Resources provide static or dynamic data that can be accessed by AI assistants.

**File:** `WeatherMcp/src/resources/index.ts`

1. Add State codes resource. Find the comment `// Add resources that provide US state codes and major cities coordinates` and add the following code:

```typescript
server.registerResource(
  {
    uri: "weather://state-codes",
    name: "US State Codes",
    description: "List of US state codes and names for weather alerts",
    mimeType: "application/json",
  },
  async () => {
    const data = {
      description: "US State codes for use with get_alerts tool",
      states: [
        { code: "AL", name: "Alabama" },
        { code: "AK", name: "Alaska" },
        { code: "CA", name: "California" },
        { code: "NY", name: "New York" },
        { code: "TX", name: "Texas" },
        { code: "FL", name: "Florida" },
      ],
    };
    return {
      contents: [
        {
          uri: "weather://state-codes",
          mimeType: "application/json",
          text: JSON.stringify(data, null, 2),
        },
      ],
    };
  }
);
```

2. Add Major cities coordinates resource. Find the comment `// Add resources that provide US state codes and major cities coordinates` and add the following code:

```typescript
server.registerResource(
  {
    uri: "weather://majorcities-coords",
    name: "Major US Cities Coordinates",
    description: "Coordinates for major US cities to use with weather forecast",
    mimeType: "application/json",
  },
  async () => {
    const data = {
      description: "Pre-defined coordinates for major US cities",
      cities: [
        { name: "New York, NY", latitude: 40.7128, longitude: -74.006 },
        { name: "Los Angeles, CA", latitude: 34.0522, longitude: -118.2437 },
        { name: "Chicago, IL", latitude: 41.8781, longitude: -87.6298 },
        { name: "Houston, TX", latitude: 29.7604, longitude: -95.3698 },
        { name: "Phoenix, AZ", latitude: 33.4484, longitude: -112.074 },
        { name: "Miami, FL", latitude: 25.7617, longitude: -80.1918 },
      ],
    };
    return {
      contents: [
        {
          uri: "weather://majorcities-coords",
          mimeType: "application/json",
          text: JSON.stringify(data, null, 2),
        },
      ],
    };
  }
);
```

**What this does:**

- `server.registerResource()` - Registers a resource with the MCP server
- `uri` - Defines a unique URI for accessing the resource
- `mimeType` - Specifies the content type (JSON in this case)
- Resources return JSON data that AI assistants can reference

## Step 3.1: Rebuild and Test Resources

1. **Rebuild the project:**

   ```bash
   cd WeatherMcp
   npm run build
   ```

2. **Restart the MCP server:**

   - Open `.vscode/mcp.json` file
   - Click the "Restart" button next to "WeatherMCP"

3. **Open GitHub Copilot Chat** (Ctrl+Shift+I or Cmd+Shift+I)

4. **Add resources to your chat context:**

   - Click the **Add Context** icon (paperclip icon) in the chat input
   - Select **MCP Resources**
   - Choose `weather://state-codes` or `weather://majorcities-coords`

5. **Try questions that use the resources:**

   - "What state codes are available for weather alerts?"
   - "Show me the coordinates for major US cities"
   - "What's the weather in one of the major cities you know about?"

6. **Observe:**
   - Copilot can reference the resource data you added
   - It knows the pre-defined state codes and city coordinates

## Step 4: Add Weather Prompts

Prompts are pre-defined templates that help AI assistants perform common tasks.

**File:** `WeatherMcp/src/prompts/index.ts`

1. Add the **NewYorkWeather** prompt:

```typescript
server.registerPrompt(
  {
    name: "NewYorkWeather",
    description: "Get weather forecast and alerts for New York City",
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
```

2. Add the **LosAngelesWeather** prompt:

```typescript
server.registerPrompt(
  {
    name: "LosAngelesWeather",
    description: "Get weather forecast and alerts for Los Angeles",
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
```

3. Add the **CityWeather** prompt with a parameter:

```typescript
server.registerPrompt(
  {
    name: "CityWeather",
    description:
      "Get weather forecast for a given city outside of US, by searching the internet",
    arguments: [
      {
        name: "city",
        description: "The name of the city to get weather for",
        required: true,
      },
    ],
  },
  async (args) => {
    const city = args.city as string;
    return {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Get the weather forecast for ${city} by searching the internet.`,
          },
        },
      ],
    };
  }
);
```

**What this does:**

- `server.registerPrompt()` - Registers a prompt with the MCP server
- `arguments` - Defines parameters that can be passed to the prompt
- Prompts return message arrays that provide instructions to AI assistants
- Prompts can be parameterized (like `CityWeather`) to make them reusable

## Step 4.1: Rebuild and Test Prompts

1. **Rebuild the project:**

   ```bash
   cd WeatherMcp
   npm run build
   ```

2. **Restart the MCP server:**

   - Open `.vscode/mcp.json` file
   - Click the "Restart" button next to "WeatherMCP"

3. **Open GitHub Copilot Chat** (Ctrl+Shift+I or Cmd+Shift+I)

4. **Use the prompts:**

   - Type `/` in the chat input to see available prompts
   - Look for:
     - `/NewYorkWeather` - Quick weather check for New York
     - `/LosAngelesWeather` - Quick weather check for Los Angeles
     - `/CityWeather` - Get weather for any city

5. **Try the prompts:**

   - Type `/NewYorkWeather` and press Enter
   - Type `/LosAngelesWeather` and press Enter
   - Type `/CityWeather` followed by a city name (e.g., `/CityWeather Paris`)

6. **Verify:**
   - The prompts automatically construct the right queries
   - Copilot uses your tools (`get_alerts` and `get_forecast`) based on the prompt instructions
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

You've successfully created an MCP server with:

- **2 Tools**: `get_alerts` and `get_forecast`
- **2 Resources**: State codes and major cities coordinates
- **3 Prompts**: New York weather, Los Angeles weather, and generic city weather

These components work together to provide a comprehensive weather information service that AI assistants can use to help users get weather data.
