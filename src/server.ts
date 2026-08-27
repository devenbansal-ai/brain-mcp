import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

const pathSchema = z
  .string()
  .min(1)
  .describe("Path relative to the configured brain root");

const tagsSchema = z
  .array(z.string().min(1))
  .optional()
  .describe("Tags that every matching entry must contain");

const typeSchema = z
  .string()
  .min(1)
  .optional()
  .describe("Entry type to match");

const statusSchema = z
  .string()
  .min(1)
  .optional()
  .describe("Entry status to match");

function notImplemented(tool: string) {
  return {
    content: [
      {
        type: "text" as const,
        text: `${tool} is registered but not implemented yet.`,
      },
    ],
    isError: true,
  };
}

export const server = new McpServer({
  name: "brain-mcp",
  version: "0.1.0",
});

server.registerTool(
  "search",
  {
    description: "Search the local knowledge bank",
    inputSchema: {
      query: z.string().min(1).describe("Text to search for"),
      limit: z
        .number()
        .int()
        .min(1)
        .max(100)
        .optional()
        .describe("Maximum number of results; defaults to 20"),
      tags: tagsSchema,
      type: typeSchema,
      status: statusSchema,
    },
  },
  async () => notImplemented("search"),
);

server.registerTool(
  "read",
  {
    description: "Read one knowledge-bank entry",
    inputSchema: {
      path: pathSchema,
    },
  },
  async () => notImplemented("read"),
);

server.registerTool(
  "list",
  {
    description: "List knowledge-bank entries under a path",
    inputSchema: {
      path: pathSchema
        .optional()
        .describe("Relative directory path; omit to list the brain root"),
      tags: tagsSchema,
      type: typeSchema,
      status: statusSchema,
    },
  },
  async () => notImplemented("list"),
);

server.registerTool(
  "store",
  {
    description: "Create or replace a knowledge-bank entry",
    inputSchema: {
      path: pathSchema,
      metadata: z
        .record(z.string(), z.unknown())
        .optional()
        .describe("Entry metadata, including optional tags, type, and status"),
      content: z.string().describe("Entry content"),
    },
  },
  async () => notImplemented("store"),
);

server.registerTool(
  "delete",
  {
    description: "Delete one knowledge-bank entry",
    inputSchema: {
      path: pathSchema,
    },
  },
  async () => notImplemented("delete"),
);
