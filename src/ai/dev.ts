import { config } from 'dotenv';
config();

import '@/ai/flows/examine-ai-generated-vulnerability-details.ts';
import '@/ai/flows/generate-ai-summarized-security-report.ts';
import '@/ai/flows/observe-live-ai-scan-progress.ts';