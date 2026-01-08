const http = require('http');

function makeRequest(path, method = 'GET', data = null) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3005,
            path: path,
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    resolve({ status: res.statusCode, body: body ? JSON.parse(body) : null });
                } catch (e) {
                    resolve({ status: res.statusCode, body: body });
                }
            });
        });

        req.on('error', (e) => reject(e));

        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
}

async function runTests() {
    console.log('Starting API Tests...');
    let passed = 0;
    let failed = 0;

    // Test 1: GET /api/models
    try {
        const res = await makeRequest('/api/models');
        if (res.status === 200 && Array.isArray(res.body)) {
            console.log('✅ GET /api/models passed');
            passed++;
        } else {
            console.error('❌ GET /api/models failed', res);
            failed++;
        }
    } catch (e) {
        console.error('❌ GET /api/models error', e);
        failed++;
    }

    // Test 2: POST /api/leads
    try {
        const lead = { name: 'Test User', email: 'test@example.com', message: 'Hello' };
        const res = await makeRequest('/api/leads', 'POST', lead);
        if (res.status === 201 && res.body.name === 'Test User') {
            console.log('✅ POST /api/leads passed');
            passed++;
        } else {
            console.error('❌ POST /api/leads failed', res);
            failed++;
        }
    } catch (e) {
        console.error('❌ POST /api/leads error', e);
        failed++;
    }

    // Test 3: GET /api/leads
    try {
        const res = await makeRequest('/api/leads');
        if (res.status === 200 && Array.isArray(res.body) && res.body.length > 0) {
            console.log('✅ GET /api/leads passed');
            passed++;
        } else {
            console.error('❌ GET /api/leads failed', res);
            failed++;
        }
    } catch (e) {
        console.error('❌ GET /api/leads error', e);
        failed++;
    }

    console.log(`\nTests Completed: ${passed} Passed, ${failed} Failed`);
}

runTests();
