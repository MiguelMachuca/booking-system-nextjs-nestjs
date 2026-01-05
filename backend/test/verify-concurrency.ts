// const axios = require('axios'); // Removed unused dependency

async function testConcurrency() {
    const url = 'http://localhost:3001/reservations';

    // Future date
    const start = new Date();
    start.setDate(start.getDate() + 10);
    start.setHours(10, 0, 0, 0);

    const end = new Date(start);
    end.setHours(11, 0, 0, 0);

    const payload = {
        startAt: start.toISOString(),
        endAt: end.toISOString(),
        userId: 'concurrency-tester'
    };

    console.log(`Starting concurrency test for slot: ${start.toISOString()} - ${end.toISOString()}`);

    const requests = [];
    for (let i = 0; i < 5; i++) {
        requests.push(
            fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            }).then(res => ({ status: res.status, ok: res.ok }))
        );
    }

    const results = await Promise.all(requests);

    const successes = results.filter(r => r.ok).length;
    const conflicts = results.filter(r => r.status === 409).length;

    console.log('Results:', results);
    console.log(`Successes: ${successes} (Should be 1)`);
    console.log(`Conflicts: ${conflicts} (Should be 4)`);
}

testConcurrency();
