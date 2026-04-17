'use server';
/**
 * @fileOverview A Genkit flow to simulate the real-time activity and streaming logs
 * of a five-agent AI penetration testing pipeline during a security scan.
 *
 * - observeLiveAIScanProgress - A function that initiates and simulates the scan progress.
 * - ObserveLiveAIScanProgressInput - The input type for the function.
 * - ObserveLiveAIScanProgressOutput - The return type for the function (the final Scan object).
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { genkit } from 'genkit';

const generateIsoTimestamp = () => new Date().toISOString();

// 1. Define Zod Schemas based on PRD

// AgentState Schema
const AgentStateSchema = z.object({
  id: z.enum(['scout', 'threat_modeler', 'exploit_chainer', 'patch_agent', 'report_agent']),
  name: z.string(),
  model: z.string(),
  status: z.enum(['idle', 'active', 'complete', 'error']),
  started_at: z.string().optional(),
  completed_at: z.string().optional(),
  current_action: z.string().optional(),
  findings_count: z.number().optional(),
});
export type AgentState = z.infer<typeof AgentStateSchema>;

// ExploitStep Schema
const ExploitStepSchema = z.object({
  step: z.number(),
  action: z.string(),
  code_snippet: z.string().optional(),
  impact: z.string(),
});
export type ExploitStep = z.infer<typeof ExploitStepSchema>;

// CodeDiff Schema
const CodeDiffSchema = z.object({
  language: z.string(),
  before: z.string(),
  after: z.string(),
  explanation: z.string(),
});
export type CodeDiff = z.infer<typeof CodeDiffSchema>;

// Finding Schema
const FindingSchema = z.object({
  id: z.string(),
  severity: z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']),
  cvss_score: z.number(),
  cvss_vector: z.string(),
  type: z.string(),
  cwe_id: z.string(),
  owasp: z.string(),
  title: z.string(),
  description: z.string(),
  file_path: z.string(),\n  line_number: z.number(),
  agent_confidence: z.number(),
  exploit_chain: z.array(ExploitStepSchema),
  patch: CodeDiffSchema,
  references: z.array(z.string()),
});
export type Finding = z.infer<typeof FindingSchema>;

// ScanSummary Schema
const ScanSummarySchema = z.object({
  total_findings: z.number(),
  critical: z.number(),
  high: z.number(),
  medium: z.number(),
  low: z.number(),
  files_scanned: z.number(),
  lines_scanned: z.number(),
  duration_seconds: z.number(),
});
export type ScanSummary = z.infer<typeof ScanSummarySchema>;

// Scan Schema
const ScanSchema = z.object({
  id: z.string(),
  repo_url: z.string(),
  repo_name: z.string(),
  status: z.enum(['queued', 'scanning', 'complete', 'failed']),
  created_at: z.string(),
  completed_at: z.string().optional(),
  duration_seconds: z.number().optional(),
  agents: z.array(AgentStateSchema),
  findings: z.array(FindingSchema),
  summary: ScanSummarySchema.optional(), // Summary is optional until scan completes
});
export type Scan = z.infer<typeof ScanSchema>;

// Input and Output Schemas for the flow
const ObserveLiveAIScanProgressInputSchema = z.object({
  repo_url: z.string().url().describe('The GitHub repository URL or smart contract address to scan.'),
});
export type ObserveLiveAIScanProgressInput = z.infer<typeof ObserveLiveAIScanProgressInputSchema>;

const ObserveLiveAIScanProgressOutputSchema = ScanSchema;
export type ObserveLiveAIScanProgressOutput = z.infer<typeof ObserveLiveAIScanProgressOutputSchema>;

// Mock Data
const MOCK_AGENT_INITIAL_STATES: Omit<AgentState, 'status'>[] = [
  { id: 'scout', name: 'Scout', model: 'Llama 3.1 70B' },
  { id: 'threat_modeler', name: 'Threat Modeler', model: 'Llama 3.1 70B' },
  { id: 'exploit_chainer', name: 'Exploit Chainer', model: 'Llama 3.1 405B ★' },
  { id: 'patch_agent', name: 'Patch Agent', model: 'Llama 3.1 70B' },
  { id: 'report_agent', name: 'Report Agent', model: 'Llama 3.1 70B' },
];

const AGENT_START_TIMES = {
  scout: 0,
  threat_modeler: 8000,
  exploit_chainer: 18000,
  patch_agent: 42000,
  report_agent: 52000,
};

const AGENT_DURATIONS = {
  scout: 8000,  // 8s
  threat_modeler: 10000, // 18s - 8s
  exploit_chainer: 24000, // 42s - 18s
  patch_agent: 10000, // 52s - 42s
  report_agent: 6000, // 58s - 52s
};

const TOTAL_SCAN_DURATION = 58000; // 58 seconds

const AGENT_LOGS = {
  scout: [
    'Initializing scan...',
    'Cloning repository...',
    'Cloned repo in 1.2s — 847 files, 124k lines',
    'Detected: Python 3.11, FastAPI, SQLAlchemy, Web3.py',
    'Repository scanned.',
  ],
  threat_modeler: [
    'Building threat model...',
    'Analyzing architectural patterns and data flows...',
    'Building attack surface — 24 entry points identified',
    'Identifying potential trust boundaries and data sanitization points.',
    'Threat model complete.',
  ],
  exploit_chainer: [
    'Loading Llama 3.1 405B context...',
    'Beginning deep code analysis for known vulnerabilities...',
    'Correlating potential attack paths...',
    'Exploit chains mapped.',
  ],
  patch_agent: [
    'Generating code patches...',
    'Analyzing discovered vulnerabilities for patch generation...',
    'Code patches generated.',
  ],
  report_agent: [
    'Compiling final report...',
    'Generating CVSS scores and executive summary...',
    'Formatting and compiling PDF report...',
    'Report ready for download.',
  ],
};

const DEMO_FINDINGS: Finding[] = [
  {
    id: 'f_sql_injection_001',
    severity: 'CRITICAL',
    cvss_score: 9.8,
    cvss_vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H',
    type: 'SQL Injection',
    cwe_id: 'CWE-89',
    owasp: 'A03:2021 - Injection',
    title: 'Critical SQL Injection Vulnerability in Login Endpoint',
    description: 'The authentication endpoint in `auth/login.py` is vulnerable to SQL injection due to improper sanitization of user-supplied input. An attacker can bypass authentication or extract sensitive data from the database.',
    file_path: 'auth/login.py',
    line_number: 47,
    agent_confidence: 95,
    exploit_chain: [
      { step: 1, action: 'Attacker sends crafted SQL payload to login endpoint.', impact: 'Bypasses authentication.' },
      { step: 2, action: 'Payload executes on backend database.', impact: 'Data exfiltration possible.' },
    ],
    patch: {
      language: 'python',
      before: `\ndef login(username, password):\n    query = f"SELECT * FROM users WHERE username = '{username}' AND password = '{password}'"\n    cursor.execute(query)\n    # ...\n`,
      after: `\ndef login(username, password):\n    query = "SELECT * FROM users WHERE username = %s AND password = %s"\n    cursor.execute(query, (username, password))\n    # ...\n`,
      explanation: 'Replaced string concatenation with parameterized queries to prevent SQL injection.',
    },
    references: ['https://cwe.mitre.org/data/definitions/89.html', 'https://owasp.org/www-project-top-ten/2021/A03_2021-Injection.html'],
  },
  {
    id: 'f_hardcoded_aws_key_002',
    severity: 'HIGH',
    cvss_score: 8.1,
    cvss_vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N',
    type: 'Hardcoded AWS Secret Key',
    cwe_id: 'CWE-798',
    owasp: 'A07:2021 - Identification and Authentication Failures',
    title: 'Hardcoded AWS Secret Key Exposed in Configuration',
    description: 'An AWS secret access key is hardcoded directly into `config/settings.py`. If this file is compromised, an attacker gains full access to the associated AWS account.',
    file_path: 'config/settings.py',
    line_number: 12,
    agent_confidence: 98,
    exploit_chain: [
      { step: 1, action: 'Attacker gains access to source code.', impact: 'AWS secret key revealed.' },
      { step: 2, action: 'Attacker uses key to access AWS resources.', impact: 'Full compromise of AWS account.' },
    ],
    patch: {
      language: 'python',
      before: `\nAWS_ACCESS_KEY_ID = "AKIAEXAMPLE"\nAWS_SECRET_ACCESS_KEY = "HARDCODED_SECRET_KEY_1234567890abcdef"\n`,
      after: `\nimport os\nAWS_ACCESS_KEY_ID = os.environ.get("AWS_ACCESS_KEY_ID")\nAWS_SECRET_ACCESS_KEY = os.environ.get("AWS_SECRET_ACCESS_KEY")\n`,
      explanation: 'Removed hardcoded secret key and replaced with environment variable lookup.',
    },
    references: ['https://cwe.mitre.org/data/definitions/798.html', 'https://docs.aws.amazon.com/general/latest/gr/aws-access-keys-best-practices.html'],
  },
  {
    id: 'f_broken_access_control_003',
    severity: 'HIGH',
    cvss_score: 7.5,
    cvss_vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:L/A:N',
    type: 'Broken Access Control',
    cwe_id: 'CWE-284',
    owasp: 'A01:2021 - Broken Access Control',
    title: 'Unauthorized Access to Admin API Endpoint',
    description: 'The `/api/admin.py` endpoint lacks proper authorization checks, allowing unauthenticated users to perform administrative actions. This can lead to data modification or privilege escalation.',
    file_path: 'api/admin.py',
    line_number: 89,
    agent_confidence: 90,
    exploit_chain: [
      { step: 1, action: 'Unauthenticated user sends request to /api/admin/users/delete.', impact: 'User deletion without authorization.' },
      { step: 2, action: 'System processes request as if authenticated.', impact: 'System integrity compromised.' },
    ],
    patch: {
      language: 'python',
      before: `\n@app.route("/admin/users/delete", methods=["POST"])\ndef delete_user():\n    user_id = request.json.get("user_id")\n    # ... delete user logic ...\n`,
      after: `\nfrom functools import wraps\n\ndef admin_required(f):\n    @wraps(f)\n    def decorated_function(*args, **kwargs):\n        if not current_user.is_admin: # Assuming current_user is available and has an is_admin property\n            abort(403)\n        return f(*args, **kwargs)\n    return decorated_function\n\n@app.route("/admin/users/delete", methods=["POST"])\n@admin_required\ndef delete_user():\n    user_id = request.json.get("user_id")\n    # ... delete user logic ...\n`,
      explanation: 'Added `admin_required` decorator to enforce administrator privileges for the endpoint.',
    },
    references: ['https://cwe.mitre.org/data/definitions/284.html', 'https://owasp.org/www-project-top-ten/2021/A01_2021-Broken_Access_Control.html'],
  },
  {
    id: 'f_reentrancy_attack_004',
    severity: 'CRITICAL',
    cvss_score: 9.1,
    cvss_vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H',
    type: 'Reentrancy Attack (Solidity)',
    cwe_id: 'CWE-841',
    owasp: 'N/A (Smart Contract Specific)',
    title: 'Reentrancy Vulnerability in Smart Contract `Vault.sol`',
    description: 'The `withdraw` function in `contracts/Vault.sol` does not follow the Checks-Effects-Interactions pattern, making it vulnerable to reentrancy attacks. An attacker can repeatedly call the withdraw function before the balance is updated, draining the contract.',
    file_path: 'contracts/Vault.sol',
    line_number: 156,
    agent_confidence: 92,
    exploit_chain: [
      { step: 1, action: 'Attacker calls `withdraw` from a malicious contract.', impact: 'Triggers external call before state update.' },
      { step: 2, action: 'Malicious contract re-enters `withdraw` before balance is zeroed.', impact: 'Drains funds from the vault.' },
    ],
    patch: {
      language: 'solidity',
      before: `\nfunction withdraw(uint256 amount) public {\n    require(balances[msg.sender] >= amount, "Insufficient balance");\n    (bool sent, ) = msg.sender.call{value: amount}("");\n    require(sent, "Failed to send Ether");\n    balances[msg.sender] -= amount;\n}\n`,
      after: `\nfunction withdraw(uint256 amount) public {\n    require(balances[msg.sender] >= amount, "Insufficient balance");\n    balances[msg.sender] -= amount; // Effect before interaction\n    (bool sent, ) = msg.sender.call{value: amount}("");\n    require(sent, "Failed to send Ether");\n}\n`,
      explanation: 'Applied Checks-Effects-Interactions pattern by updating the balance before the external call, preventing reentrancy.',
    },
    references: ['https://cwe.mitre.org/data/definitions/841.html', 'https://consensys.github.io/smart-contract-best-practices/attacks/reentrancy/'],
  },
  {
    id: 'f_reflected_xss_005',
    severity: 'MEDIUM',
    cvss_score: 6.1,
    cvss_vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N',
    type: 'Reflected XSS',
    cwe_id: 'CWE-79',
    owasp: 'A03:2021 - Injection',
    title: 'Reflected Cross-Site Scripting (XSS) in User Profile Page',
    description: 'The `user_profile.html` template reflects user-supplied input without proper encoding, leading to a Reflected XSS vulnerability. An attacker can inject malicious scripts via URL parameters.',
    file_path: 'templates/user_profile.html',
    line_number: 34,
    agent_confidence: 85,
    exploit_chain: [
      { step: 1, action: 'Attacker crafts a malicious URL with XSS payload.', impact: 'Payload embedded in URL.' },
      { step: 2, action: 'Victim clicks malicious URL, payload executes in browser.', impact: 'Session hijacking, defacement.' },
    ],
    patch: {
      language: 'html',
      before: `\n<div>Welcome, <span>{{ user.name }}</span>!</div>\n<p>Search results for: {{ query }}</p>\n`,
      after: `\n<div>Welcome, <span>{{ escape(user.name) }}</span>!</div>\n<p>Search results for: {{ escape(query) }}</p>\n`,
      explanation: 'Applied proper HTML escaping to user-supplied input to prevent script injection.',
    },
    references: ['https://cwe.mitre.org/data/definitions/79.html', 'https://owasp.org/www-project-top-ten/2021/A03_2021-Injection.html'],
  },
  {
    id: 'f_insecure_deserialization_006',
    severity: 'HIGH',
    cvss_score: 8.8,
    cvss_vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H',
    type: 'Insecure Deserialization',
    cwe_id: 'CWE-502',
    owasp: 'A08:2021 - Software and Data Integrity Failures',
    title: 'Insecure Deserialization in `utils/serializer.py`',
    description: 'The application deserializes untrusted data using `pickle` in `utils/serializer.py`, which can lead to remote code execution. An attacker can send specially crafted serialized objects.',
    file_path: 'utils/serializer.py',
    line_number: 67,
    agent_confidence: 90,
    exploit_chain: [
      { step: 1, action: 'Attacker sends malicious serialized object to API.', impact: 'Application deserializes untrusted data.' },
      { step: 2, action: 'Gadget chains in deserialization trigger arbitrary code execution.', impact: 'Full system compromise.' },
    ],
    patch: {
      language: 'python',
      before: `\nimport pickle\n\ndef load_data(data):\n    return pickle.loads(data)\n`,
      after: `\nimport json # or other secure serialization format\n\ndef load_data(data):\n    # If possible, migrate to a safer format like JSON\n    # For existing pickle data, consider strict type checking or using a secure alternative like dill with restricted unpickling.\n    # As a direct mitigation, avoid deserializing untrusted data.\n    raise ValueError("Deserializing untrusted pickle data is insecure.")\n    # return pickle.loads(data) # Removed for security\n`,
      explanation: 'Removed insecure deserialization using `pickle`. Recommended migration to safer formats like JSON or strict input validation if `pickle` is unavoidable for trusted data.',
    },
    references: ['https://cwe.mitre.org/data/definitions/502.html', 'https://owasp.org/www-project-top-ten/2021/A08_2021-Software_and_Data_Integrity_Failures.html'],
  },
];

const observeLiveAIScanProgressFlow = ai.defineFlow(
  {
    name: 'observeLiveAIScanProgressFlow',
    inputSchema: ObserveLiveAIScanProgressInputSchema,
    outputSchema: ObserveLiveAIScanProgressOutputSchema,
  },
  async (input) => {
    const scanId = `scan_${Math.random().toString(36).substring(2, 9)}`;
    const repoName = input.repo_url.split('/').slice(-2).join('/'); // Basic parsing for "org/repo"

    const scan: Scan = {
      id: scanId,
      repo_url: input.repo_url,
      repo_name: repoName,
      status: 'scanning',
      created_at: generateIsoTimestamp(),
      agents: MOCK_AGENT_INITIAL_STATES.map(agent => ({ ...agent, status: 'idle' })),
      findings: [],
      summary: undefined,
    };

    const globalStartTime = Date.now();
    let currentSimulatedTime = 0; // Cumulative time in milliseconds since scan start

    const updateAgentState = (agentId: AgentState['id'], updates: Partial<AgentState>) => {
      const agentIndex = scan.agents.findIndex(a => a.id === agentId);
      if (agentIndex !== -1) {
        scan.agents[agentIndex] = { ...scan.agents[agentIndex], ...updates };
      }
    };

    for (const agentDef of MOCK_AGENT_INITIAL_STATES) {
      const agentId = agentDef.id;
      const agent = scan.agents.find(a => a.id === agentId)!;
      const agentStartTimeOffset = AGENT_START_TIMES[agentId];
      const agentDuration = AGENT_DURATIONS[agentId];
      const agentLogs = AGENT_LOGS[agentId];

      // Wait until this agent's official start time
      const delayUntilAgentStarts = agentStartTimeOffset - currentSimulatedTime;
      if (delayUntilAgentStarts > 0) {
        await new Promise(resolve => setTimeout(resolve, delayUntilAgentStarts));
        currentSimulatedTime += delayUntilAgentStarts;
      }

      // Mark agent as active
      updateAgentState(agentId, { status: 'active', started_at: generateIsoTimestamp(), current_action: agentLogs[0] });
      genkit.logger.info(`[${agent.name}] ${agentLogs[0]}`);

      const timeForLogs = agentDuration / agentLogs.length; // Approximate time per log entry
      let findingsCounter = 0; // For Exploit Chainer to distribute findings
      let patchCounter = 0; // For Patch Agent to distribute patches

      for (let i = 1; i < agentLogs.length; i++) {
        const logMessage = agentLogs[i];

        // Distribute findings for Exploit Chainer
        if (agentId === 'exploit_chainer' && logMessage.includes('deep code analysis') && findingsCounter < DEMO_FINDINGS.length) {
          const findingsPerInterval = Math.ceil(DEMO_FINDINGS.length / (agentLogs.length - i));
          for (let f = 0; f < findingsPerInterval && findingsCounter < DEMO_FINDINGS.length; f++) {
            const finding = DEMO_FINDINGS[findingsCounter];
            await new Promise(resolve => setTimeout(resolve, timeForLogs / findingsPerInterval));
            genkit.logger.info(`[${agent.name}] ${finding.severity}: ${finding.title} confirmed in ${finding.file_path}:${finding.line_number}`);
            scan.findings.push(finding);
            updateAgentState(agentId, { findings_count: (scan.agents.find(a => a.id === agentId)!.findings_count || 0) + 1 });
            findingsCounter++;
          }
        }

        // Distribute patch generation logs for Patch Agent
        if (agentId === 'patch_agent' && logMessage.includes('Analyzing discovered vulnerabilities') && patchCounter < scan.findings.length) {
          const patchesPerInterval = Math.ceil(scan.findings.length / (agentLogs.length - i));
          for (let p = 0; p < patchesPerInterval && patchCounter < scan.findings.length; p++) {
            const findingForPatch = scan.findings[patchCounter];
            await new Promise(resolve => setTimeout(resolve, timeForLogs / patchesPerInterval));
            genkit.logger.info(`[${agent.name}] Generated patch for finding #${patchCounter + 1} (${findingForPatch.type}) — tests passing`);
            patchCounter++;
          }
          updateAgentState(agentId, { findings_count: scan.findings.length });
        }

        await new Promise(resolve => setTimeout(resolve, timeForLogs));
        currentSimulatedTime += timeForLogs;

        updateAgentState(agentId, { current_action: logMessage });
        genkit.logger.info(`[${agent.name}] ${logMessage}`);
      }

      // Ensure agent completes exactly at its designated absolute time
      const expectedAgentEndTime = agentStartTimeOffset + agentDuration;
      const remainingTimeForAgent = expectedAgentEndTime - currentSimulatedTime;

      if (remainingTimeForAgent > 0) {
        await new Promise(resolve => setTimeout(resolve, remainingTimeForAgent));
        currentSimulatedTime += remainingTimeForAgent;
      }

      // Mark agent as complete
      updateAgentState(agentId, { status: 'complete', completed_at: generateIsoTimestamp(), current_action: `${agent.name} completed.` });
      genkit.logger.info(`[${agent.name}] Completed in ${((Date.now() - globalStartTime) / 1000).toFixed(1)}s`);
    }

    // Finalize scan after all agents complete
    const finalDelay = TOTAL_SCAN_DURATION - currentSimulatedTime;
    if (finalDelay > 0) {
        await new Promise(resolve => setTimeout(resolve, finalDelay));
        currentSimulatedTime += finalDelay;
    }

    scan.status = 'complete';
    scan.completed_at = generateIsoTimestamp();
    scan.duration_seconds = Math.round(currentSimulatedTime / 1000);

    // Generate summary
    const summary: ScanSummary = {
      total_findings: scan.findings.length,
      critical: scan.findings.filter(f => f.severity === 'CRITICAL').length,
      high: scan.findings.filter(f => f.severity === 'HIGH').length,
      medium: scan.findings.filter(f => f.severity === 'MEDIUM').length,
      low: scan.findings.filter(f => f.severity === 'LOW').length,
      files_scanned: 847, // Mocked from Scout agent log
      lines_scanned: 124000, // Mocked from Scout agent log
      duration_seconds: scan.duration_seconds,
    };
    scan.summary = summary;

    return scan;
  }
);

export async function observeLiveAIScanProgress(input: ObserveLiveAIScanProgressInput): Promise<ObserveLiveAIScanProgressOutput> {
  return observeLiveAIScanProgressFlow(input);
}
