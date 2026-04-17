import type { Scan } from "./types";

export const MOCK_SCAN_RESULT: Scan = {
  id: "scan_dem_001",
  repo_url: "https://github.com/juiced-org/juiced",
  repo_name: "juiced-org/juiced",
  status: "complete",
  created_at: "2026-05-05T10:00:00Z",
  completed_at: "2026-05-05T10:09:42Z",
  duration_seconds: 582,
  agents: [
    {
      id: "scout",
      name: "Scout",
      model: "Llama 3.1 70B",
      status: "complete",
      started_at: "2026-05-05T10:00:01Z",
      completed_at: "2026-05-05T10:01:21Z",
      current_action: "Repository scanned.",
      findings_count: 0,
    },
    {
      id: "threat_modeler",
      name: "Threat Modeler",
      model: "Llama 3.1 70B",
      status: "complete",
      started_at: "2026-05-05T10:01:21Z",
      completed_at: "2026-05-05T10:03:01Z",
      current_action: "Threat model complete.",
      findings_count: 0,
    },
    {
      id: "exploit_chainer",
      name: "Exploit Chainer",
      model: "Llama 3.1 405B ★",
      status: "complete",
      started_at: "2026-05-05T10:03:01Z",
      completed_at: "2026-05-05T10:07:41Z",
      current_action: "Exploit chains mapped.",
      findings_count: 6,
    },
    {
      id: "patch_agent",
      name: "Patch Agent",
      model: "Llama 3.1 70B",
      status: "complete",
      started_at: "2026-05-05T10:07:41Z",
      completed_at: "2026-05-05T10:09:11Z",
      current_action: "Code patches generated.",
      findings_count: 6,
    },
    {
      id: "report_agent",
      name: "Report Agent",
      model: "Llama 3.1 70B",
      status: "complete",
      started_at: "2026-05-05T10:09:11Z",
      completed_at: "2026-05-05T10:09:41Z",
      current_action: "Report ready for download.",
      findings_count: 0,
    },
  ],
  findings: [
    {
      id: "f_sql_injection_001",
      severity: "CRITICAL",
      cvss_score: 9.8,
      cvss_vector: "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
      type: "SQL Injection",
      cwe_id: "CWE-89",
      owasp: "A03:2021 - Injection",
      title: "Critical SQL Injection Vulnerability in Login Endpoint",
      description:
        "The authentication endpoint in `auth/login.py` is vulnerable to SQL injection due to improper sanitization of user-supplied input. An attacker can bypass authentication or extract sensitive data from the database.",
      file_path: "auth/login.py",
      line_number: 47,
      agent_confidence: 95,
      exploit_chain: [
        {
          step: 1,
          action: "Attacker sends crafted SQL payload to login endpoint.",
          impact: "Bypasses authentication.",
          code_snippet: `POST /login\n{\n  "username": "' OR '1'='1",\n  "password": "password"\n}`
        },
        {
          step: 2,
          action: "Payload executes on backend database.",
          impact: "Data exfiltration possible.",
          code_snippet: `SELECT * FROM users WHERE username = '' OR '1'='1' AND password = 'password'`
        },
      ],
      patch: {
        language: "python",
        before: `def login(username, password):\n    query = f"SELECT * FROM users WHERE username = '{username}' AND password = '{password}'"\n    cursor.execute(query)\n    # ...`,
        after: `def login(username, password):\n    query = "SELECT * FROM users WHERE username = %s AND password = %s"\n    cursor.execute(query, (username, password))\n    # ...`,
        explanation:
          "Replaced string concatenation with parameterized queries to prevent SQL injection.",
      },
      references: [
        "https://cwe.mitre.org/data/definitions/89.html",
        "https://owasp.org/www-project-top-ten/2021/A03_2021-Injection.html",
      ],
    },
    {
      id: "f_hardcoded_aws_key_002",
      severity: "HIGH",
      cvss_score: 8.1,
      cvss_vector: "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N",
      type: "Hardcoded AWS Secret Key",
      cwe_id: "CWE-798",
      owasp: "A07:2021 - Identification and Authentication Failures",
      title: "Hardcoded AWS Secret Key Exposed in Configuration",
      description:
        "An AWS secret access key is hardcoded directly into `config/settings.py`. If this file is compromised, an attacker gains full access to the associated AWS account.",
      file_path: "config/settings.py",
      line_number: 12,
      agent_confidence: 98,
      exploit_chain: [
        {
          step: 1,
          action: "Attacker gains access to source code repository.",
          impact: "AWS secret key is revealed in plaintext.",
        },
        {
          step: 2,
          action: "Attacker configures AWS CLI with the stolen credentials.",
          impact: "Full programmatic access to the AWS account.",
          code_snippet: `aws configure\nAWS Access Key ID [None]: AKIAEXAMPLE\nAWS Secret Access Key [None]: HARDCODED_SECRET_KEY...`
        },
        {
          step: 3,
          action: "Attacker lists S3 buckets to confirm access and begins data exfiltration.",
          impact: "Full compromise of AWS resources, potential for significant financial damage and data loss.",
          code_snippet: `aws s3 ls`
        }
      ],
      patch: {
        language: "python",
        before: `AWS_ACCESS_KEY_ID = "AKIAEXAMPLE"\nAWS_SECRET_ACCESS_KEY = "HARDCODED_SECRET_KEY_1234567890abcdef"`,
        after: `import os\nAWS_ACCESS_KEY_ID = os.environ.get("AWS_ACCESS_KEY_ID")\nAWS_SECRET_ACCESS_KEY = os.environ.get("AWS_SECRET_ACCESS_KEY")`,
        explanation:
          "Removed hardcoded secret key and replaced with environment variable lookup.",
      },
      references: [
        "https://cwe.mitre.org/data/definitions/798.html",
        "https://docs.aws.amazon.com/general/latest/gr/aws-access-keys-best-practices.html",
      ],
    },
    {
      id: "f_broken_access_control_003",
      severity: "HIGH",
      cvss_score: 7.5,
      cvss_vector: "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:L/A:N",
      type: "Broken Access Control",
      cwe_id: "CWE-284",
      owasp: "A01:2021 - Broken Access Control",
      title: "Unauthorized Access to Admin API Endpoint",
      description:
        "The `/api/admin` endpoint lacks proper authorization checks, allowing unauthenticated users to perform administrative actions. This can lead to data modification or privilege escalation.",
      file_path: "api/admin.py",
      line_number: 89,
      agent_confidence: 90,
      exploit_chain: [
        {
          step: 1,
          action:
            "Unauthenticated user sends request to /api/admin/users/delete.",
          impact: "User deletion without authorization.",
        },
        {
          step: 2,
          action: "System processes request as if authenticated.",
          impact: "System integrity compromised.",
        },
      ],
      patch: {
        language: "python",
        before: `@app.route("/admin/users/delete", methods=["POST"])\ndef delete_user():\n    user_id = request.json.get("user_id")\n    # ... delete user logic ...`,
        after: `from functools import wraps\n\ndef admin_required(f):\n    @wraps(f)\n    def decorated_function(*args, **kwargs):\n        if not current_user.is_admin:\n            abort(403)\n        return f(*args, **kwargs)\n    return decorated_function\n\n@app.route("/admin/users/delete", methods=["POST"])\n@admin_required\ndef delete_user():\n    user_id = request.json.get("user_id")\n    # ... delete user logic ...`,
        explanation:
          "Added `admin_required` decorator to enforce administrator privileges for the endpoint.",
      },
      references: [
        "https://cwe.mitre.org/data/definitions/284.html",
        "https://owasp.org/www-project-top-ten/2021/A01_2021-Broken_Access_Control.html",
      ],
    },
    {
      id: "f_reentrancy_attack_004",
      severity: "CRITICAL",
      cvss_score: 9.1,
      cvss_vector: "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
      type: "Reentrancy Attack (Solidity)",
      cwe_id: "CWE-841",
      owasp: "N/A (Smart Contract Specific)",
      title: "Reentrancy Vulnerability in Smart Contract `Vault.sol`",
      description:
        "The `withdraw` function in `contracts/Vault.sol` does not follow the Checks-Effects-Interactions pattern, making it vulnerable to reentrancy attacks. An attacker can repeatedly call the withdraw function before the balance is updated, draining the contract.",
      file_path: "contracts/Vault.sol",
      line_number: 156,
      agent_confidence: 92,
      exploit_chain: [
        {
          step: 1,
          action: "Attacker calls `withdraw` from a malicious contract.",
          impact: "Triggers external call before state update.",
        },
        {
          step: 2,
          action:
            "Malicious contract re-enters `withdraw` before balance is zeroed.",
          impact: "Drains funds from the vault.",
        },
      ],
      patch: {
        language: "solidity",
        before: `function withdraw(uint256 amount) public {\n    require(balances[msg.sender] >= amount, "Insufficient balance");\n    (bool sent, ) = msg.sender.call{value: amount}("");\n    require(sent, "Failed to send Ether");\n    balances[msg.sender] -= amount;\n}`,
        after: `function withdraw(uint256 amount) public {\n    require(balances[msg.sender] >= amount, "Insufficient balance");\n    balances[msg.sender] -= amount; // Effect before interaction\n    (bool sent, ) = msg.sender.call{value: amount}("");\n    require(sent, "Failed to send Ether");\n}`,
        explanation:
          "Applied Checks-Effects-Interactions pattern by updating the balance before the external call, preventing reentrancy.",
      },
      references: [
        "https://cwe.mitre.org/data/definitions/841.html",
        "https://consensys.github.io/smart-contract-best-practices/attacks/reentrancy/",
      ],
    },
    {
      id: "f_reflected_xss_005",
      severity: "MEDIUM",
      cvss_score: 6.1,
      cvss_vector: "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N",
      type: "Reflected XSS",
      cwe_id: "CWE-79",
      owasp: "A03:2021 - Injection",
      title: "Reflected Cross-Site Scripting (XSS) in User Profile Page",
      description:
        "The `user_profile.html` template reflects user-supplied input without proper encoding, leading to a Reflected XSS vulnerability. An attacker can inject malicious scripts via URL parameters.",
      file_path: "templates/user_profile.html",
      line_number: 34,
      agent_confidence: 85,
      exploit_chain: [
        {
          step: 1,
          action: "Attacker crafts a malicious URL with XSS payload.",
          impact: "Payload embedded in URL.",
        },
        {
          step: 2,
          action: "Victim clicks malicious URL, payload executes in browser.",
          impact: "Session hijacking, defacement.",
        },
      ],
      patch: {
        language: "html",
        before: `<div>Welcome, <span>{{ user.name }}</span>!</div>\n<p>Search results for: {{ query }}</p>`,
        after: `<div>Welcome, <span>{{ escape(user.name) }}</span>!</div>\n<p>Search results for: {{ escape(query) }}</p>`,
        explanation:
          "Applied proper HTML escaping to user-supplied input to prevent script injection.",
      },
      references: [
        "https://cwe.mitre.org/data/definitions/79.html",
        "https://owasp.org/www-project-top-ten/2021/A03_2021-Injection.html",
      ],
    },
    {
      id: "f_insecure_deserialization_006",
      severity: "HIGH",
      cvss_score: 8.8,
      cvss_vector: "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
      type: "Insecure Deserialization",
      cwe_id: "CWE-502",
      owasp: "A08:2021 - Software and Data Integrity Failures",
      title: "Insecure Deserialization in `utils/serializer.py`",
      description:
        "The application deserializes untrusted data using `pickle` in `utils/serializer.py`, which can lead to remote code execution. An attacker can send specially crafted serialized objects.",
      file_path: "utils/serializer.py",
      line_number: 67,
      agent_confidence: 90,
      exploit_chain: [
        {
          step: 1,
          action: "Attacker sends malicious serialized object to API.",
          impact: "Application deserializes untrusted data.",
        },
        {
          step: 2,
          action:
            "Gadget chains in deserialization trigger arbitrary code execution.",
          impact: "Full system compromise.",
        },
      ],
      patch: {
        language: "python",
        before: `import pickle\n\ndef load_data(data):\n    return pickle.loads(data)`,
        after: `import json\n\ndef load_data(data):\n    # If possible, migrate to a safer format like JSON\n    # For existing pickle data, consider strict type checking or using a secure alternative.\n    # As a direct mitigation, avoid deserializing untrusted data.\n    raise ValueError("Deserializing untrusted pickle data is insecure.")`,
        explanation:
          "Removed insecure deserialization using `pickle`. Recommended migration to safer formats like JSON or strict input validation if `pickle` is unavoidable for trusted data.",
      },
      references: [
        "https://cwe.mitre.org/data/definitions/502.html",
        "https://owasp.org/www-project-top-ten/2021/A08_2021-Software_and_Data_Integrity_Failures.html",
      ],
    },
  ],
  summary: {
    total_findings: 6,
    critical: 2,
    high: 3,
    medium: 1,
    low: 0,
    files_scanned: 847,
    lines_scanned: 124000,
    duration_seconds: 582,
  },
};

export const MOCK_RECENT_SCANS: Partial<Scan>[] = [
  MOCK_SCAN_RESULT,
  {
    id: "scan_abc_123",
    repo_name: "acme-corp/legacy-api",
    status: "complete",
    summary: { critical: 0, high: 2, medium: 5, low: 10, total_findings: 17, files_scanned: 450, lines_scanned: 80000, duration_seconds: 350 },
    duration_seconds: 350,
    completed_at: "2026-05-04T18:30:00Z",
  },
  {
    id: "scan_def_456",
    repo_name: "sentinel-protocol/v2-contracts",
    status: "scanning",
  },
  {
    id: "scan_ghi_789",
    repo_name: "paper-co/frontend-app",
    status: "failed",
    completed_at: "2026-05-03T11:00:00Z",
  },
];
