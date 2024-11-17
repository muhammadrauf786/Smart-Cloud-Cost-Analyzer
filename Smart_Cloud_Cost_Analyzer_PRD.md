# Product Requirements Document (PRD)

**Project Title:** Smart Cloud Cost Analyzer
**Category:** Full Stack Cloud & DevOps
**Target Audience:** CTOs, FinOps Engineers.

## 1. Executive Summary & Objective
AWS bills are notoriously impossible to read. The "Smart Cloud Cost Analyzer" is a Node.js script that fetches the monthly AWS Cost and Usage Report (CUR) via the AWS Cost Explorer API. The AI acts as a FinOps consultant, summarizing the JSON data into a readable Markdown report and suggesting optimizations (e.g., "You spent $400 on unattached EBS volumes, here is how to delete them").

## 2. Core Features & Capabilities
- **Cost Explorer API:** Uses `@aws-sdk/client-cost-explorer` to fetch the last 30 days of grouped costs (by service).
- **Data Condensation:** Aggregates the raw numeric data into a smaller JSON payload to save LLM tokens.
- **FinOps Reporting:** The LLM generates a strategic, readable report identifying specific waste areas and suggesting Reserved Instances or Savings Plans.

## 3. Technical Specifications & Architecture
- **Language:** Node.js (JavaScript).
- **Paradigm:** FinOps / Reporting.
- **Dependencies:** `@aws-sdk/client-cost-explorer`, `openai`, `moment`.

### 3.1 Required Directory Structure
```text
Smart_Cloud_Cost_Analyzer/
├── Smart_Cloud_Cost_Analyzer_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── aws_fetcher.js
│   ├── data_aggregator.js
│   └── ai_finops.js
└── tests/
    └── cost.test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "AWS FinOps" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init Cloud Cost Analyzer script`.
  - **Commit 2:** Message: `Integrate AWS Cost Explorer API fetching`.
  - **Commit 3:** Message: `Add LLM FinOps reporting and Markdown generation`.

## 5. Security & Edge Cases
- **IAM Permissions:** The AWS API requires specific credentials. The README must explicitly document the minimal IAM Policy required (`ce:GetCostAndUsage`) so users do not accidentally provide the script with `AdministratorAccess`.
