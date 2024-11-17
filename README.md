# Smart Cloud Cost Analyzer

An AWS FinOps script that fetches your AWS Cost and Usage Report (CUR) and leverages an AI consultant to identify specific areas of waste, condensing unreadable AWS bills into a clean, strategic Markdown report.

## Features
- **Cost Explorer API:** Pulls grouped costs for the last 30 days.
- **Data Condensation:** Aggregates raw AWS JSON to save LLM tokens.
- **FinOps AI:** Provides actionable recommendations (e.g. deleting unattached EBS volumes, purchasing Savings Plans).

## Setup & Security
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` file:
   ```
   OPENAI_API_KEY=...
   AWS_REGION=us-east-1
   AWS_ACCESS_KEY_ID=...
   AWS_SECRET_ACCESS_KEY=...
   ```
3. **IAM Permissions:** DO NOT use AdministratorAccess. The provided AWS credentials must only have the following IAM Policy:
   ```json
   {
       "Version": "2012-10-17",
       "Statement": [
           {
               "Effect": "Allow",
               "Action": "ce:GetCostAndUsage",
               "Resource": "*"
           }
       ]
   }
   ```
4. Run the script:
   ```bash
   npm start
   ```

**Author:** Muhammad Rauf
