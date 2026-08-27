# brain-mcp

A local-first MCP server for storing and retrieving personal knowledge.

The initial scaffold exposes five tools:

- `search` — search entries and filter by tags, type, or status
- `read` — read an entry by path
- `list` — list entries under a path with optional filters
- `store` — create or replace an entry
- `delete` — delete an entry by path

Tool definitions live in `src/server.ts`, and `src/index.ts` starts the server
over the MCP standard input/output transport.

The tools are currently registered with validated input schemas but do not yet
implement storage or search behavior. Package setup and the filesystem-backed
repository will be added in the next steps.
