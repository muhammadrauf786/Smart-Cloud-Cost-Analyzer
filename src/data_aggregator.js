function aggregateData(rawData) {
    // Sort by amount descending
    const sorted = [...rawData].sort((a, b) => parseFloat(b.amount) - parseFloat(a.amount));
    
    // Calculate Total
    const total = sorted.reduce((sum, item) => sum + parseFloat(item.amount), 0);

    return {
        total_spend: total.toFixed(2),
        period: "Last 30 Days",
        top_services: sorted.map(s => ({
            name: s.service,
            cost: parseFloat(s.amount).toFixed(2)
        }))
    };
}

module.exports = { aggregateData };
