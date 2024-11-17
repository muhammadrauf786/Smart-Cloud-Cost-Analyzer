const { aggregateData } = require('../src/data_aggregator');

describe('Data Aggregator', () => {
    it('should calculate total and sort correctly', () => {
        const raw = [
            { service: 'A', amount: '10.00' },
            { service: 'B', amount: '50.00' }
        ];
        
        const res = aggregateData(raw);
        
        expect(res.total_spend).toBe('60.00');
        expect(res.top_services[0].name).toBe('B');
    });
});
