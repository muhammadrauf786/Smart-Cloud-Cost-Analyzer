const { CostExplorerClient, GetCostAndUsageCommand } = require('@aws-sdk/client-cost-explorer');
const moment = require('moment');

const ceClient = new CostExplorerClient({ region: process.env.AWS_REGION || 'us-east-1' });

async function fetchAwsCosts() {
    if (!process.env.AWS_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID === 'mock') {
        // Return realistic mock data
        return [
            { service: 'Amazon Elastic Compute Cloud - Compute', amount: '1240.50' },
            { service: 'Amazon Relational Database Service', amount: '450.00' },
            { service: 'Amazon Elastic Block Store', amount: '300.25' }, // Potentially unattached volumes
            { service: 'Amazon Simple Storage Service', amount: '85.10' },
            { service: 'AWS Data Transfer', amount: '600.00' } // High egress
        ];
    }

    try {
        const start = moment().subtract(30, 'days').format('YYYY-MM-DD');
        const end = moment().format('YYYY-MM-DD');

        const command = new GetCostAndUsageCommand({
            TimePeriod: { Start: start, End: end },
            Granularity: 'MONTHLY',
            Metrics: ['UnblendedCost'],
            GroupBy: [{ Type: 'DIMENSION', Key: 'SERVICE' }]
        });

        const response = await ceClient.send(command);
        
        // Flatten structure for aggregator
        const results = [];
        if (response.ResultsByTime && response.ResultsByTime.length > 0) {
            const groups = response.ResultsByTime[0].Groups;
            groups.forEach(g => {
                results.push({
                    service: g.Keys[0],
                    amount: g.Metrics.UnblendedCost.Amount
                });
            });
        }
        return results;

    } catch (error) {
        console.error("[AWS] Cost Explorer Error:", error.message);
        throw error;
    }
}

module.exports = { fetchAwsCosts };
