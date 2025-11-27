import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";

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
      description: "Coordinates for major US cities to use with weather forecast",
      mimeType: "application/json",
    },
    async (uri) => {
      const content = JSON.stringify(
        {
          description: "Pre-defined coordinates for major US cities",
          cities: [
            { name: "New York, NY", latitude: 40.7128, longitude: -74.006 },
            { name: "Los Angeles, CA", latitude: 34.0522, longitude: -118.2437 },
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
