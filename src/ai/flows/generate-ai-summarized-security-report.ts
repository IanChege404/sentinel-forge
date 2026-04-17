'use server';
/**
 * @fileOverview This file implements a Genkit flow to generate a high-level, AI-summarized executive security report.
 *
 * - generateAISummarizedSecurityReport - A function that initiates the report generation process.
 * - GenerateAISummarizedSecurityReportInput - The input type for the report generation.
 * - GenerateAISummarizedSecurityReportOutput - The output type for the generated executive report.
 */

import { ai } from '../genkit';
import { z } from 'genkit';

const ExploitStepSchema = z.object({
  step: z.number(),
  action: z.string(),
  code_snippet: z.string().optional(),
  impact: z.string(),
});

const CodeDiffSchema = z.object({
  language: z.string(),
  before: z.string(),
  after: z.string(),
  explanation: z.string(),
});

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
  file_path: z.string(),
  line_number: z.number(),
  agent_confidence: z.number(),
  exploit_chain: z.array(ExploitStepSchema),
  patch: CodeDiffSchema,
  references: z.array(z.string()),
});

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

export const GenerateAISummarizedSecurityReportInputSchema = z.object({
  scanSummary: ScanSummarySchema.describe('A summary of the security scan results.'),
  findings: z.array(FindingSchema).describe('An array of detailed security findings from the scan.'),
});

export type GenerateAISummarizedSecurityReportInput = z.infer<typeof GenerateAISummarizedSecurityReportInputSchema>;

export const GenerateAISummarizedSecurityReportOutputSchema = z.object({
  reportTitle: z.string().describe('A concise title for the executive security report.'),
  executiveSummary: z.string().describe('A high-level summary of the scan results, suitable for management.'),
  overallRiskAssessment: z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFORMATIONAL']).describe('The overall risk assessment for the scanned repository.'),
  keyFindingsOverview: z.array(z.object({
    severity: z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']),
    title: z.string().describe('Title of the key finding.'),
    cvss_score: z.number().describe('CVSS score of the key finding.'),
    description: z.string().describe('A brief description of the key finding.'),
  })).describe('A list of the most important findings with their severity, CVSS score, and a brief description.'),
  cvssScoreDistribution: z.object({
    critical: z.number().describe('Number of critical findings.'),
    high: z.number().describe('Number of high findings.'),
    medium: z.number().describe('Number of medium findings.'),
    low: z.number().describe('Number of low findings.'),
    averageCvss: z.number().describe('The average CVSS score across all findings.'),
  }).describe('Distribution of findings by CVSS score and average CVSS score.'),
  remediationPriorities: z.array(z.string()).describe('A prioritized list of general remediation recommendations.'),
  nextSteps: z.array(z.string()).describe('Suggested next steps for the engineering team after reviewing the report.'),
});

export type GenerateAISummarizedSecurityReportOutput = z.infer<typeof GenerateAISummarizedSecurityReportOutputSchema>;

const generateAISummarizedSecurityReportPrompt = ai.definePrompt({
  name: 'generateAISummarizedSecurityReportPrompt',
  input: { schema: GenerateAISummarizedSecurityReportInputSchema },
  output: { schema: GenerateAISummarizedSecurityReportOutputSchema },
  prompt: `You are an expert cybersecurity analyst preparing a high-level executive security report.
Your audience is engineering managers and stakeholders, so the report must be concise, focus on overall risk, key vulnerabilities, their impact, and prioritized remediation actions.

Below is the raw data from a recent security scan, including a summary and a list of identified findings.
Each finding details its severity, CVSS score, type, title, description, and file location.

--- Scan Summary ---
Total Findings: {{scanSummary.total_findings}}
Critical: {{scanSummary.critical}}
High: {{scanSummary.high}}
Medium: {{scanSummary.medium}}
Low: {{scanSummary.low}}
Files Scanned: {{scanSummary.files_scanned}}
Lines Scanned: {{scanSummary.lines_scanned}}
Scan Duration: {{scanSummary.duration_seconds}} seconds

--- Detailed Findings ---
{{#each findings}}
### Finding: "{{title}}" (ID: {{id}})
- Severity: {{severity}} (CVSS: {{cvss_score}})
- Type: {{type}}
- File: {{file_path}}:{{line_number}}
- Description: {{description}}
{{/each}}

Using the information above, generate a comprehensive executive security report in JSON format.
The report MUST adhere strictly to the GenerateAISummarizedSecurityReportOutputSchema structure.
Pay close attention to providing:
1.  A professional report title.
2.  A clear executive summary that captures the essence of the scan and overall risk.
3.  An overallRiskAssessment (CRITICAL, HIGH, MEDIUM, LOW, INFORMATIONAL) based on the most severe findings.
4.  An array of key findings overview items, selecting 3-5 most impactful findings (especially CRITICAL and HIGH ones), summarizing their title, severity, CVSS score, and a brief description.
5.  A CVSS score distribution including counts for each severity level and an average CVSS score.
6.  A remediation priorities list providing general, high-level advice on how to address the identified issues.
7.  Next steps for the engineering team.

Your report should directly reflect the provided data, not invent new vulnerabilities or details.
`,
});

const generateAISummarizedSecurityReportFlow = ai.defineFlow(
  {
    name: 'generateAISummarizedSecurityReportFlow',
    inputSchema: GenerateAISummarizedSecurityReportInputSchema,
    outputSchema: GenerateAISummarizedSecurityReportOutputSchema,
  },
  async (input: GenerateAISummarizedSecurityReportInput) => {
    const { output } = await generateAISummarizedSecurityReportPrompt(input);
    return output!;
  }
);

export async function generateAISummarizedSecurityReport(
  input: GenerateAISummarizedSecurityReportInput
): Promise<GenerateAISummarizedSecurityReportOutput> {
  return generateAISummarizedSecurityReportFlow(input);
}
