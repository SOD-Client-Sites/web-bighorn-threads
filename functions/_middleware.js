// AI-agent readiness: serves the markdown copy of a page to agents that send Accept: text/markdown,
// and adds Link and Vary: Accept headers to HTML pages. Handler is vendored in agent-ready/.
import { agentReady } from '../agent-ready/cloudflare-pages.mjs';

export const onRequest = [agentReady];
