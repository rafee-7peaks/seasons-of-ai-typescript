import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { WeatherForecastService } from "../WeatherForecastService.js";

export function registerTools(
  server: McpServer,
  weatherService: WeatherForecastService
) {
  // Add get_alerts tool here
  // Add get_forecast tool here
}
