import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { WeatherForecastService } from "../WeatherForecastService.js";

export function registerTools(server: McpServer, weatherService: WeatherForecastService) {
  server.registerTool(
    "get_alerts",
    {
      description: "Get weather alerts for a US state",
      inputSchema: {
        state: z.string().describe("The US state to get alerts for (e.g., CA, NY, TX)."),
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
        latitude: z.number().describe("The latitude of the location to get the forecast for."),
        longitude: z.number().describe("The longitude of the location to get the forecast for."),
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
