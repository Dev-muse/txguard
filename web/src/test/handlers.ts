import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('http://localhost:8787/api/transactions', () => {
    return HttpResponse.json({
      data: [
        {
          id: '87654321-0000-0000-0000-000000000000',
          amount: 15000,
          riskScore: 92,
          riskLevel: 'critical',
          status: 'reviewing',
          createdAt: new Date().toISOString(),
        },
      ],
    });
  }),
];