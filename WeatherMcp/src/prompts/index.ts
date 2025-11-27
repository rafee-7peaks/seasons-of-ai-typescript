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
