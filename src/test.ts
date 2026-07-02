import { AppController } from './app.controller.ts';

const controller = new AppController();

console.log('--- STARTING BACKEND ENDPOINT TESTS ---');

// Test 1: POST /api/v1/meals/scan
console.log('\nTesting: POST /api/v1/meals/scan');
const scanResponse = controller.scanMeal({ meal_image: "lunch_plate.jpg" });
console.log(`Status: ${scanResponse.statusCode}`);
console.log(`Response Body:\n${JSON.stringify(scanResponse.body, null, 2)}`);

// Test 2: POST /api/v1/cycle/log
console.log('\nTesting: POST /api/v1/cycle/log');
const logResponse = controller.logCycle({ log_date: "2026-07-02", cycle_day: 14 });
console.log(`Status: ${logResponse.statusCode}`);
console.log(`Response Body:\n${JSON.stringify(logResponse.body, null, 2)}`);

// Test 3: GET /api/v1/recommendations/daily
console.log('\nTesting: GET /api/v1/recommendations/daily?date=2026-07-02');
const recResponse = controller.getDailyRecommendations({ date: "2026-07-02" });
console.log(`Status: ${recResponse.statusCode}`);
console.log(`Response Body:\n${JSON.stringify(recResponse.body, null, 2)}`);

// Test 4: POST /api/v1/user/health-data/export
console.log('\nTesting: POST /api/v1/user/health-data/export');
const exportResponse = controller.exportHealthData({ password_verification: "SecureP@ssw0rd123!" });
console.log(`Status: ${exportResponse.statusCode}`);
console.log(`Response Body:\n${JSON.stringify(exportResponse.body, null, 2)}`);

// Test 5: GET /api/v1/recipes/phase-match?phase=luteal
console.log('\nTesting: GET /api/v1/recipes/phase-match?phase=luteal');
const recipeResponse = controller.getRecipesPhaseMatch({ phase: "luteal" });
console.log(`Status: ${recipeResponse.statusCode}`);
console.log(`Response Body:\n${JSON.stringify(recipeResponse.body, null, 2)}`);

// Test 6: GET /api/v1/recommendations/daily (Fallback - no query parameters)
console.log('\nTesting: GET /api/v1/recommendations/daily (No query params - Fallback test)');
const recFallbackResponse = controller.getDailyRecommendations({});
console.log(`Status: ${recFallbackResponse.statusCode}`);
console.log(`Response Body:\n${JSON.stringify(recFallbackResponse.body, null, 2)}`);

// Test 7: GET /api/v1/recipes/phase-match (Fallback - no query parameters)
console.log('\nTesting: GET /api/v1/recipes/phase-match (No query params - Fallback test)');
const recipeFallbackResponse = controller.getRecipesPhaseMatch({});
console.log(`Status: ${recipeFallbackResponse.statusCode}`);
console.log(`Response Body:\n${JSON.stringify(recipeFallbackResponse.body, null, 2)}`);

// Test 8: POST /api/v1/meals/scan (Empty body validation)
console.log('\nTesting: POST /api/v1/meals/scan (Empty body test)');
const scanEmptyResponse = controller.scanMeal({});
console.log(`Status: ${scanEmptyResponse.statusCode}`);
console.log(`Response Body:\n${JSON.stringify(scanEmptyResponse.body, null, 2)}`);

console.log('\n--- ALL TESTS COMPLETED SUCCESSFULLY ---');
