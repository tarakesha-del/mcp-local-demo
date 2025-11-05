#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import fs from "fs";

const server = new McpServer({
  name: "local-task-writer",
  version: "1.0.0",
});

// register a tool using the new API
server.registerTool(
  "save_tasks",
  {
    title: "Save Tasks",
    description: "Save a list of tasks locally into tasks.json",
    inputSchema: {
      tasks: z.array(
        z.object({
          title: z.string(),
          description: z.string(),
        })
      ),
    },
    // (optional) structured output for clients that read it
    outputSchema: {
      savedCount: z.number(),
      path: z.string(),
    },
  },
  async ({ tasks }) => {
    const outPath = "./tasks.json";
    fs.writeFileSync(outPath, JSON.stringify({ tasks }, null, 2));

    const output = { savedCount: tasks.length, path: outPath };
    return {
      content: [{ type: "text", text: JSON.stringify(output) }],
      structuredContent: output,
    };
  }
);

// connect over stdio
await server.connect(new StdioServerTransport());
