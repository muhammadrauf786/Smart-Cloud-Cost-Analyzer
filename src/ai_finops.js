const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

async function generateFinopsReport(aggregatedData) {
    if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
        return \`# FinOps Cost Analysis Report

## Total Spend: $\${aggregatedData.total_spend}

### Key Observations
- High spend on **Amazon EC2** ($\${aggregatedData.top_services[0].cost}). Consider purchasing Compute Savings Plans.
- Noticeable **AWS Data Transfer** costs. Check if resources in different Availability Zones are communicating via public IPs instead of VPC endpoints.
- **EBS** costs are high. Ensure there are no unattached volumes left behind by terminated EC2 instances.\`;
    }

    const systemPrompt = \`You are a Senior Cloud FinOps Consultant.
    The user will provide an aggregated JSON summary of their AWS bill for the last 30 days.
    Write a concise, strategic Markdown report.
    Identify likely areas of waste based on standard patterns (e.g. high data transfer, high EBS costs suggesting unattached volumes, lack of RIs).
    Provide 3 actionable optimization steps.\`;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: JSON.stringify(aggregatedData) }
            ],
            temperature: 0.3,
        });

        return response.choices[0].message.content.trim();
    } catch (error) {
        throw new Error(\`AI Error: \${error.message}\`);
    }
}

module.exports = { generateFinopsReport };
