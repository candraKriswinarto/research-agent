import { config } from "dotenv";
config({ path: ".env.local" });

import { runAgentTUI } from "@ai-sdk/tui";
import { researchAgent } from "./lib/agent"

runAgentTUI({ agent: researchAgent });
