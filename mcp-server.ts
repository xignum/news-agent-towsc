import 'dotenv/config';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { getHubDb } from './hubDb.ts';
import { createHubMcpServer } from './hubMcp.ts';

async function main() {
  getHubDb();
  const server = createHubMcpServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('[towsc-mcp] Offshore Wind Intelligence Hub MCP server running over stdio');
}

main().catch((err) => {
  console.error('[towsc-mcp] Fatal startup error:', err);
  process.exit(1);
});
