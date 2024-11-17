require('dotenv').config();
const { fetchAwsCosts } = require('./aws_fetcher');
const { aggregateData } = require('./data_aggregator');
const { generateFinopsReport } = require('./ai_finops');
const fs = require('fs');

async function main() {
    console.log("💰 Starting Smart Cloud Cost Analyzer...");

    try {
        // 1. Fetch RAW data from AWS Cost Explorer
        const rawData = await fetchAwsCosts();
        console.log("✅ Fetched raw cost data from AWS.");

        // 2. Aggregate data to save tokens
        const aggregated = aggregateData(rawData);
        console.log("✅ Aggregated cost data by service.");

        // 3. AI Analysis
        console.log("🧠 Sending to AI FinOps Consultant for analysis...");
        const markdownReport = await generateFinopsReport(aggregated);

        // 4. Save report
        fs.writeFileSync('FinOps_Report.md', markdownReport);
        console.log("\\n📄 Report generated: FinOps_Report.md");

    } catch (error) {
        console.error("❌ Error running analyzer:", error.message);
    }
}

main();
