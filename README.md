# Smart Cloud Cost Analyzer: AWS FinOps Report Sketch

Node.js sketch that groups AWS Cost Explorer charges by service, sorts totals, and drafts a Markdown FinOps report.

Full write-up: https://muhammadrauf.com/aws-cloud-cost-analyzer-finops-cost-explorer/

## Honest scope, read first

Checked on 2026-12-27 by static trace and aggregator probes. The entry point, fetcher, and aggregator parse, but the AI report module contains escaped template literals and cannot load as committed. The test uses Jest style globals and Jest is declared, but the package test script runs it directly with Node instead of Jest. There is no lockfile. Dependencies, AWS, the model, and tests were not run.

This is not a Cost and Usage Report tool and service totals cannot prove waste. The fetcher requests roughly thirty days with monthly granularity and reads only the first time bucket, so a window crossing a month boundary can drop recent charges while the report still says Last 30 Days. It uses unblended cost silently, drops currency and record type, and groups only by service: no account, tag, Region, usage type, resource, credit, refund, tax, prior period, budget, or forecast. Missing or mock AWS credentials return five fixed services, the terminal still claims data was fetched from AWS, and the mock report assumes the top service is EC2 and always warns about data transfer and EBS with no mock label. Invalid amounts aggregate to NaN, overflowing amounts to Infinity, and empty results to a silent zero. Live mode sends billing totals to an external model with no redaction, then overwrites a fixed report file that version control does not ignore. Errors still exit successfully.

## What exists

- Cost Explorer service grouping sketch
- Fixed five service mock bill
- Sorting and total aggregation
- Mock and live model FinOps report paths
- Jest style aggregator test

## Installation

```bash
git clone https://github.com/muhammadrauf786/Smart-Cloud-Cost-Analyzer.git
cd Smart-Cloud-Cost-Analyzer
npm install
npm start
```

Node.js 18 or newer is the intended baseline. The documented start command will fail until report module syntax and the test runner are repaired. Prefer an IAM role or short lived session with only the Cost Explorer read permissions needed. Do not use administrator access.

## Safer workflow

1. Repair syntax, test runner, and lockfile. Make mock mode explicit and labelled in terminal, report, and file name. Fail with a non zero exit code.
2. State exact period, exclusive end date, granularity, metric, currency, account scope, freshness, and retrieval time. Read every bucket and page.
3. Separate usage, credits, refunds, tax, support, upfront fees, and recurring commitment fees. Compare unblended and amortized views with prior period and budget.
4. Break spend down by account, cost allocation tag, Region, service, and usage type. Report untagged spend with an owner.
5. Join totals to resource evidence before recommending deletion, rightsizing, transfer changes, or commitments.
6. Use commitment coverage, utilization, eligible usage, and recommendation data for Savings Plans decisions.
7. Protect credentials and reports, warn before external model use, write atomically with restrictive permissions, and ignore generated reports by default.
8. Validate recommendations against a schema requiring evidence, saving calculation, owner, effort, risk, and verification step.

## Testing

Needed coverage: clean startup, correct Jest runner, month boundary buckets, pagination, currency and record types, invalid amounts, mock labelling, empty results, report permissions, and failure exit codes.

## Limitations

- AI report module cannot load, wrong test runner, no lockfile
- Monthly query reads first bucket only, period label can be false
- Service totals only, no account, tag, Region, usage type, or resource evidence
- Unblended cost silent, currency dropped, credits and tax not separated
- Mock bill and mock waste observations unlabelled
- NaN, Infinity, and silent zero aggregation outcomes
- Billing totals sent external with no redaction; report overwritten and not ignored
- Errors exit successfully

## Contributing

See CONTRIBUTING.md. Synthetic billing data only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
