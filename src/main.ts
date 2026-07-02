import * as http from 'node:http';
import { AppController } from './app.controller.ts';

const controller = new AppController();

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '', `http://${req.headers.host || 'localhost:3000'}`);
  const pathname = url.pathname;
  
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Helper to read body for POST requests
  let bodyBuffer = '';
  req.on('data', chunk => {
    bodyBuffer += chunk;
  });

  req.on('end', () => {
    let body = {};
    if (bodyBuffer) {
      try {
        body = JSON.parse(bodyBuffer);
      } catch (err) {
        body = { raw: bodyBuffer };
      }
    }

    // Extract query parameters as key-value pairs
    const query: Record<string, string> = {};
    url.searchParams.forEach((val, key) => {
      query[key] = val;
    });

    console.log(`[${new Date().toISOString()}] ${req.method} ${pathname}`);

    let responseData: { statusCode: number; body: any } | null = null;

    try {
      // Routing table
      if (pathname === '/api/v1/meals/scan' && req.method === 'POST') {
        responseData = controller.scanMeal(body);
      } else if (pathname === '/api/v1/cycle/log' && req.method === 'POST') {
        responseData = controller.logCycle(body);
      } else if (pathname === '/api/v1/recommendations/daily' && req.method === 'GET') {
        responseData = controller.getDailyRecommendations(query);
      } else if (pathname === '/api/v1/user/health-data/export' && req.method === 'POST') {
        responseData = controller.exportHealthData(body);
      } else if (pathname === '/api/v1/recipes/phase-match' && req.method === 'GET') {
        responseData = controller.getRecipesPhaseMatch(query);
      }
      
      if (responseData) {
        res.writeHead(responseData.statusCode, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(responseData.body, null, 2));
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not Found', message: `Cannot ${req.method} ${pathname}` }));
      }
    } catch (error: any) {
      console.error(error);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Internal Server Error', message: error.message }));
    }
  });
});

const PORT = 8080;
server.listen(PORT, '127.0.0.1', () => {
  console.log(`Server is running at http://127.0.0.1:${PORT}`);
  console.log('Available endpoints:');
  console.log(' - POST http://localhost:3000/api/v1/meals/scan');
  console.log(' - POST http://localhost:3000/api/v1/cycle/log');
  console.log(' - GET  http://localhost:3000/api/v1/recommendations/daily');
  console.log(' - POST http://localhost:3000/api/v1/user/health-data/export');
  console.log(' - GET  http://localhost:3000/api/v1/recipes/phase-match');
});
